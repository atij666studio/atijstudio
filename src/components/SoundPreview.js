"use client";

import { useEffect, useRef, useState } from "react";
import { makePair } from "@/lib/demoDsp";
import { previews, recordings } from "@/lib/demos";
import { asset } from "@/lib/site";

// Only one preview on the page plays at a time: starting one stops the other.
let current = null;
function claimPlayback(owner, stop) {
  if (current && current.owner !== owner) current.stop();
  current = { owner, stop };
}

// A pedal-style A/B player: both versions loop in step and the footswitch
// fades between them, so you hear the same moment with and without.
export default function SoundPreview({ slug, name }) {
  const config = previews[slug];
  const files = recordings[slug];
  const [playing, setPlaying] = useState(false);
  const [on, setOn] = useState(true);
  const [effect, setEffect] = useState(config?.effects[0][0]);
  const [knob, setKnob] = useState(0.5);
  const [error, setError] = useState(false);
  const audio = useRef({ ctx: null, nodes: null, startedAt: 0, request: 0, on: true });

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

  async function load(ctx, fx, k) {
    if (files) {
      return Promise.all(
        [files.dry, files.wet].map(async (url) => {
          const res = await fetch(asset(url));
          if (!res.ok) throw new Error(url);
          return ctx.decodeAudioData(await res.arrayBuffer());
        })
      );
    }
    const pair = makePair(config.source, fx, k, ctx.sampleRate);
    return [pair.dry, pair.wet].map((data) => {
      const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate);
      buffer.getChannelData(0).set(data);
      return buffer;
    });
  }

  async function start(fx = effect, k = knob) {
    const a = audio.current;
    claimPlayback(a, stop);
    const request = ++a.request;
    setError(false);
    try {
      a.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      await a.ctx.resume();
      const buffers = await load(a.ctx, fx, k);
      if (request !== a.request) return;
      // keep the loop position when the knob or effect changes
      const offset = a.nodes ? (a.ctx.currentTime - a.startedAt) % buffers[0].duration : 0;
      silence();
      const when = a.ctx.currentTime;
      const gains = [];
      const sources = buffers.map((buffer, i) => {
        const source = a.ctx.createBufferSource();
        const gain = a.ctx.createGain();
        source.buffer = buffer;
        source.loop = true;
        gain.gain.value = (i === 1) === a.on ? 1 : 0;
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
    a.nodes?.gains.forEach((g, i) => g.gain.setTargetAtTime((i === 1) === a.on ? 1 : 0, a.ctx.currentTime, 0.012));
  }

  return (
    <section id="listen" className="scroll-mt-20 border-b-2 border-border py-16">
      <div className="shell max-w-3xl">
        <span className="eyebrow">Have a listen</span>
        <h2 className="mt-4 font-display text-4xl">On vs. bypass</h2>
        <p className="mt-2 text-muted">Press play, then stomp the footswitch while it loops.</p>

        <div className="card mt-6 flex flex-col items-center gap-5 text-center">
          {!files && config.effects.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a knob">
              {config.effects.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={effect === key}
                  onClick={() => {
                    setEffect(key);
                    if (playing) start(key, knob);
                  }}
                  className={`tag cursor-pointer text-sm ${effect === key ? "!bg-sun font-bold" : ""}`}
                >
                  {label}
                </button>
              ))}
            </div>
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

          {config.knob && !files && (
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
                  if (playing) start(effect, k);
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
            {files
              ? `Recorded through ${name}.`
              : `Simulated sound, generated in your browser to show the idea. It is not a recording of ${name}.`}
          </p>
        </div>
      </div>
    </section>
  );
}
