import { Barlow, Barlow_Condensed, Barlow_Semi_Condensed, Lora, Mr_Dafoe } from "next/font/google";
import { asset } from "@/lib/site";

// Each app's name as the app itself draws it: same typeface, weight, tracking
// and colours (taken from the app's source), on a nameplate in the app's own
// header colour. Sizes are in the app's pixels (`u`), scaled so every title
// lands at about the same size on the page. Apps without a wordmark of their
// own (AtiNAMatiC Tone) get the site's usual heading instead.
//
// Verdana and Georgia are what the apps use (JUCE's default sans on Windows,
// and ToneMatic's tagline); they're system fonts that can't be embedded, so
// visitors without them see the nearest fallback.

const barlow = Barlow({ subsets: ["latin"], weight: "700" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600", "700"] });
const mrDafoe = Mr_Dafoe({ subsets: ["latin"], weight: "400" });
const lora = Lora({ subsets: ["latin"], weight: "700", style: "italic" });
const barlowSemi = Barlow_Semi_Condensed({ subsets: ["latin"], weight: "600" });

const VERDANA = 'Verdana, Geneva, "DejaVu Sans", sans-serif';
const GEORGIA = 'Georgia, "Times New Roman", serif';

const u = (n) => `calc(var(--u) * ${n})`;

// ArcSyn's logo mark (BrandArt::drawLogoMark): a knob's 270-degree sweep
// around one cycle that morphs from sine to saw. Drawn in a 100 x 100 box.
const ARC = (() => {
  const size = 100, ringW = size * 0.085, r = size / 2 - ringW, c = size / 2;
  const at = (deg) => [c + r * Math.sin((deg * Math.PI) / 180), c - r * Math.cos((deg * Math.PI) / 180)];
  const [sx, sy] = at(-135);
  const [ex, ey] = at(135);
  const w = r * 1.25, h = r * 0.55, x0 = c - w / 2;
  const wave = Array.from({ length: 97 }, (_, i) => {
    const t = i / 96;
    const sine = Math.sin(t * 2 * Math.PI);
    const saw = 2 * ((t + 0.5) % 1) - 1;
    const blend = Math.min(1, Math.max(0, (t - 0.35) / 0.4));
    return `${i ? "L" : "M"}${(x0 + t * w).toFixed(2)} ${(c - h * (sine + (saw - sine) * blend)).toFixed(2)}`;
  }).join(" ");
  return { ringW, r, arc: `M${sx} ${sy} A${r} ${r} 0 1 1 ${ex} ${ey}`, tip: [ex, ey], wave };
})();

function ArcSynMark({ size }) {
  return (
    <svg viewBox="0 0 100 100" style={{ width: size, height: size }} aria-hidden="true">
      <defs>
        <linearGradient id="arcsyn-sweep" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#e7a85a" />
          <stop offset="1" stopColor="#e0614f" />
        </linearGradient>
      </defs>
      <path d={ARC.arc} fill="none" stroke="url(#arcsyn-sweep)" strokeWidth={ARC.ringW} strokeLinecap="round" />
      <circle cx={ARC.tip[0]} cy={ARC.tip[1]} r={ARC.ringW * 0.75} fill="#e8806f" />
      <path d={ARC.wave} fill="none" stroke="#e9e6df" strokeWidth={ARC.ringW * 0.42} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Chrome letters of the AtiNAMatiC badge, with its blue / pink / green N A M
const chrome = {
  background: "linear-gradient(180deg, #ffffff 0%, #c9ccd2 45%, #8d9199 55%, #e6e8ec 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};
const neon = (c) => ({ color: c, textShadow: `0 0 ${u(4)} ${c}99` });

// Every titled app: its scale and its plate. `scale` evens out the apps'
// own title sizes (they range from 18 to 40 px in the apps).
const TITLES = {
  "atinamatic-midi-extract": {
    // The ATIJ TOOLS faceplate: walnut sides, sand plate, Georgia bold italic, tangerine rule
    scale: 1.2,
    plate: {
      background: "#e7e1d4",
      boxShadow: `inset ${u(6)} 0 0 #6b3a1f, inset ${u(-6)} 0 0 #6b3a1f, inset 0 ${u(-2)} 0 #e0702c`,
      padding: `${u(12)} ${u(28)}`,
    },
    content: (
      <span className="flex flex-col items-start">
        <span style={{ fontFamily: GEORGIA, fontWeight: 700, fontStyle: "italic", fontSize: u(29), color: "#2a2620", lineHeight: 1.1 }}>
          MIDI Extract
        </span>
        <span style={{ fontFamily: VERDANA, fontWeight: 700, fontSize: u(8.5), color: "#5f574b", letterSpacing: "0.2em", marginTop: u(3) }}>
          AUDIO TO MIDI
        </span>
      </span>
    ),
  },
  "neural-stage": {
    scale: 1.4,
    plate: { background: "linear-gradient(180deg, #34363b 0%, #23252a 55%, #1b1c20 100%)", boxShadow: `inset 0 ${u(-2)} 0 rgb(0 0 0 / 0.85)` },
    content: (
      <span className="flex items-center" style={{ gap: u(6) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/atij-logo.webp")} alt="" style={{ height: u(34), width: "auto" }} />
        <span className={barlowCondensed.className} style={{ fontSize: u(24), fontWeight: 700, letterSpacing: "0.06em" }}>
          <span style={{ color: "#e6d9c2" }}>NEURAL</span>
          <span style={{ color: "#ff7a1f", marginLeft: u(2) }}>STAGE</span>
        </span>
      </span>
    ),
  },
  "nex-audio": {
    // The ATIJ TOOLS faceplate, Nex Audio's colourway: walnut sides, olive plate, Georgia bold italic, amber rule
    scale: 1.2,
    plate: {
      background: "#4a4c39",
      boxShadow: `inset ${u(6)} 0 0 #6b3a1f, inset ${u(-6)} 0 0 #6b3a1f, inset 0 ${u(-2)} 0 #e39a2b`,
      padding: `${u(12)} ${u(28)}`,
    },
    content: (
      <span className="flex flex-col items-start">
        <span style={{ fontFamily: GEORGIA, fontWeight: 700, fontStyle: "italic", fontSize: u(29), color: "#f0e8d2", lineHeight: 1.1 }}>
          Nex Audio
        </span>
        <span style={{ fontFamily: VERDANA, fontWeight: 700, fontSize: u(8.5), color: "#bdb59d", letterSpacing: "0.2em", marginTop: u(3) }}>
          REFERENCE TONE MATCHER
        </span>
      </span>
    ),
  },
  "model-memory": {
    // Its faceplate: oxblood plate, Lora bold italic in cream, the four slanted stripes, Barlow tagline
    scale: 1.2,
    plate: { background: "#5b2324", boxShadow: `inset 0 ${u(-2)} 0 #7a3533`, padding: `${u(12)} ${u(26)}` },
    content: (
      <span className="flex flex-col items-start">
        <span className="flex items-center" style={{ gap: u(12) }}>
          <span className={lora.className} style={{ fontSize: u(28), color: "#f0e4c8", lineHeight: 1.1 }}>
            Model Memory
          </span>
          <span className="flex" style={{ gap: u(3) }} aria-hidden="true">
            {["#d8452b", "#ec8a2c", "#e0b03a", "#2e9c8f"].map((c) => (
              <span key={c} style={{ width: u(7), height: u(26), background: c, transform: "skewX(-18deg)" }} />
            ))}
          </span>
        </span>
        <span className={barlowSemi.className} style={{ fontSize: u(9), color: "#c9a98a", letterSpacing: "0.22em", marginTop: u(4) }}>
          STATEFUL HARDWARE MODELS
        </span>
      </span>
    ),
  },
  "nmm-console": {
    // Its faceplate: walnut sides, dark charcoal-blue anodised plate, Georgia bold italic in cream, brass rule
    scale: 1.2,
    plate: {
      background: "linear-gradient(180deg, #384047 0%, #2d3439 100%)",
      boxShadow: `inset ${u(6)} 0 0 #6b3a1f, inset ${u(-6)} 0 0 #6b3a1f, inset 0 ${u(-2)} 0 #c28a1c`,
      padding: `${u(12)} ${u(28)}`,
    },
    content: (
      <span className="flex flex-col items-start">
        <span style={{ fontFamily: GEORGIA, fontWeight: 700, fontStyle: "italic", fontSize: u(29), color: "#eee6d3", lineHeight: 1.1 }}>
          NMM Console
        </span>
        <span style={{ fontFamily: VERDANA, fontWeight: 700, fontSize: u(8.5), color: "#b4ab98", letterSpacing: "0.2em", marginTop: u(3) }}>
          NEURAL MIX &amp; MASTERING
        </span>
      </span>
    ),
  },
  arcsyn: {
    scale: 1.36,
    plate: { background: "#16171b", boxShadow: `inset 0 ${u(-1)} 0 #2a2c32` },
    content: (
      <span className={`flex items-center ${barlow.className}`} style={{ gap: u(9), fontWeight: 700 }}>
        <ArcSynMark size={u(30)} />
        <span className="flex flex-col items-start">
          <span style={{ fontSize: u(25), color: "#e9e6df", lineHeight: 1.05 }}>ArcSyn</span>
          <span style={{ fontSize: u(9.5), color: "#e7a85a", letterSpacing: "0.2em", marginTop: u(2) }}>
            NEURAL CAPTURE SYNTH
          </span>
        </span>
      </span>
    ),
  },
  "atinamatic-omni": {
    scale: 0.85,
    plate: {
      background: "linear-gradient(180deg, #2b2d31 0%, #17181b 100%)",
      boxShadow: `inset 0 0 0 ${u(2.5)} #8b8f96, inset 0 0 0 ${u(4)} #3a3c41`,
    },
    content: (
      <span className="relative inline-block" style={{ paddingRight: u(78), paddingBottom: u(18) }}>
        <span style={{ fontFamily: "Arial, Helvetica, sans-serif", fontWeight: 700, fontSize: u(46), letterSpacing: "0.01em", lineHeight: 1 }}>
          <span style={chrome}>Ati</span>
          <span style={neon("#2878ff")}>N</span>
          <span style={neon("#eb28c8")}>A</span>
          <span style={neon("#3cdc3c")}>M</span>
          <span style={chrome}>atiC</span>
        </span>
        <span
          className={`absolute ${mrDafoe.className}`}
          style={{
            right: u(-2),
            bottom: u(-10),
            fontSize: u(40),
            color: "#f3e8ff",
            transform: "rotate(-9deg)",
            textShadow: `0 0 ${u(5)} #eb28c8, 0 0 ${u(12)} #eb28c899`,
          }}
        >
          Omni
        </span>
      </span>
    ),
  },
  "one-knob-series": {
    scale: 1,
    plate: { background: "#18191b", boxShadow: `inset 0 ${u(3)} 0 #2b2d31` },
    content: (
      <span className={`flex flex-col items-start ${barlowCondensed.className}`}>
        <span style={{ fontSize: u(12), fontWeight: 500, letterSpacing: "0.25em", color: "#9a968c" }}>ONE KNOB SERIES</span>
        <span style={{ fontSize: u(34), fontWeight: 600, letterSpacing: "0.02em", color: "#e6e2d8", lineHeight: 1.1, marginTop: u(4) }}>
          AtiNAMatiC
        </span>
      </span>
    ),
  },
  tonematic: {
    scale: 0.9,
    plate: { background: "radial-gradient(circle at 20% 20%, #2c2216 0%, #0c0d0f 75%)" },
    content: (
      <span className="flex items-center" style={{ gap: u(18) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/tonematic-icon.webp")} alt="" style={{ height: u(72), width: u(72) }} />
        <span className="flex flex-col items-start">
          <span style={{ fontFamily: VERDANA, fontWeight: 700, fontSize: u(38), letterSpacing: "0.16em", color: "#eeebe4", lineHeight: 1.1 }}>
            TONEMATIC
          </span>
          <span style={{ fontFamily: GEORGIA, fontStyle: "italic", fontSize: u(17), color: "#f2a33a", marginTop: u(4) }}>
            Where tone becomes music.
          </span>
        </span>
      </span>
    ),
  },
};

export function hasAppTitle(slug) {
  return slug in TITLES;
}

// The page's <h1>: the app's own wordmark on its nameplate. The name itself
// is what's read out (the subtitles are part of the artwork).
export default function AppTitle({ slug, name }) {
  const t = TITLES[slug];
  if (!t) return null;
  return (
    <h1 aria-label={name} className="m-0 text-left" style={{ "--u": `calc(min(1.6px, 0.22vw) * ${t.scale})` }}>
      <span
        aria-hidden="true"
        className="inline-flex items-center whitespace-nowrap border-[3px] border-border"
        style={{
          padding: `${u(12)} ${u(20)}`,
          borderRadius: "12px 4px 14px 5px",
          boxShadow: `6px 6px 0 var(--border-color)`,
          ...t.plate,
          ...(t.plate.boxShadow ? { boxShadow: `${t.plate.boxShadow}, 6px 6px 0 var(--border-color)` } : {}),
        }}
      >
        {t.content}
      </span>
    </h1>
  );
}
