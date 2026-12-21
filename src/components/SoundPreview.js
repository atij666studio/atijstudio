"use client";

import { useEffect, useRef, useState } from "react";
import { makePair } from "@/lib/demoDsp";
import PresetPreview from "@/components/PresetPreview";
import { presetSlugs, previews, recordings } from "@/lib/demos";
import { asset } from "@/lib/site";

// Only one preview on the page plays at a time: starting one stops the other.
let current = null;
function claimPlayback(owner, stop) {
  if (current && current.owner !== owner) current.stop();
  current = { owner, stop };
}

function rms(buffer) {
  let sum = 0;
  let n = 0;
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
    n += data.length;
  }
  return Math.sqrt(sum / Math.max(1, n)) || 1e-9;
}

function peak(buffer) {
  let p = 0;
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) p = Math.max(p, Math.abs(data[i]));
  }
  return p || 1e-9;
}

// A row of buttons, one pressed (tones, takes or simulated knobs)
function Chooser({ label, items, selected, onPick }) {
  return (
    <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={label}>
      {items.map((text, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={selected === i}
          onClick={() => onPick(i)}
          className={`tag cursor-pointer text-sm ${selected === i ? "!bg-sun font-bold" : ""}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

// A pedal-style A/B player: both versions loop in step and the footswitch
// fades between them, so you hear the same moment with and without. With real
// recordings (src/lib/demos.js) there can be several tones (clean, edge of
// breakup, high gain...) with several takes each; without, it plays a
// simulation generated in the browser.
export default function SoundPreview({ slug, name }) {
  if (presetSlugs.includes(slug)) return <PresetPreview slug={slug} name={name} />;
  // Only real recordings are shown: products without them get no sound section (no simulations)
  if (!recordings[slug]?.length) return null;
  return <BypassPreview slug={slug} name={name} />;
}

function BypassPreview({ slug, name }) {
  const config = previews[slug];
  const tones = recordings[slug];
  const [playing, setPlaying] = useState(false);
  const [on, setOn] = useState(true);
  const [effect, setEffect] = useState(config?.effects[0][0]);
  const [knob, setKnob] = useState(0.5);
  const [tone, setTone] = useState(0);
  const [take, setTake] = useState(0);
  const [error, setError] = useState(false);
  const audio = useRef({ ctx: null, nodes: null, startedAt: 0, request: 0, on: true, levels: [1, 1], cache: new Map() });

  function silence() {
    const a = audio.current;
    a.nodes?.sources.forEach((s) => s.stop());
    a.nodes = null;
  }

  function stop() {
    audio.current.request++;
    silence();
    setPlaying(false);
  }

  useEffect(() => {
    const a = audio.current;
    return () => {
      a.request++;
      a.nodes?.sources.forEach((s) => s.stop());
      a.ctx?.close();
    };
  }, []);

  if (!config) return null;

  const currentTake = tones?.[tone]?.takes[take];

  // decoded once per file, then reused
  async function decode(ctx, url) {
    const a = audio.current;
    if (!a.cache.has(url)) {
      a.cache.set(
        url,
        fetch(asset(url)).then(async (res) => {
          if (!res.ok) throw new Error(url);
          return ctx.decodeAudioData(await res.arrayBuffer());
        })
      );
    }
    try {
      return await a.cache.get(url);
    } catch (e) {
      a.cache.delete(url);
      throw e;
    }
  }

  async function load(ctx, fx, k, t, tk) {
    if (tones) {
      const chosen = tones[t].takes[tk];
      const buffers = await Promise.all([decode(ctx, chosen.dry), decode(ctx, chosen.wet)]);
      // match loudness (unless the plugin is meant to change it), without clipping
      const keep = chosen.keepLevels ?? config.keepLevels;
      let wetGain = keep ? 1 : rms(buffers[0]) / rms(buffers[1]);
      wetGain = Math.min(wetGain, 0.98 / peak(buffers[1]));
      return { buffers, levels: [1, wetGain] };
    }
    const pair = makePair(config.source, fx, k, ctx.sampleRate);
    const buffers = [pair.dry, pair.wet].map((data) => {
      const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate);
      buffer.getChannelData(0).set(data);
      return buffer;
    });
    return { buffers, levels: [1, 1] };
  }

  async function start({ fx = effect, k = knob, t = tone, tk = take } = {}) {
    const a = audio.current;
    claimPlayback(a, stop);
    const request = ++a.request;
    setError(false);
    try {
      a.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      await a.ctx.resume();
      const { buffers, levels } = await load(a.ctx, fx, k, t, tk);
      if (request !== a.request) return;
      // keep the loop position when the knob, effect, tone or take changes
      const offset = a.nodes ? (a.ctx.currentTime - a.startedAt) % buffers[0].duration : 0;
      silence();
      a.levels = levels;
      const when = a.ctx.currentTime;
      const gains = [];
      const sources = buffers.map((buffer, i) => {
        const source = a.ctx.createBufferSource();
        const gain = a.ctx.createGain();
        source.buffer = buffer;
        source.loop = true;
        gain.gain.value = (i === 1) === a.on ? levels[i] : 0;
        source.connect(gain).connect(a.ctx.destination);
        source.start(when, offset);
        gains.push(gain);
        return source;
      });
      a.nodes = { sources, gains };
      a.startedAt = when - offset;
      setPlaying(true);
    } catch {
      if (request === a.request) {
        setError(true);
        setPlaying(false);
      }
    }
  }

  function toggle() {
    const a = audio.current;
    a.on = !a.on;
    setOn(a.on);
    a.nodes?.gains.forEach((g, i) =>
      g.gain.setTargetAtTime((i === 1) === a.on ? a.levels[i] : 0, a.ctx.currentTime, 0.012)
    );
  }

  return (
    <section id="listen" className="scroll-mt-20 border-b-2 border-border py-16">
      <div className="shell max-w-3xl">
        <span className="eyebrow">Have a listen</span>
        <h2 className="mt-4 font-display text-4xl">On vs. bypass</h2>
        <p className="mt-2 text-muted">Press play, then stomp the footswitch while it loops.</p>

        <div className="card mt-6 flex flex-col items-center gap-5 text-center">
          {tones && tones.length > 1 && (
            <Chooser
              label="Choose a tone"
              items={tones.map((g) => g.tone)}
              selected={tone}
              onPick={(i) => {
                setTone(i);
                setTake(0);
                if (playing) start({ t: i, tk: 0 });
              }}
            />
          )}
          {tones && tones[tone].takes.length > 1 && (
            <Chooser
              label="Choose a take"
              items={tones[tone].takes.map((tk, i) => tk.name ?? `Take ${i + 1}`)}
              selected={take}
              onPick={(i) => {
                setTake(i);
                if (playing) start({ tk: i });
              }}
            />
          )}
          {!tones && config.effects.length > 1 && (
            <Chooser
              label="Choose a knob"
              items={config.effects.map(([, label]) => label)}
              selected={config.effects.findIndex(([key]) => key === effect)}
              onPick={(i) => {
                const key = config.effects[i][0];
                setEffect(key);
                if (playing) start({ fx: key });
              }}
            />
          )}

          <div className="flex items-center gap-3 font-hand text-2xl" aria-live="polite">
            <span
              className={`h-5 w-5 rounded-full border-2 border-border ${on ? "bg-accent" : "bg-surface-2"}`}
              style={on ? { boxShadow: "0 0 14px 4px rgb(228 67 47 / 0.6)" } : undefined}
              aria-hidden="true"
            />
            {on ? config.on : config.off}
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-pressed={on}
            aria-label={`${name} footswitch: ${on ? config.on : config.off}`}
            className="h-24 w-24 cursor-pointer rounded-full border-[3px] border-border bg-surface-2 font-display text-xl shadow-[0_8px_0_var(--border-color)] transition-all active:translate-y-1.5 active:shadow-[0_2px_0_var(--border-color)]"
          >
            STOMP
          </button>

          {config.knob && !tones && (
            <label className="flex w-full max-w-xs flex-col gap-1 font-hand text-lg">
              {config.knob}: {Math.round(knob * 10)}
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={knob}
                onChange={(e) => {
                  const k = Number(e.target.value);
                  setKnob(k);
                  if (playing) start({ k });
                }}
                className="accent-accent"
              />
            </label>
          )}

          <button type="button" onClick={() => (playing ? stop() : start())} className="btn-primary">
            {playing ? "■ Stop" : "▶ Play loop"}
          </button>

          {error && <p className="text-sm text-accent-2">The audio couldn&apos;t be played in this browser.</p>}
          <p className="text-xs text-muted">
            {tones
              ? `Recorded through ${name}${tones.length > 1 ? `: ${tones[tone].tone}` : ""}${
                  currentTake?.name ? `, ${currentTake.name}` : ""
                }.${(currentTake?.keepLevels ?? config.keepLevels) ? "" : " Both versions are played at the same loudness."}`
              : `Simulated sound, generated in your browser to show the idea. It is not a recording of ${name}.`}
          </p>
        </div>
      </div>
    </section>
  );
}
