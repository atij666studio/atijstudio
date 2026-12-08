"use client";

import { useEffect, useRef, useState } from "react";
import { presets } from "@/lib/demos";
import { asset } from "@/lib/site";

// Recordings of a product's presets (src/lib/demos.js `presets`), one at a
// time. Renders nothing until the product has recordings.
export default function PresetPreview({ slug, name }) {
  const list = presets[slug];
  const [playing, setPlaying] = useState(-1);
  const [error, setError] = useState(false);
  const player = useRef(null);

  useEffect(() => () => player.current?.pause(), []);

  if (!list?.length) return null;

  function play(i) {
    const a = (player.current ??= new Audio());
    a.onended = () => setPlaying(-1);
    if (playing === i) {
      a.pause();
      setPlaying(-1);
      return;
    }
    setError(false);
    a.src = asset(list[i].src);
    a.play().then(
      () => setPlaying(i),
      () => {
        setError(true);
        setPlaying(-1);
      }
    );
  }

  return (
    <section id="listen" className="scroll-mt-20 border-b-2 border-border py-16">
      <div className="shell max-w-3xl">
        <span className="eyebrow">Have a listen</span>
        <h2 className="mt-4 font-display text-4xl">Preset previews</h2>
        <p className="mt-2 text-muted">A few of {name}&apos;s presets, recorded straight from the plugin.</p>
        <div className="card mt-6 flex flex-col gap-3">
          {list.map((preset, i) => (
            <div key={preset.src} className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => play(i)}
                aria-label={`${playing === i ? "Stop" : "Play"} ${preset.name}`}
                className="btn-primary !px-4"
              >
                {playing === i ? "■" : "▶"}
              </button>
              <div>
                <p className="font-hand text-xl">{preset.name}</p>
                {preset.note && <p className="text-xs text-muted">{preset.note}</p>}
              </div>
            </div>
          ))}
          {error && <p className="text-sm text-accent-2">The audio couldn&apos;t be played in this browser.</p>}
        </div>
      </div>
    </section>
  );
}
