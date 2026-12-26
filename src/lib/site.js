// Central place for editable site content.
// Swap the placeholder links/email below with real details any time —
// nothing else in the codebase needs to change.

export const site = {
  name: "ATIJ STUDIO",
  shortName: "ATIJ",
  tagline: "Free plugins and apps for guitarists and producers.",
  description:
    "Free audio software: amp sims and pedals, a live rig host, mixing and mastering tools, audio to MIDI, a synth and a DAW. No account, no sign-up.",
  url: "https://atij666studio.github.io/atijstudio", // change if you add a custom domain later (and clear basePath in next.config.mjs)
  email: "atij666studio@gmail.com",
  goatcounter: "atijstudio", // visitor numbers: https://atijstudio.goatcounter.com (see VisitorCount.js)
  social: {
    github: "https://github.com/",
    twitter: "https://twitter.com/",
    linkedin: "https://linkedin.com/",
  },
  // Studio-wide distribution policy: everything ships as freeware, no
  // account or sign-up required — just click download and install. This
  // drives the copy on the plugins pages, so keep it accurate.
  distribution: "Free to download. No account, no sign-up — just click and install.",
  // "Show your support" menu (navbar + About page). Paste each link in;
  // entries without a link show as "coming soon".
  support: [
    { name: "PayPal", note: "Send a one-off tip", url: "https://paypal.me/atijstudio" },
    { name: "Buy Me a Coffee", note: "Buy me a coffee", url: "https://buymeacoffee.com/atijstudio" },
    { name: "Gumroad", note: "Pay what you want", url: "https://atijstudio.gumroad.com/" },
  ],
};

// Path to a file in /public, with the site's base path in front
// (images and backgrounds don't get it added automatically).
export function asset(path) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

// Navbar: Home, one tab per category (see `series` below), About, Contact.
// Defined after `series` so the category tabs follow it.

// Every plugin/product across the studio. `status` drives the badge shown
// on the /plugins and home pages:
//   "available"   -> "Available now" (set `downloadUrl` to a direct download link)
//   "coming-soon" -> "Coming soon"   (not released yet)
// `builtOnNam: true` shows the Neural Amp Modeler / TONE3000 credits on its page.
// `featured: true` puts a product in the big home-page section and the navbar button.
// `image` is a screenshot in /public (cards, featured section, top of the product page).
// Each product's page content (overview, gallery, specs) is in ./productDetails.js.
// To launch a product: set `releaseRepo` ("owner/repo") so the download button lists
// the latest GitHub Release's files, or paste a single direct link into `downloadUrl`;
// either way there's no sign-up or email step. Then change
// `status` to "available".
// Product categories, in display order. Each has its own page and navbar tab (`href`, `nav`),
// and is also a section of the all-products /plugins page. Add a product to one with its
// `series` field; available products are listed first automatically.
export const series = [
  {
    key: "fx",
    href: "/fx",
    nav: "FX",
    title: "FX",
    description: "Amp sims, pedals and live rigs: plug-ins that shape your sound.",
  },
  {
    key: "instruments",
    href: "/instruments",
    nav: "Instruments",
    title: "Instruments",
    description: "Synths you play, with neural captures in their signal path.",
  },
  {
    key: "tools",
    href: "/utility",
    nav: "Utility",
    title: "Utility",
    description: "Apps and plug-ins that help you make music: audio to MIDI, mixing and mastering, tone matching and more.",
  },
  {
    key: "daw",
    href: "/daw",
    nav: "DAW",
    title: "DAW",
    description: "A full studio to record, edit and mix in.",
  },
  {
    key: "other",
    href: "/other",
    nav: "Other",
    title: "Other",
    description: "Apps beyond audio: animation, video and everyday tools.",
  },
];

export const nav = [
  { href: "/", label: "Home" },
  ...series.map((group) => ({ href: group.href, label: group.nav, series: group.key })),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** The category a product belongs to (from its `series`). */
export function seriesOf(product) {
  return series.find((group) => group.key === product.series);
}

export const products = [
  {
    slug: "neural-stage",
    builtOnNam: true,
    name: "Neural Stage",
    series: "fx",
    tagline: "Live guitar rig host built around NAM amp models",
    description:
      "Load up to four NAM captures and blend them live on an LCD blend screen, add a built-in dual-IR cab, run your VST3/CLAP/LV2/AU plugins around the amp in one or two parallel lanes, and play the night from a gig view with gapless scene switching.",
    tags: ["Plugin Host", "NAM Blending", "Live Rig"],
    status: "available",
    price: "Free",
    downloadUrl: null,
    // Download button lists every file in this repo's latest GitHub Release.
    releaseRepo: "atij666studio/NeuralStage-Downloads", // public, installers only (code repo is private)
    // Featured on the home page and in the navbar button. Only one product should have this.
    featured: true,
    image: {
      src: "/screenshots/neural-stage/main.webp",
      alt: "Neural Stage main window: four NAM channels on the neural blend screen, amp controls and scene footswitches",
      width: 1280,
      height: 1000,
    },
  },
  {
    slug: "soulcrusher",
    builtOnNam: true,
    name: "SoulCrusher",
    series: "fx",
    version: "v2.9.0",
    tagline: "High-gain distortion processor + neural amp capture engine",
    description:
      "Five named high-gain character types, each backed by a real NAM capture instead of a synthetic waveshaper — crossfade-morph smoothly between all five, then stack it into a captured amp with a 5-band parametric EQ, gating, and dynamics.",
    tags: ["Distortion", "Neural Amp Capture", "VST3 / Standalone"],
    status: "coming-soon",
    // Shown under the badge while it's coming soon. Set to null to hide.
    statusNote:
      "Being upgraded to AtiNAMatiC Omni captures, so every gain knob sweeps smoothly without losing clarity.",
    platform: "Windows 10/11 (64-bit)",
    price: "Free — donations welcome",
    downloadUrl: null, // TODO: direct download link
    image: {
      src: "/screenshots/soulcrusher/main.webp",
      alt: "SoulCrusher plugin window with its five skull distortion knobs",
      width: 1202,
      height: 828,
    },
  },
  {
    slug: "atinamatic-tone",
    builtOnNam: true,
    name: "AtiNAMatiC Tone",
    series: "fx",
    tagline: "NAM amp sim, multi-effects and plugin host on a 32-slot routing grid",
    // Shown as chips at the top of the product page.
    keyFeatures: [
      "Any .nam capture, A1/A2 model stacking",
      "Plugin host: your VST3 / AU / LV2 as blocks",
      "32-slot grid, serial & parallel routing",
      "40+ amps, cabs & effects",
      "8 scenes per preset, footswitches A–H",
      "Capture gear, or your whole rig, as NAM",
      "Looper, tuner, MIDI learn, 64 presets",
      "Standalone + VST3, CLAP, LV2, AU",
      "Windows, macOS, Linux & Raspberry Pi 5",
    ],
    description:
      "Load any .nam capture with dual A1/A2 model stacking, then build your rig on a 32-slot grid with flexible serial and parallel routing: 40+ DSP blocks — amps, cabs, drives, modulation, delays, reverbs and EQs — or your own VST3, AU and LV2 plugins as blocks. Plus scenes, rig capture, a looper, tuner, MIDI learn and 64 factory presets.",
    tags: ["Amp Sim", "Multi-FX", "NAM"],
    status: "available",
    version: "v1.3.0",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are published in this public repo.
    releaseRepo: "atij666studio/AtiNAMatiC-Tone-Downloads",
    image: {
      src: "/screenshots/atinamatic-tone/main.webp",
      alt: "AtiNAMatiC Tone with a split signal path on the effect grid, a plugin block as the drive before the amp, and the Vintage Drive amp open",
      width: 1402,
      height: 816,
    },
  },
  {
    slug: "atinamatic-omni",
    builtOnNam: true,
    name: "AtiNAMatiC Omni",
    series: "fx",
    tagline: "Every knob of your amp in one model — trainer and player",
    description:
      "Capture your amp once and train one neural network with every knob live: gain, bass, middle, treble, presence and more. Turn them like the real amp instead of jumping between snapshots. Also plays regular NAM/A2, AIDA-X and GuitarML models.",
    tags: ["Omni models", "Every knob", "Trainer", "Player"],
    status: "available",
    version: "v2.0.0",
    price: "Free",
    downloadUrl: null,
    releaseRepo: "atij666studio/AtiNAMatiC-Omni-Downloads", // public, installers only (code repo is private)
    image: {
      src: "/screenshots/atinamatic-omni/main.webp",
      alt: "AtiNAMatiC Omni trainer and player with its colourful amp head and 4x12 cabinet",
      width: 802,
      height: 1032,
    },
  },
  {
    slug: "atinamatic-random",
    builtOnNam: true,
    name: "AtiNAMatiC Random",
    series: "fx",
    tagline: "One click, a whole new rig: amp, cab, tone and pedals",
    description:
      "Press RANDOMIZE and get a complete guitar rig: an amp capture, a cab IR, a coherent tone and a pedalboard, chosen to suit your genre. Use your own NAM, GuitarML and AIDA-X captures, or pull random ones straight from TONE3000. Free and open source.",
    tags: ["Amp Sim", "Randomizer", "NAM", "Open source"],
    status: "available",
    version: "v1.0.0",
    price: "Free and open source",
    downloadUrl: null,
    // Open source (GPLv3): source and installers in the same public repo.
    releaseRepo: "atij666studio/atinamatic-random",
    sourceUrl: "https://github.com/atij666studio/atinamatic-random",
    image: {
      src: "/screenshots/atinamatic-random/main.webp",
      alt: "AtiNAMatiC Random with a rolled Rock rig: Chaos and RANDOMIZE, the amp panel, a GuitarML capture's own knob and the five-pedal FX strip",
      width: 1230,
      height: 1050,
    },
  },
  {
    slug: "nmm-console",
    builtOnNam: true,
    name: "NMM Console",
    series: "tools",
    tagline: "Neural mix & mastering console",
    description:
      "A mix and mastering strip built around NAM captures of outboard gear: neural saturation and compression, a 5-band EQ, stereo width and a true-peak limiter. Load your own .nam files or captures from TONE3000.",
    tags: ["Mixing", "Mastering", "NAM"],
    status: "available",
    version: "v1.0.1",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are published in this public repo.
    releaseRepo: "atij666studio/NMM-Console-Downloads",
    image: {
      src: "/screenshots/nmm-console/main.webp",
      alt: "NMM Console on a playing mix: saturation, compressor, 5-band EQ, master limiter and loudness meters",
      width: 1160,
      height: 480,
    },
  },
  {
    slug: "nex-audio",
    builtOnNam: true,
    name: "Nex Audio",
    series: "tools",
    tagline: "Reference-driven tone matching",
    description:
      "Load a reference track and it finds the closest amp model in your library, loads it and sets a matching EQ and loudness. LEARN listens to your guitar for an even closer match.",
    tags: ["Tone Matching", "Analysis", "NAM"],
    status: "available",
    version: "v1.0.0",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are published in this public repo.
    releaseRepo: "atij666studio/Nex-Audio-Downloads",
    image: {
      src: "/screenshots/nex-audio/main.webp",
      alt: "Nex Audio tone matcher comparing a reference track to the matched tone",
      width: 1440,
      height: 980,
    },
  },
  {
    slug: "atinamatic-midi-extract",
    name: "AtiNAMatiC MIDI Extract",
    series: "tools",
    tagline: "Audio to MIDI — sing, hum or beatbox it in",
    description:
      "Accurate pitch tracking with scale quantize, vibrato followed as pitch bend, in-key harmony, a beatbox-to-drums mode you can teach your own sounds, a built-in piano roll, and audio-file-to-MIDI conversion.",
    tags: ["Audio to MIDI", "Piano Roll", "Drum Mode"],
    status: "available",
    version: "v1.1.3",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are published in this public repo.
    releaseRepo: "atij666studio/AtiNAMatiC-MIDIExtract-Downloads",
    image: {
      src: "/screenshots/atinamatic-midi-extract/main.webp",
      alt: "MIDI Extract with a song turned into MIDI: one take per instrument in the piano roll",
      width: 1100,
      height: 800,
    },
  },
  {
    slug: "atinamatic-trainer",
    builtOnNam: true,
    name: "AtiNAMatiC Trainer",
    series: "tools",
    tagline: "Capture and train NAM and Omni models (trainer only)",
    description:
      "A step-by-step app that records your amp, pedal or rig and trains a .nam model from it on your own computer. It can also make AtiNAMatiC Omni models. It is a trainer only: play the .nam files in any NAM player, and Omni models in AtiNAMatiC Omni.",
    tags: ["NAM Capture", "Training", "Omni"],
    status: "available",
    version: "v1.0.0",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are published in this public repo.
    releaseRepo: "atij666studio/AtiNAMatiC-Trainer-Downloads",
    image: {
      src: "/screenshots/atinamatic-trainer/1-choose.webp",
      alt: "AtiNAMatiC Trainer's first step: a big source knob to choose amp, pedal, amp + cab or Omni",
      width: 1180,
      height: 711,
    },
  },
  {
    slug: "model-memory",
    name: "Model Memory",
    series: "tools",
    tagline: "Stateful hardware models",
    description:
      "Captures of real gear that remember what happened before: a compressor that releases slower after hard work, a tube stage that shifts bias, a supply that sags and recovers. Play the demo models or train your own gear.",
    tags: ["Hardware Modelling", "Capture", "Training"],
    status: "available",
    version: "v0.2.1",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are built and published in this public repo.
    releaseRepo: "atij666studio/model-memory-releases",
    image: {
      src: "/screenshots/model-memory/main.webp",
      alt: "Model Memory playing a demo model: eight memory cells with their attack and release times, and the memory load over time",
      width: 1800,
      height: 1200,
    },
  },
  {
    slug: "time-architect",
    name: "Time Architect",
    series: "tools",
    tagline: "Temporal component editor",
    description:
      "Edit how a sound evolves, not how it looks as a waveform. It splits every note into attack, body, harmonics and noise, and you draw how each layer develops over the note's time.",
    tags: ["Transient Design", "Envelope", "Sound Design"],
    status: "available",
    version: "v0.2.1",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are built and published in this public repo.
    releaseRepo: "atij666studio/time-architect-releases",
    image: {
      src: "/screenshots/time-architect/main.webp",
      alt: "Time Architect on a guitar: four layer lanes (attack, body, harmonics, noise) with their drawn curves, and the layer knobs below",
      width: 1040,
      height: 808,
    },
  },
  {
    slug: "interaction-engine",
    name: "Interaction Engine",
    series: "tools",
    tagline: "Coupled source physics",
    description:
      "Two tracks, one physical system. Feed it the kick on a bass: the kick doesn't duck the bass, it rings the bass's own harmonics like a struck drum head, through a shared nonlinear medium or one captured from real gear.",
    tags: ["Sidechain", "Physical Modelling", "Mixing"],
    status: "available",
    version: "v0.3.1",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are built and published in this public repo.
    releaseRepo: "atij666studio/interaction-engine-releases",
    image: {
      src: "/screenshots/interaction-engine/main.webp",
      alt: "Interaction Engine with a kick driving a bass: the two bodies' hits on the scope, and the coupling, sensitivity, decay and resonance knobs",
      width: 980,
      height: 760,
    },
  },
  {
    slug: "arrangement-reactive-processor",
    name: "Arrangement-Reactive Processor",
    series: "tools",
    tagline: "Effects that follow the arrangement",
    description:
      "An effect whose behaviour depends on the arrangement, not just its input. On a rhythm guitar it hears the kick, bass, vocal and lead: when the vocal enters the guitar spreads out, in a breakdown it blooms, during a solo it steps back.",
    tags: ["Mixing", "Sidechain", "Rules"],
    status: "available",
    version: "v0.1.0",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are built and published in this public repo.
    releaseRepo: "atij666studio/arrangement-reactive-processor-releases",
    image: {
      src: "/screenshots/arrangement-reactive-processor/main.webp",
      alt: "Arrangement-Reactive Processor on a rhythm guitar: the tracks it hears, the timeline of features, and eight rules that steer width, motion, low end and more",
      width: 1062,
      height: 837,
    },
  },
  {
    slug: "sonic-dna-transplant",
    name: "Sonic DNA Transplant",
    series: "tools",
    tagline: "Sound behaviour transfer",
    description:
      "Transfer how a sound behaves, not just how it sounds. Load a target and a donor, then transplant only the parts of the donor's behaviour you choose: its attack, body, decay, harmonic evolution, noise, resonance or instability.",
    tags: ["Sound Design", "Drums", "Transfer"],
    status: "available",
    version: "v0.1.1",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are built and published in this public repo.
    releaseRepo: "atij666studio/sonic-dna-transplant-releases",
    image: {
      src: "/screenshots/sonic-dna-transplant/main.webp",
      alt: "Sonic DNA Transplant with a target groove and a donor: the behaviour view comparing their energy over time, and the gene knobs",
      width: 1240,
      height: 800,
    },
  },
  {
    slug: "sound-atlas",
    name: "Sound Atlas",
    series: "tools",
    tagline: "Sample intelligence (beta)",
    description:
      "Your sample library, understood musically. Search your own samples in plain words, hear loops in your song's tempo and key, see what fits, plan arrangements and learn the notes. It never changes, moves or renames your files.",
    tags: ["Sample Manager", "Search", "Beta"],
    status: "available",
    version: "v0.3.0-beta",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are built and published in this public repo.
    releaseRepo: "atij666studio/sound-atlas-releases",
    image: {
      src: "/screenshots/sound-atlas/main.webp",
      alt: "Sound Atlas searching a sample library in plain words, each result showing why it matched",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "performance-graft",
    name: "Performance Graft",
    series: "tools",
    tagline: "Performance feel transfer",
    description:
      "Transfer the feel of one guitar take onto another. Keep the take with the right notes and sound, and give it the timing, dynamics, attack, vibrato and palm-mute character of your most expressive take.",
    tags: ["Guitar", "Editing", "ARA"],
    status: "available",
    version: "v0.10.2",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are built and published in this public repo.
    releaseRepo: "atij666studio/performance-graft-releases",
    image: {
      src: "/screenshots/performance-graft/main.webp",
      alt: "Performance Graft with two guitar takes: the grafted result's spectrum, the timing and level changes per note, and the transfer knobs",
      width: 1240,
      height: 800,
    },
  },
  {
    slug: "arcsyn",
    builtOnNam: true,
    name: "ArcSyn",
    series: "instruments",
    tagline: "Neural capture synthesizer",
    description:
      "A two-oscillator polyphonic synth with two neural capture slots that run real amps, pedals and outboard gear (NAM, AtiNAMatiC Omni, AIDA-X, GuitarML) inside the signal path — plus a mod matrix, arpeggiator, sequencer, effects and 302 factory presets.",
    tags: ["Synth", "Neural Capture", "Instrument"],
    status: "available",
    version: "v2.0.0",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are published in this public repo.
    releaseRepo: "atij666studio/ArcSyn-Downloads",
    image: {
      src: "/screenshots/arcsyn/main.webp",
      alt: "ArcSyn synthesizer main panel with oscillators, filters, NAM slots and effects",
      width: 1520,
      height: 1080,
    },
  },
  {
    slug: "one-knob-series",
    name: "AtiNAMatiC — One Knob Series",
    series: "fx",
    tagline: "23 single-knob plug-ins: Boost, Dirt, Gate, Air, Tight and more",
    description:
      "A line of focused, single-purpose plugins — one knob, one job. Boost, saturation, gating, compression, low-end tightening, room and more, built to shape a tone fast without menu-diving.",
    tags: ["Effects", "Utility Plugins", "Open source"],
    status: "available",
    version: "v1.0.0",
    price: "Free and open source",
    downloadUrl: null,
    // Download window lists the latest release (all-in-one installers + one zip per plug-in).
    releaseRepo: "atij666studio/One-Knob-Series",
    // Open source: "Source code" button -> latest release (source zip is listed there).
    sourceUrl: "https://github.com/atij666studio/One-Knob-Series/releases/latest",
    image: {
      src: "/screenshots/one-knob-series/hero.webp",
      alt: "Five One Knob plugins side by side: Boost, Dirt, Cab, Cohere and Air",
      width: 2000,
      height: 535,
    },
  },
  {
    slug: "animora-studio",
    name: "Animora Studio",
    series: "other",
    tagline: "2D sprite and character animation for games",
    description:
      "Turns artwork, sprite sheets or short video clips into game animations: remove the background, rig a character, generate animations, edit frames, and export sprite sheets for Unity, Godot, Phaser and other engines. Runs offline; nothing is uploaded.",
    tags: ["Sprites", "Animation", "Game dev"],
    status: "available",
    version: "v0.2.0",
    price: "Free",
    downloadUrl: null,
    // Code repo is private; installers are published in this public repo.
    releaseRepo: "atij666studio/animora-studio-releases",
    image: {
      src: "/screenshots/animora-studio/animate.webp",
      alt: "Animora Studio's Animate step: a rigged demo knight, its animations and the game templates",
      width: 1500,
      height: 900,
    },
  },
  {
    slug: "tonematic",
    name: "ToneMatic",
    series: "daw",
    tagline: "A fast, lightweight native DAW",
    description:
      "A multitrack DAW built on Tracktion Engine for recording, editing, MIDI and mixing — light and quick, with a classic studio workflow that feels instantly familiar.",
    tags: ["DAW", "Recording", "MIDI", "Open source"],
    status: "available",
    version: "v0.1.1",
    price: "Free and open source",
    downloadUrl: null,
    // Download window lists the latest release: the Windows installer and the
    // early macOS (Apple Silicon) and Linux builds.
    releaseRepo: "atij666studio/ToneMatic",
    downloadTitles: { macOS: "macOS (Apple Silicon)" },
    downloadLabels: [
      ["macos", "Early build: unzip, move to Applications, then right-click > Open"],
      ["linux", "Early build: unpack and run ToneMatic/Tonematic"],
    ],
    // Open source: "Source code" button -> latest release (source zip is listed there).
    sourceUrl: "https://github.com/atij666studio/ToneMatic/releases/latest",
    image: {
      src: "/screenshots/tonematic/mix.webp",
      alt: "ToneMatic mix window with channel strips, EQ, dynamics, sends and faders",
      width: 2560,
      height: 1008,
    },
  },
];

// Projects the apps are built on or work with. Shown on the About page.
export const credits = [
  {
    name: "Neural Amp Modeler (NAM)",
    by: "Steven Atkinson",
    url: "https://github.com/sdatkinson/neural-amp-modeler",
    note: "The open-source neural amp modeling project that made all of this possible.",
  },
  {
    name: "TONE3000",
    by: "tone3000.com",
    url: "https://www.tone3000.com",
    note: "Home of thousands of community-shared captures, browsable from inside several of the apps.",
  },
  {
    name: "AIDA-X and GuitarML",
    by: "the AIDA DSP and GuitarML projects",
    url: "https://github.com/GuitarML",
    note: "Neural amp model formats the players can load.",
  },
  {
    name: "RTNeural",
    by: "Jatin Chowdhury",
    url: "https://github.com/jatinchowdhury18/RTNeural",
    note: "Real-time neural network inference used to play AIDA-X and GuitarML models.",
  },
  {
    name: "JUCE",
    by: "Raw Material Software",
    url: "https://juce.com",
    note: "The audio framework every plugin and app here is built with.",
  },
  {
    name: "Tracktion Engine and Airwindows",
    by: "Tracktion and Chris Johnson",
    url: "https://github.com/Tracktion/tracktion_engine",
    note: "The engine ToneMatic is built on, and the effects library it ships with, alongside many more open-source plugins.",
  },
];

// Available products first, otherwise keeping the order above.
// GitHub "new issue" page (bug report / feedback forms) for a released product
export function feedbackUrl(product) {
  return product?.releaseRepo ? `https://github.com/${product.releaseRepo}/issues/new/choose` : null;
}

export function availableFirst(list) {
  const rank = (p) => (p.status === "available" ? 0 : 1);
  return [...list].sort((a, b) => rank(a) - rank(b));
}

export const values = [
  {
    title: "Real captures, not guesses",
    description: "Every model starts from a real reamp, not a hand-tuned waveshaper standing in for one.",
  },
  {
    title: "Built by a player",
    description: "Every plugin gets played into a real mix before it ships — if it doesn't sit right on a track, it's not done.",
  },
  {
    title: "One person, direct line",
    description: "You're talking to the person actually building the plugins, not a support queue.",
  },
  {
    title: "Free, no gatekeeping",
    description: "No account walls, no email harvesting — click download and install. Donations are welcome, never required.",
  },
];

// Pulled from the AtiNAMatiC Omni project's own README — keep this in sync
// with that project if the pitch changes.
export const technology = {
  eyebrow: "Signature technology",
  title: "A neural amp model that actually turns smoothly.",
  summary:
    "Most captures that cover a knob bundle a handful of fixed snapshots and switch between them at set knob positions — turn the knob and you jump from one capture to the next. AtiNAMatiC Omni trains a single neural network that takes the knob's value as an input alongside the audio, so it genuinely interpolates — and extrapolates beyond — the settings it was trained on.",
  howItWorks: [
    {
      step: "01",
      title: "Reamp",
      description: "Play the same signal through a real amp or pedal at several settings of one control — e.g. gain from clean to full dime.",
    },
    {
      step: "02",
      title: "Train",
      description: "A small neural network learns the sound at every setting in between, not just the ones that were captured.",
    },
    {
      step: "03",
      title: "Play",
      description: "A real-time C++ engine runs the trained model in a JUCE plugin, so turning the virtual knob sweeps the tone continuously in your DAW.",
    },
  ],
  status:
    "Coming soon as a free download. AtiNAMatiC Omni builds on Steven Atkinson's open-source Neural Amp Modeler; its training pipeline, Omni model format and real-time engine are ATIJ's own work, written to make the knob a model input.",
};
