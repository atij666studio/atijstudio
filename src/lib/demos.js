// Sound previews for each product page.
//
// REAL recordings: for each take, two files of the same performance, the same
// length, starting on the same sample: "dry" (the guitar as it goes into the
// plugin) and "wet" (the plugin's output). Put them in public/audio/<slug>/
// and list them by tone, for example:
//
//   "neural-stage": [
//     { tone: "Clean", takes: [
//         { name: "Chords", dry: "/audio/neural-stage/clean-1-dry.mp3", wet: "/audio/neural-stage/clean-1-wet.mp3" },
//         { name: "Arpeggio", dry: "/audio/neural-stage/clean-2-dry.mp3", wet: "/audio/neural-stage/clean-2-wet.mp3" } ] },
//     { tone: "Edge of breakup", takes: [ { dry: "...", wet: "..." } ] },
//     { tone: "High gain", takes: [ { dry: "...", wet: "..." } ] },
//   ],
//
// Takes without a name show as "Take 1", "Take 2"... The player matches the
// two versions' loudness, so "on" isn't judged better just for being louder
// (keepLevels: true in `previews` turns that off, e.g. for a boost pedal).
// Products without recordings show no sound section at all (the simulations
// below are kept but not shown).
export const recordings = {};

// PRESET PREVIEWS: the guitar plugins (Neural Stage, AtiNAMatiC Tone,
// AtiNAMatiC Omni, SoulCrusher) don't get the on/bypass player. Instead their
// page lists recordings of their presets, one player each. Put the files in
// public/audio/<slug>/ and list them here, for example:
//
//   "neural-stage": [
//     { name: "Glassy Clean", src: "/audio/neural-stage/glassy-clean.mp3" },
//     { name: "Plexi Crunch", src: "/audio/neural-stage/plexi-crunch.mp3", note: "Bridge pickup" },
//   ],
//
// A product listed here with no files yet shows no sound section at all.
export const presetSlugs = ["neural-stage", "atinamatic-tone", "atinamatic-omni", "soulcrusher"];
export const presets = {};

const guitar = { off: "Bypassed", on: "Plugin on" };

// source: what is played. effects: simulations to choose from. off / on: the
// footswitch labels. keepLevels: don't loudness-match real recordings.
export const previews = {
  "nmm-console": { source: "mix", effects: [["master", "Console strip"]], ...guitar },
  "nex-audio": { source: "riff", effects: [["match", "Matched tone"]], off: "Your tone", on: "Matched" },
  "atinamatic-midi-extract": { source: "hum", effects: [["midi", "Audio to MIDI"]], off: "Hummed input", on: "MIDI playback" },
  arcsyn: { source: "synth", effects: [["capture", "Capture slot"]], off: "Slot off", on: "Slot on" },
  tonematic: { source: "mix", effects: [["master", "Mixed"]], off: "Raw tracks", on: "Mixed" },
  "one-knob-series": {
    source: "riff",
    effects: [["boost", "Boost"], ["dirt", "Dirt"], ["gate", "Gate"], ["tight", "Tight"], ["air", "Air"], ["squash", "Squash"], ["room", "Room"]],
    knob: "Knob",
    ...guitar,
  },
};
