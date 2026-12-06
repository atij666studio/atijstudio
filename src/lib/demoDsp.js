// Tiny synthesiser and effects for the simulated previews. These are rough
// stand-ins written for the website, not the plugins' own processing.

const TAU = Math.PI * 2;
export const LOOP_SECONDS = 4;

// repeatable noise, so a preview sounds the same on every visit
function noise(seed = 1) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 1073741823.5) - 1;
}

// plucked string (Karplus-Strong)
function pluck(out, sr, at, freq, dur, level, rand, damping = 0.996) {
  const n = Math.round(sr / freq);
  const line = Array.from({ length: n }, rand);
  const start = Math.floor(at * sr);
  const len = Math.floor(dur * sr);
  for (let i = 0; i < len && start + i < out.length; i++) {
    const j = i % n;
    const v = line[j];
    line[j] = (v + line[(j + 1) % n]) * 0.5 * damping;
    out[start + i] += v * level * Math.min(1, (len - i) / (sr * 0.02));
  }
}

function tone(out, sr, at, dur, level, wave) {
  const start = Math.floor(at * sr);
  const len = Math.floor(dur * sr);
  for (let i = 0; i < len && start + i < out.length; i++) {
    const env = Math.min(1, i / (sr * 0.02), (len - i) / (sr * 0.05));
    out[start + i] += wave(i / sr) * level * env;
  }
}

const saw = (f) => (t) => 2 * ((t * f) % 1) - 1;
const MELODY = [220, 261.63, 329.63, 293.66, 261.63, 246.94, 196, 220];

export function makeSource(kind, sr) {
  const out = new Float32Array(Math.floor(sr * LOOP_SECONDS));
  const rand = noise(7);
  if (kind === "riff") {
    [110, 164.81, 220, 196, 164.81, 146.83, 130.81, 164.81].forEach((f, i) => pluck(out, sr, i * 0.5, f, 0.48, 0.35, rand));
  } else if (kind === "chug") {
    for (let i = 0; i < 16; i++) {
      const f = i % 8 === 6 ? 98 : 82.41;
      pluck(out, sr, i * 0.25, f, 0.2, 0.3, rand, 0.99);
      pluck(out, sr, i * 0.25, f * 1.5, 0.2, 0.22, rand, 0.99);
    }
  } else if (kind === "hum") {
    MELODY.forEach((f, i) =>
      tone(out, sr, i * 0.5, 0.45, 0.25, (t) => {
        const p = TAU * f * t + 1.2 * Math.sin(TAU * 5 * t);
        return Math.sin(p) + 0.25 * Math.sin(2 * p);
      })
    );
  } else if (kind === "synth") {
    MELODY.forEach((f, i) => tone(out, sr, i * 0.5, 0.45, 0.14, (t) => saw(f / 2)(t) + saw((f / 2) * 1.006)(t)));
  } else {
    // "mix": kick, snare, bass and plucked notes
    for (let i = 0; i < 8; i++) {
      const at = i * 0.5;
      if (i % 2 === 0) tone(out, sr, at, 0.25, 0.5, (t) => Math.sin(TAU * (50 * t + 4 * (1 - Math.exp(-t * 25)))) * Math.exp(-t * 12));
      else tone(out, sr, at, 0.2, 0.25, (t) => rand() * Math.exp(-t * 22));
      tone(out, sr, at, 0.4, 0.12, (t) => Math.sin(TAU * (i < 4 ? 55 : 43.65) * t));
      pluck(out, sr, at + 0.25, MELODY[i], 0.24, 0.15, rand);
    }
  }
  return out;
}

// one-pole filters
function lowpass(x, sr, hz) {
  const a = 1 - Math.exp((-TAU * hz) / sr);
  let y = 0;
  return x.map((v) => (y += a * (v - y)));
}
function highpass(x, sr, hz) {
  const low = lowpass(x, sr, hz);
  return x.map((v, i) => v - low[i]);
}
const drive = (x, gain) => x.map((v) => Math.tanh(v * gain));

function compress(x, sr, amount) {
  let env = 0;
  const release = Math.exp(-1 / (sr * 0.12));
  const threshold = 0.25 - 0.2 * amount;
  return x.map((v) => {
    env = Math.max(Math.abs(v), env * release);
    return env > threshold ? v * Math.pow(threshold / env, 0.75) : v;
  });
}

function echo(x, sr, seconds, feedback, mix) {
  const d = Math.floor(seconds * sr);
  const wet = new Float32Array(x.length);
  // two passes so the tail wraps cleanly around the loop
  for (let pass = 0; pass < 2; pass++)
    for (let i = 0; i < x.length; i++) {
      const j = (i - d + x.length) % x.length;
      wet[i] = x[j] + wet[j] * feedback;
    }
  return x.map((v, i) => v + wet[i] * mix);
}

const room = (x, sr, mix) =>
  [0.029, 0.037, 0.043].reduce((y, s) => {
    const r = echo(x, sr, s, 0.7, mix * 0.25);
    return y.map((v, i) => v + r[i] - x[i]);
  }, x);

const cab = (x, sr) => highpass(lowpass(lowpass(x, sr, 4500), sr, 4500), sr, 90);
const amp = (x, sr, k) => cab(drive(highpass(x, sr, 120), 2 + 28 * k), sr);

const EFFECTS = {
  amp,
  rig: (x, sr) => room(echo(amp(x, sr, 0.25), sr, 0.375, 0.35, 0.35), sr, 0.25),
  crush: (x, sr) => cab(drive(drive(highpass(x.map((v) => (Math.abs(v) < 0.015 ? v * 0.2 : v)), sr, 160), 30), 4), sr),
  master: (x, sr) => {
    const c = compress(x, sr, 0.6);
    const air = highpass(c, sr, 5000);
    return drive(c.map((v, i) => v + air[i] * 0.6), 1.8);
  },
  match: (x, sr) => {
    const a = amp(x, sr, 0.4);
    const low = lowpass(a, sr, 350);
    return a.map((v, i) => v + low[i] * 0.7);
  },
  midi: (x, sr) => {
    const out = new Float32Array(x.length);
    MELODY.forEach((f, i) => tone(out, sr, i * 0.5, 0.45, 0.22, (t) => Math.sign(Math.sin(TAU * f * t)) * Math.exp(-t * 3)));
    return out;
  },
  capture: (x, sr) => cab(drive(x, 9), sr),
  boost: (x, sr, k) => drive(x.map((v) => v * (1 + 3 * k)), 1),
  dirt: (x, sr, k) => lowpass(drive(x, 1 + 25 * k), sr, 5000),
  gate: (x, sr, k) => {
    // add hiss first so there is something to gate
    const rand = noise(3);
    let env = 0;
    let g = 1;
    return x.map((v) => {
      const n = v + rand() * 0.02;
      env = Math.max(Math.abs(n), env * 0.999);
      g += ((env > 0.01 + 0.15 * k ? 1 : 0) - g) * 0.004;
      return n * g;
    });
  },
  tight: (x, sr, k) => highpass(highpass(x, sr, 40 + 360 * k), sr, 40 + 360 * k),
  air: (x, sr, k) => {
    const hi = highpass(x, sr, 4000);
    return x.map((v, i) => v + hi[i] * 4 * k);
  },
  squash: (x, sr, k) => compress(x, sr, k).map((v) => v * (1 + 2.5 * k)),
  room: (x, sr, k) => room(x, sr, 1.2 * k),
};

// match average loudness so "on" isn't judged better just for being louder
function level(x, target) {
  let sum = 0;
  let peak = 0;
  for (const v of x) {
    sum += v * v;
    peak = Math.max(peak, Math.abs(v));
  }
  const rms = Math.sqrt(sum / x.length) || 1;
  const g = Math.min(target / rms, 0.95 / (peak || 1));
  return x.map((v) => v * g);
}

export function makePair(source, effect, knob, sr) {
  let dry = makeSource(source, sr);
  // the hiss belongs to both sides of the gate demo
  if (effect === "gate") {
    const rand = noise(3);
    const clean = dry;
    const wet = EFFECTS.gate(clean, sr, knob);
    dry = clean.map((v) => v + rand() * 0.02);
    return { dry, wet };
  }
  const wet = EFFECTS[effect](dry, sr, knob);
  // Boost is meant to be louder, so it keeps its level change
  if (effect === "boost") return { dry: dry.map((v) => v * 0.5), wet: wet.map((v) => v * 0.5) };
  return { dry: level(dry, 0.14), wet: level(wet, 0.14) };
}
