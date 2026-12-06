// Sound previews for each product page.
//
// To use REAL recordings: put two files of the same performance and the same
// length in public/audio/<slug>/ and list them here, for example
//   "neural-stage": { dry: "/audio/neural-stage/dry.mp3", wet: "/audio/neural-stage/wet.mp3" }
// Products without an entry play a browser-generated simulation, and the page says so.
export const recordings = {};

const guitar = { off: "Bypassed", on: "Plugin on" };

// source: what is played. effects: simulations to choose from.
export const previews = {
  "neural-stage": { source: "riff", effects: [["amp", "Crunch amp + cab"]], ...guitar },
  "atinamatic-tone": { source: "riff", effects: [["rig", "Amp, delay and reverb"]], ...guitar },
  soulcrusher: { source: "chug", effects: [["crush", "High gain"]], ...guitar },
  "parametric-nam": { source: "riff", effects: [["amp", "Amp gain"]], knob: "Gain", ...guitar },
  "nmm-console": { source: "mix", effects: [["master", "Console strip"]], ...guitar },
  "nex-audio": { source: "riff", effects: [["match", "Matched tone"]], off: "Your tone", on: "Matched" },
  "neural-pitch": { source: "hum", effects: [["midi", "Audio to MIDI"]], off: "Hummed input", on: "MIDI playback" },
  arcsyn: { source: "synth", effects: [["capture", "Capture slot"]], off: "Slot off", on: "Slot on" },
  tonematic: { source: "mix", effects: [["master", "Mixed"]], off: "Raw tracks", on: "Mixed" },
  "one-knob-series": {
    source: "riff",
    effects: [["boost", "Boost"], ["dirt", "Dirt"], ["gate", "Gate"], ["tight", "Tight"], ["air", "Air"], ["squash", "Squash"], ["room", "Room"]],
    knob: "Knob",
    ...guitar,
  },
};
