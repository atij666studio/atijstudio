// Content for each product page (/plugins/<slug>/): overview, highlights,
// screenshot gallery and specs. The short card info (name, tagline, status,
// download link) lives in `products` in ./site.js.
//
// Screenshots live in /public/screenshots/<slug>/. Add a picture by dropping
// the file there and adding an entry to that product's `gallery` list.
// Every fact here was taken from the app's own README / manual: keep them in
// sync when an app changes.

const shot = (slug, name, width, height, caption) => ({
  src: `/screenshots/${slug}/${name}.webp`,
  width,
  height,
  caption,
});

export const productDetails = {
  "neural-stage": {
    headline: "Four amps. One blend. Your whole rig on stage.",
    overview: [
      {
        lead: "Love NAM, but can't play without your favourite plugins?",
        text: "Neural Stage puts them in one place. It's a NAM player, a four-model blender and a plugin host in one app: put your own VST3, CLAP, LV2 or AU plugins before and after the amp, and play the whole rig from a single window, on stage or at home.",
      },
      "Neural Stage is a live guitar rig built around neural amp captures. Load up to four NAM models into the amp's blend screen and drag one point to morph between them, with constant loudness and no phasing.",
      "Put your own plugins before and after the amp, add the built-in dual-IR cab, and play the night from a gig view with big footswitch tiles and gapless scene switching. It runs standalone or inside your DAW.",
    ],
    highlights: [
      {
        title: "4-model neural blend",
        description:
          "Four captures at once on an XY blend screen. Constant-loudness, latency-aligned blending, with tone controls on a chrome amp faceplate.",
      },
      {
        title: "Your plugins around the amp",
        description:
          "Host VST3, CLAP, LV2 and AU plugins before and after the amp. Split any section into two parallel lanes, latency-aligned with an A/B mix.",
      },
      {
        title: "Built-in cab",
        description:
          "Two IR slots with level and pan, plus mix and low/high cut. IRs at any sample rate are resampled and level-matched.",
      },
      {
        title: "Made for the gig",
        description:
          "Presets, stomp and scene modes on big footswitch tiles. Scenes that share models switch gaplessly; the rest duck, load and fade back in.",
      },
      {
        title: "Safe, consistent output",
        description:
          "Raw, Normalized or Calibrated output modes, a look-ahead limiter that never clips, and LUFS and true-peak metering.",
      },
      {
        title: "Practice tools included",
        description:
          "Tuner, 60-second looper with overdub and count-in, a backing-track player, noise gate, pitch shift and doubler.",
      },
      {
        title: "MIDI everywhere",
        description:
          "MIDI learn on every knob, a footswitch wizard, program changes for scenes, and MIDI clock out.",
      },
      {
        title: "Runs on small screens",
        description:
          "Scales down to 800×480 touchscreens, so it can run a dedicated Raspberry Pi 5 rig.",
      },
    ],
    gallery: [
      shot("neural-stage", "main", 1280, 1000, "Main view while playing: the neural blend screen, with plugins before and after the amp"),
      shot("neural-stage", "amp", 1400, 900, "Amp page: pre-amp shaping and output modes"),
      shot("neural-stage", "cab", 1400, 900, "Built-in dual-IR cabinet"),
      shot("neural-stage", "input", 1400, 900, "Input page with the noise gate"),
      shot("neural-stage", "looper", 1400, 900, "Looper station"),
      shot("neural-stage", "compact", 1024, 600, "Compact layout for small touchscreens"),
      shot("neural-stage", "model-browser", 862, 628, "Model browser with your library and TONE3000"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download the Installer, unzip it and run `NeuralStage-0.3.0-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Follow the installer, then rescan plug-ins in your DAW to use the VST3 or CLAP version.",
          ],
          tip: "No installer? The Manual install zip has `NeuralStage.exe`, `NeuralStage.vst3` (copy to `C:\\Program Files\\Common Files\\VST3`) and `NeuralStage.clap` (copy to `C:\\Program Files\\Common Files\\CLAP`).",
        },
        {
          name: "macOS 11+",
          steps: [
            "Download the Standalone or VST3 zip and double-click it to unzip.",
            "Drag `NeuralStage.app` to Applications, or copy `NeuralStage.vst3` to `/Library/Audio/Plug-Ins/VST3`.",
            "First launch: right-click the app, choose Open, then Open again. After that it opens normally.",
          ],
          tip: "If macOS says the app is damaged or still won't open, run `xattr -cr /Applications/NeuralStage.app` in Terminal (or the same on the .vst3).",
        },
        {
          name: "Linux (x86_64 / ARM64)",
          steps: [
            "Download the AppImage zip for your machine and unzip it.",
            "Make it runnable: `chmod +x NeuralStage-*.AppImage`.",
            "Double-click it or run `./NeuralStage-*.AppImage`.",
          ],
          tip: "For your DAW, copy `NeuralStage.vst3` from the VST3 zip to `~/.vst3`. Raspberry Pi 5: use the ARM64 files.",
        },
      ],
      after: "The full guide is in the user manual (PDF), also in the download window.",
    },
    specs: [
      ["Type", "Live rig host and amp modeler"],
      ["Formats", "Standalone · VST3 · CLAP"],
      ["Platforms", "Windows 10/11 x64 · macOS 11+ (Universal) · Linux x86_64 · Linux ARM64 (Raspberry Pi 5)"],
      ["Amp models", "NAM (A1 and A2) · Omni models · AIDA-X · GuitarML"],
      ["Hosts plugins", "VST3 · CLAP · LV2 · AU (macOS)"],
      ["Audio", "ASIO, WASAPI, DirectSound · CoreAudio · ALSA, JACK, PipeWire"],
      ["Rig files", ".nsrig packages with models and IRs included"],
    ],
  },

  "atinamatic-tone": {
    headline: "A full guitar rig on a 32-slot grid.",
    overview: [
      {
        lead: "All about the sound.",
        text: "AtiNAMatiC Tone is a complete NAM-based amp sim with a deliberately simple interface: the work went into how it sounds and plays, not into eye candy.",
      },
      "It started as the software for my own hardware rig, a Raspberry Pi 5 with a Blokas Pisound audio board. Along the way I built a desktop version too, and that's what you can download here, free.",
      "Inside is a full amp and effects processor: load any NAM capture, stack two models, and build your rig on a 32-slot grid with serial and parallel routing.",
      "Over 40 DSP blocks cover amps, cabs, drives, compressors, modulation, delays, reverbs, EQs, filters, pitch and wah, with a looper, tuner and tap tempo built in.",
    ],
    highlights: [
      {
        title: "Neural Amp Modeler inside",
        description: "Load any .nam capture, with dual-model A1/A2 stacking and a built-in NAM browser to audition captures.",
      },
      {
        title: "Your own plugins as blocks",
        description: "Put any of your installed VST3 plugins (AU on macOS, LV2 on Linux) in any grid slot and swap between it and the built-in models. Plugin blocks are saved in presets and scenes, and the plugin scan never freezes on plugins waiting for activation. On Windows, macOS and Linux x86_64.",
      },
      {
        title: "Synths played by your guitar",
        description: "Synth blocks and your own synth plugins follow your guitar, no MIDI pickup needed: single notes with bends, or whole chords for pads. They listen to your dry guitar, so amp hiss never plays them, and Hold keeps a chord sounding for long synth sweeps.",
      },
      {
        title: "Flexible routing on a 32-slot grid",
        description: "Four rows of eight effect slots, each row with its own input and output. Route them in series or parallel, from a simple pedalboard to a stereo wet/dry rig.",
      },
      {
        title: "40+ DSP blocks",
        description: "Amps, cabs, overdrives, compressors, modulation, reverb, delay, EQ, filters, pitch, wah and more.",
      },
      {
        title: "Capture gear, or your whole rig",
        description: "The built-in capture wizard turns real amps and pedals into NAM models, trained on your computer or on TONE3000. Rig capture turns the rig you built in the app, plugin blocks included, into a NAM capture too.",
      },
      {
        title: "Scenes and footswitches",
        description: "Eight scenes per preset switch blocks on and off and recall their settings. Footswitches A–H work like a Quad Cortex: PRESET, SCENE, STOMP and HYBRID modes, with a big gig view for the stage.",
      },
      {
        title: "Authentic tape delay",
        description: "A multi-part wow and flutter model with drifting, non-repeating modulation, like a real tape machine.",
      },
      {
        title: "Stereo cab IRs and pro EQ",
        description: "Stereo WAV IRs map left and right to two mic positions. Shape the result with an 8-band parametric EQ and a global EQ.",
      },
      {
        title: "Ready to play",
        description: "64 factory presets across 8 banks, MIDI learn on any knob, a looper, tuner and tap tempo.",
      },
    ],
    gallery: [
      shot("atinamatic-tone", "main", 1402, 816, "Split signal path: SoulCrusher (a plugin block) as the drive before the amp, with the Vintage Drive amp open, live input and latency"),
      shot("atinamatic-tone", "plugin-block", 1402, 816, "Your own plugin as a block: SoulCrusher in an OVERDRIVE slot, with its picture, ON/OFF, OPEN PLUGIN WINDOW and CHANGE PLUGIN"),
      shot("atinamatic-tone", "plugins-screen", 1402, 816, "Plugins screen: scan, search and sort your plugins, then use them as blocks"),
      shot("atinamatic-tone", "rig-capture", 1402, 816, "Rig capture: turn the whole rig you built, plugin blocks included, into a NAM model"),
      shot("atinamatic-tone", "ethereal-clean-amp", 1402, 816, "Ethereal Clean amp with its tone controls"),
      shot("atinamatic-tone", "screamer-distortion", 1402, 816, "Screamer Distortion pedal"),
      shot("atinamatic-tone", "room-reverb", 1402, 816, "Room Reverb with size, decay, pre-delay and EQ"),
      shot("atinamatic-tone", "nam-loader", 1402, 816, "NAM block with a built-in capture loaded, calibration and gate, plus NAM CAPTURE and the Omni trainer (Windows standalone app)"),
      shot("atinamatic-tone", "advanced-looper", 1402, 816, "Advanced looper: four tracks, overdub, speed and stem split"),
      shot("atinamatic-tone", "advanced-tuner", 1402, 816, "Advanced tuner with strobe, stream and harmonic modes"),
      shot("atinamatic-tone", "gig-view", 1402, 816, "Gig view in HYBRID mode: footswitches A-D toggle blocks, E-H recall scenes"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download the Installer and run `AtiNAMatiC-Tone-v1.3.0-Windows-x64-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick the plug-in formats you want (VST3, CLAP, LV2) and finish. The app is always installed.",
            "Rescan plug-ins in your DAW.",
          ],
          tip: "The installer includes the AI stem splitter for the looper, the built-in captures and IRs, and the Microsoft Visual C++ runtime if it's missing.",
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`).",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "The built-in captures and IRs install to `/Library/Application Support/AtiNAMatiC Tone`, where the app and plug-ins find them.",
        },
        {
          name: "Linux (x86_64 / ARM64)",
          steps: [
            "Download the archive for your machine and extract it.",
            "In that folder, run `./install.sh`. It installs the app and asks which plug-in formats you want.",
            "Start it with `atinamatic-tone` or from your applications menu, and rescan plug-ins in your DAW.",
          ],
          tip: "`./install.sh --all` installs everything, `--system` installs for all users, `--uninstall` removes it. Raspberry Pi 5: use the ARM64 archive.",
        },
      ],
      after: "The full user manual (PDF) is in the download window and is installed with the app.",
    },
    changelog: [
      {
        version: "v1.3.0",
        date: "December 2026",
        items: [
          "TRAIN LOCALLY now uses the AtiNAMatiC trainer (Windows): our own trainer, written from scratch. It trains on your processor, no GPU needed, as fast as the official NAM trainer on a GPU, and in our test it came out more accurate (full model ESR 0.0095 vs 0.0135, lite 0.0406 vs 0.0469).",
          "Your captures are still standard .nam (A2) files with loudness metadata, so they play in any NAM player.",
          "On a PC without AVX2, Tone uses the official NAM trainer as before; on NVIDIA GPUs that trainer is now faster too.",
          "The ASIO licence notice now uses Steinberg's exact wording.",
        ],
      },
      {
        version: "v1.2.18",
        date: "November 2026",
        items: [
          "Factory presets re-tuned by ear and by measurement: less harsh high end on the high-gain presets, fuller cleans, matched loudness across all 64 presets and less hiss.",
          "One layout for every factory preset: gate, boost, pitch and drives before the amp, AMP in slot 4, CAB in slot 5, EQ and modulation after it, DELAY in slot 7 and REVERB last. Easy to find your way round, and a good starting point for your own presets.",
          "Installed factory presets update automatically when a new version ships re-tuned presets. Your own presets are never touched.",
          "Noise gates follow your rig's noise floor: hiss is cut fully between notes and chords ring out to the end.",
          "Modulation and pitch effects keep their level at every Mix setting (they used to lose up to 5 dB), and Dive Bomb and Whammy at full Mix are as loud as your dry guitar.",
          "Hall, Cloud, Plate and Magneto reverbs start with a usable amount of reverb; Convolution starts subtle.",
          "Wahs rebuilt on the measured response of the classic Cry Baby, for a natural vocal sweep before or after the amp.",
          "Click SR or BUF in the info bar (standalone) to change the sample rate or buffer size.",
          "Lower CPU load in DAWs at small buffer sizes: no more dropouts at 64 samples from cabs, synths or two-amp presets.",
          "Fixed in Cubase: a freeze with some third-party plugins in a plugin block, a freeze when removing the plugin or closing the project, crackle with ASIO-Guard, and mono tracks getting only the left channel.",
          "Fixed: the Convolution reverb played dry when no impulse response had been picked; gate, volume and boost blocks could stay off after switching them back on.",
        ],
      },
      {
        version: "v1.2.16",
        date: "November 2026",
        items: [
          "Synth plugins played by your guitar: a synth or sampler plugin in a block turns what you play into MIDI, no MIDI pickup needed. Right-click the block for Single notes (with bends and slides) or Chords (for pads), Bend range, Sensitivity and Sustain: follow the strings, or Hold until your next pick or a mute, for long synth sweeps.",
          "Synth blocks listen to your dry guitar, wherever they sit: behind a high-gain amp, its hiss and hum no longer make them play by themselves. Where you put a synth still shapes its sound: in front of the amp it's played through the amp, after the amp it sits clean on top of your tone.",
          "Synths ignore hiss, hum and muted string scratches, a held chord holds still, and damping the strings stops the notes. Notes now last as long as the strings ring.",
          "The SYNTH block's synths respond to soft picking (about 20 dB more sensitive).",
          "BANK UP / DOWN browse the banks without changing your sound, like a Quad Cortex; A-H then load from the bank on show.",
          "Right-click an input box for the input gate and Input settings, or an output box for Capture this rig as NAM. The input meter is blue while the input gate is on.",
          "Plugin blocks show their plugin's card under the grid: tap it for the plugin's window, right-click it for the block's menu.",
          "TONE3000: no key of your own needed, just sign in.",
          "Fixed: changing the buffer size or sample rate with some synth plugins loaded (KORG Multi/Poly, OB-Xd and others) crashed the app.",
          "Fixed: a plugin amp or cab in place of the built-in one left the built-in amp / cab running underneath it.",
        ],
      },
      {
        version: "v1.2.13",
        date: "November 2026",
        note: "The macOS installer is v1.2.13 too, the first Mac update since v1.2.7: it includes everything from v1.2.12 below.",
        items: [
          "Lower latency: the master safety limiter now looks ahead 1 ms instead of 5 ms, so everything you play comes out 4 ms sooner.",
          "Pitch blocks (Micro Shift, Crystal Harmony, Whammy and the others) no longer report their shifter's delay as plugin latency. Your dry guitar always went through undelayed, but in a DAW the reported delay (up to 70 ms) held back live monitoring and put the dry track early on playback.",
          "Plugin blocks: a plugin's own latency (linear-phase EQs, oversampling plugins) is now counted and reported to your DAW, and parallel rows stay in time with it.",
          "Windows standalone: if the app isn't using ASIO and finds your interface's ASIO driver, it asks once whether to switch to it.",
          "New RTL readout next to LAT: the real round trip from input to speakers, including your interface. LAT stays the familiar one-buffer figure. Hover over either for an explanation.",
          "GLT counts dropouts with every interface (the driver's, plus buffers the app couldn't finish in time). Click it to reset.",
          "Fixed: after a restart the header showed \"no preset\" although the last preset was on the grid.",
        ],
      },
      {
        version: "v1.2.12",
        date: "November 2026",
        note: "The first update since v1.2.7, with everything from v1.2.8 to v1.2.12.",
        items: [
          "Your own plugins as blocks: put any installed VST3 (AU on macOS, LV2 on Linux) in any grid slot. Plugin blocks show the plugin's own picture, have an ON / OFF switch, OPEN PLUGIN WINDOW and CHANGE PLUGIN, and are saved in presets and scenes. (Windows, macOS and Linux x86_64.)",
          "Plugins screen (⋮ → Plugins): scan, search, sort and tidy your plugin list. Scanning runs in the background and never freezes on plugins that need activation, hang or crash.",
          "Rig capture: the NAM capture wizard can capture the whole rig you built in the app, plugin blocks included. New NAM CAPTURE button in the NAM block.",
          "Footswitches A-H work like a Quad Cortex: PRESET loads presets 1-8 of the current bank, SCENE recalls scenes, STOMP toggles blocks, HYBRID gives A-D stomps and E-H scenes. The mode button cycles STOMP → SCENE → PRESET → HYBRID.",
          "The selected block glows in its own colour, so two blocks of the same type are easy to tell apart.",
          "Train an Omni model from the profile menu.",
          "Plugin windows open in the middle of the app; menus use the app's own style.",
        ],
      },
      {
        version: "v1.2.7",
        date: "November 2026",
        items: [
          "Train your own captures with the Omni Trainer (Quick Start) in the Windows standalone app, on your NVIDIA graphics card when you have one.",
          "Models you train no longer record your folder path, so they're safe to share.",
          "New plug-in formats: CLAP and LV2 alongside VST3 (and AU on macOS).",
          "Installed plug-ins find the built-in NAM captures, IRs and reverb IRs on every format and system.",
          "New installers for macOS and Linux; the Windows installer offers each plug-in format separately.",
        ],
      },
    ],
    specs: [
      ["Type", "Amp simulator and multi-effects"],
      ["Formats", "Standalone · VST3 · CLAP · LV2 · AU (macOS)"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64 · Linux ARM64"],
      ["Stem splitter", "AI stem splitting in the looper (Windows)"],
      ["Amp models", "NAM .nam captures, with dual A1/A2 stacking"],
      ["Effects", "40+ DSP blocks on a 32-slot grid (4 rows × 8 slots)"],
      ["Cabinets", "Mono and stereo WAV impulse responses"],
      ["Presets", "64 factory presets in 8 banks"],
    ],
  },

  "atinamatic-omni": {
    headline: "Turn the knobs. Not the presets.",
    overview: [
      "Most amp captures are a handful of snapshots at fixed settings. AtiNAMatiC Omni trains one neural network with every knob of your amp as an input (gain, bass, middle, treble, presence and more), so turning any of them sweeps the tone smoothly, including the settings between the ones you captured.",
      "Version 2.0 adds our own trainer: WaveNet models with FiLM knob conditioning, where every knob reshapes the sound inside every layer of the model, the way a real circuit does. In our 5-knob test the error across all settings, including knob combinations it never heard, was 0.0011 ESR: about half the error of 1.0's models. It runs on your processor; no GPU or Python setup needed.",
      "It builds on Steven Atkinson's open-source Neural Amp Modeler, extending the idea so a knob becomes part of the model. Capture your amp, train the model, organize your rig and play it, all in one app.",
    ],
    highlights: [
      {
        title: "Every knob, one model",
        description: "One network conditioned on all the knobs you capture, so the sound follows them between captured settings instead of jumping.",
      },
      {
        title: "Our own trainer",
        description: "WaveNet + FiLM models trained on your CPU (Windows/Linux with AVX2, Apple Silicon Macs). It keeps the best model so far, so you can stop any time.",
      },
      {
        title: "Guided Session",
        description: "Plans a few hundred short takes at well-spread knob combinations and walks you through them, or runs hands-free over MIDI.",
      },
      {
        title: "Help on hover",
        description: "Every button and setting explains itself. Experienced users can switch the tips off in the gear menu.",
      },
      {
        title: "Quick Start",
        description: "Name an amp, add a few .nam files of it at different settings, click Train This Amp, then load it in the Player.",
      },
      {
        title: "Capture and train",
        description: "Reamp your own gear at several settings of one control, then train and export from the Capture and Trainer tabs.",
      },
      {
        title: "Plays everything",
        description: "Besides its own Omni models, the Player loads regular NAM (including A2), AIDA-X and GuitarML models.",
      },
      {
        title: "Organizer and TONE3000",
        description: "Keep your rigs tidy in the Organizer and find captures online through the built-in TONE3000 tab.",
      },
      {
        title: "Plugin for your DAW",
        description: "A JUCE plugin loads exported models and exposes their parameters as knobs you can automate.",
      },
    ],
    gallery: [
      shot("atinamatic-omni", "main", 802, 1032, "The AtiNAMatiC amp head and 4×12 cab, with Quick Start, Capture, Trainer, Organizer and TONE3000 one click away"),
      shot("atinamatic-omni", "trainer", 800, 1000, "The Trainer: choose the AtiNAMatiC trainer for every-knob WaveNet + FiLM models"),
    ],
    specs: [
      ["Type", "Amp-capture trainer and player (the knobs are part of the model)"],
      ["Training", "AtiNAMatiC trainer: Windows/Linux x64 with AVX2, Apple Silicon Macs · Python trainer: GPU or CPU · Google Colab"],
      ["App", "Standalone app with Player, Quick Start, Capture, Trainer, Organizer and TONE3000"],
      ["Plugin", "VST3 · LV2 · AU (macOS) · Standalone"],
      ["Platform", "Windows 10/11 x64 · macOS 11+ (Apple Silicon and Intel) · Linux x64"],
      ["Plays", "Omni models (.pnam.json) · NAM (A1/A2) · AIDA-X · GuitarML"],
    ],
  },

  "atinamatic-random": {
    headline: "One click. A whole new rig.",
    overview: [
      "AtiNAMatiC Random builds a complete guitar rig in one go: an amp capture, a cab IR, the amp's tone, the gate and a pedalboard of effects. Pick a genre, set how wild it may get, and press RANDOMIZE (or the space bar, or a MIDI footswitch) until something grabs you.",
      "It plays your own captures and IRs, or, with ONLINE on, pulls random ones straight from TONE3000 with your free account. Amps are chosen by their measured gain, not their file names, so Metal gets high-gain captures and Clean gets clean ones.",
    ],
    highlights: [
      {
        title: "Genre, Dice and Chaos",
        description: "Seven genres (Metal, Djent, Prog, Rock, Clean, Ambient, Experimental), three dice and a Chaos knob decide how far each roll strays from the genre's sweet spot.",
      },
      {
        title: "Lock what you like",
        description: "Lock the gain, EQ, cab, gate or FX and keep rolling the rest. Double-click a pedal to re-roll only that one.",
      },
      {
        title: "Your library or TONE3000",
        description: "Amp, full-rig, cab IR and space IR folders, or Online Random from TONE3000: no searching, just a random capture that fits.",
      },
      {
        title: "Plays every capture",
        description: "NAM (including A2), GuitarML and AIDA-X, with the knobs of conditioned GuitarML / AIDA-X captures. Two amps can be blended with A / B Mix.",
      },
      {
        title: "Same volume, no clicks",
        description: "Auto Level keeps every new rig at the same loudness, and new rigs swap in under a short fade while you play.",
      },
      {
        title: "Undo and favourites",
        description: "32 steps of undo and redo, and favourites that save the whole sound for later.",
      },
      {
        title: "Open source",
        description: "GPLv3: the full source is on GitHub, with the same cloud builds that make the installers.",
      },
    ],
    gallery: [
      shot("atinamatic-random", "main", 1230, 1050, "A rolled Rock rig: Chaos and RANDOMIZE, the amp panel, a GuitarML capture's own knob and the FX strip"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `AtiNAMatiC-Random-1.0.0-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Choose the standalone app, VST3 and/or CLAP and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download `AtiNAMatiC-Random-1.0.0-macOS-Installer.pkg` and open it.",
            "If macOS blocks it, open System Settings > Privacy & Security and click Open Anyway.",
            "Rescan plug-ins in your DAW. Logic uses the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Download the Linux archive, extract it and run `./install.sh`.",
            "Rescan plug-ins in your DAW.",
          ],
        },
      ],
      after: "Choose an Amp Folder and an IR Folder (or turn ONLINE on and sign in to TONE3000), pick a genre and press RANDOMIZE. In the standalone app, choose your audio interface under SETTINGS. The full user manual (PDF) is in the download window, and the Windows installer adds it to the Start menu.",
    },
    specs: [
      ["Type", "Amp + FX rig randomizer"],
      ["Plays", "NAM (A1/A2) · GuitarML · AIDA-X · WAV IRs"],
      ["Formats", "VST3 · AU (macOS) · CLAP · Standalone (ASIO on Windows)"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
      ["Licence", "GNU GPL v3 (open source)"],
    ],
  },
  "nmm-console": {
    headline: "Neural saturation and compression for your mix bus.",
    overview: [
      "NMM Console is a mix and mastering strip built around neural captures of real outboard gear. Saturation and compression come from NAM models, followed by a 5-band EQ, stereo width and a 4× oversampled true-peak limiter.",
      "It comes without models: load your own .nam captures, or sign in to TONE3000 from the header and load outboard captures from there without leaving the plugin.",
    ],
    highlights: [
      {
        title: "Neural signal chain",
        description: "Input → NAM saturation → NAM compressor → 5-band EQ → stereo width → output → true-peak limiter.",
      },
      {
        title: "Two NAM slots",
        description: "Any .nam capture (A1 or A2), with Drive, Level and Mix, click-free bypass and phase-aligned dry/wet.",
      },
      {
        title: "True-peak limiter",
        description: "A 4× oversampled look-ahead brickwall with ceiling and release, and constant latency reported to your DAW.",
      },
      {
        title: "Loudness metering",
        description: "Input/output peak with clip lights, limiter gain reduction, and EBU R128 momentary, short-term and integrated LUFS.",
      },
      {
        title: "5-band EQ",
        description: "Low cut, low shelf, mid peak, high shelf and high cut, with a global bypass.",
      },
      {
        title: "TONE3000 browser",
        description: "Browse trending and latest outboard captures and load one into either slot. You sign in in your browser, so your password never touches the plugin.",
      },
    ],
    gallery: [
      shot("nmm-console", "main", 1160, 480, "Saturation, compressor, 5-band EQ and master limiter, with live loudness metering"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `NMM-Console-1.0.1-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs, macOS 10.15 or newer.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Download the Linux archive and extract it.",
            "In that folder, run `./install.sh`. It asks whether to install the app, VST3 and CLAP.",
            "Start it with `nmm-console` or from your applications menu, and rescan plug-ins in your DAW.",
          ],
          tip: "`./install.sh --all` installs everything, `--system` installs for all users, `--uninstall` removes it. Needs Ubuntu 22.04 / Debian 12 or newer.",
        },
      ],
      after: "NMM Console comes without models. Load your own .nam files, or click TONE3000 in its header to sign in and load outboard captures.",
    },
    specs: [
      ["Type", "Mix and mastering processor"],
      ["Formats", "VST3 · AU (macOS) · CLAP · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS 10.15+ (Universal) · Linux x86_64"],
      ["Models", "Your own .nam files or TONE3000 captures (A1 and A2)"],
      ["Metering", "Peak, gain reduction, EBU R128 loudness (LUFS)"],
      ["Presets", "User presets and A/B compare"],
    ],
  },

  "model-memory": {
    headline: "Hardware captures that remember what happened before.",
    overview: [
      "A normal capture of an amp or a compressor only knows the last few milliseconds of audio. Real gear also depends on history: a compressor that has been working hard releases more slowly, a tube stage shifts its bias after big hits, a power supply sags and recovers, and a circuit drifts as it warms up.",
      "Model Memory is a model, a capture signal and a plugin built around that history. Each model has memory cells with their own learned attack and release times, from milliseconds to tens of seconds, and you can see them and play with them. Start with the demo models, or capture and train your own gear on your own computer.",
    ],
    highlights: [
      {
        title: "Memory you can see",
        description: "The memory scope shows every cell live, fast to slow, labelled with its learned attack and release, plus the memory load over time.",
      },
      {
        title: "Play with time",
        description: "Depth, Time, Recovery and Thermal reshape the memory: from a plain static capture (Depth 0) to exaggerated sag and slow recovery.",
      },
      {
        title: "Freeze, reset, preheat",
        description: "Hold the current state, jump back to a cold start after long silence, or to the state after sustained heavy drive.",
      },
      {
        title: "Train your own gear",
        description: "The TRAIN page makes the capture signal, checks your recording and trains a model on your computer. Setup is one button (needs Python 3.10+).",
      },
      {
        title: "Any session rate",
        description: "Models play exactly right at 44.1, 48, 88.2 or 96 kHz; at rates other than 48 kHz the small extra latency is reported to your DAW.",
      },
      {
        title: "Every format",
        description: "VST3, CLAP, LV2 and a standalone app with ASIO on Windows; AU too on macOS.",
      },
    ],
    gallery: [
      shot("model-memory", "main", 1800, 1200, "A demo model playing: eight memory cells, fast to slow, and the memory load over time"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `ModelMemory-0.2.1-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP, LV2, demo models and trainer) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Debian / Ubuntu: download the `.deb` and install it (double-click, or `sudo apt install ./model-memory_0.2.1_amd64.deb`).",
            "Other distributions: download the Linux zip, unzip it and run `./install.sh` (no root needed).",
            "Start it from your applications menu, and rescan plug-ins in your DAW.",
          ],
          tip: "`./install.sh --uninstall` removes the zip install; your models in ~/Documents/Model Memory are kept.",
        },
      ],
      after: "Press LOAD and open one of the demo models (HistoryBox) to hear it straight away. To capture your own gear, open the TRAIN page and press SET UP TRAINER.",
    },
    specs: [
      ["Type", "Stateful hardware model player and trainer"],
      ["Formats", "VST3 · AU (macOS) · CLAP · LV2 · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
      ["Models", "Model Memory .mmm files: the demo models, or your own gear trained on your computer"],
      ["Memory", "Up to 32 cells per model, learned attack and release from milliseconds to tens of seconds"],
      ["Trainer", "Python 3.10+, one-button setup, runs on your CPU"],
    ],
  },

  "time-architect": {
    headline: "Edit how a sound evolves, not how it looks as a waveform.",
    overview: [
      "Time Architect splits a sound into four layers: attack, body, harmonics and noise. Then you edit how each layer develops within every note: leave the pick attack alone, make the upper harmonics die faster, stretch the low-mid body, and move the noise later. The note transitions stay where they were.",
      "Each layer has its own lane, and you draw its gain curve over note time right there. The timeline restarts at every note, from detected onsets, MIDI, or a tempo grid that follows your DAW.",
    ],
    highlights: [
      {
        title: "Draw over note time",
        description: "Each layer's curve runs from the start of every note. Drag to draw, shift-drag for a line, right-click for shapes like fade out, swell or late entry.",
      },
      {
        title: "Decay and shift per layer",
        description: "Make a layer ring twice as long or die twice as fast, per frequency, or move it later (or earlier, with look-ahead) in every note.",
      },
      {
        title: "Four layers, your split",
        description: "Set how much of an onset is attack, what counts as tonal or noise, and where body ends and harmonics begin.",
      },
      {
        title: "Listen to any part",
        description: "Solo a layer, or hear only what your edits change (Delta). One Amount knob scales every edit from 0 to 150 %.",
      },
      {
        title: "Safe by default",
        description: "A safety ceiling keeps the edits from adding more than they should; undo/redo, A/B and presets included.",
      },
      {
        title: "Every format",
        description: "VST3, CLAP, LV2 and a standalone app with ASIO on Windows; AU too on macOS.",
      },
    ],
    gallery: [
      shot("time-architect", "main", 1040, 808, "Time Architect on a guitar: four layer lanes (attack, body, harmonics, noise) with their drawn curves, and the layer knobs below"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `TimeArchitect-0.2.1-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP, LV2) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Debian / Ubuntu: download the `.deb` and install it (double-click, or `sudo apt install ./time-architect_0.2.1_amd64.deb`).",
            "Other distributions: download the Linux zip, unzip it and run `./install.sh` (no root needed).",
            "Start it from your applications menu, and rescan plug-ins in your DAW.",
          ],
        },
      ],
      after: "Open a factory preset (Guitar: Tame the fizz is a good start), play your track, then draw on a layer's lane.",
    },
    specs: [
      ["Type", "Temporal component editor (attack / body / harmonics / noise)"],
      ["Triggers", "Detected onsets, MIDI note-ons, both, or a tempo grid"],
      ["Formats", "VST3 · AU (macOS) · CLAP · LV2 · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
    ],
  },

  "interaction-engine": {
    headline: "Two tracks, one physical system.",
    overview: [
      "Insert it on a bass and feed it the kick. The kick doesn't duck the bass: the two sounds are coupled the way two physical objects would be. The kick's impact rings the bass's own harmonics and bends them like a struck drum head, and both run through one shared nonlinear medium, or a captured one learned from real gear.",
      "The bass can push back on the kick (Reciprocity), and you can listen to either side, both, or only the interaction itself. Play either track alone and it passes through untouched, bit for bit: every effect is a pure interaction between the two.",
    ],
    highlights: [
      {
        title: "Not a sidechain",
        description: "The partner adds energy to the main track's own resonances, only where the two spectra touch, instead of a gain envelope.",
      },
      {
        title: "Untouched when alone",
        description: "Partner silent: the main track is unchanged. Coupling at 0: unchanged. Everything you hear comes from the two together.",
      },
      {
        title: "Captured media",
        description: "Run the interaction through a medium captured from real gear (a ShareBox capture is included).",
      },
      {
        title: "Both directions",
        description: "Reciprocity lets the main track push back; or link two instances so each hears the other.",
      },
      {
        title: "Listen to the interaction",
        description: "Main, partner, both, or Delta: only what the coupling adds.",
      },
      {
        title: "Every format",
        description: "VST3, CLAP, LV2 and a standalone app with ASIO on Windows; AU too on macOS.",
      },
    ],
    gallery: [
      shot("interaction-engine", "main", 980, 760, "Interaction Engine with a kick driving a bass: the two bodies' hits on the scope, and the coupling, sensitivity, decay and resonance knobs"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `InteractionEngine-0.3.1-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP, LV2) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Debian / Ubuntu: download the `.deb` and install it (double-click, or `sudo apt install ./interaction-engine_0.3.1_amd64.deb`).",
            "Other distributions: download the Linux zip, unzip it and run `./install.sh` (no root needed).",
            "Start it from your applications menu, and rescan plug-ins in your DAW.",
          ],
        },
      ],
      after: "Put it on the bass, route the kick to its sidechain input (SIDE), and start from the Kick > Bass: Bloom preset.",
    },
    specs: [
      ["Type", "Coupled two-source processor"],
      ["Partner", "Sidechain input, MIDI, or a linked instance"],
      ["Formats", "VST3 · AU (macOS) · CLAP · LV2 · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
    ],
  },

  "arrangement-reactive-processor": {
    headline: "Effects that understand musical relationships.",
    overview: [
      "Put it on a rhythm-guitar bus and let it hear the kick, bass, vocal and lead. When the vocal enters, the guitar stops moving and spreads out. When the kick gets busy, the guitar's low end tightens. In a breakdown its sustain and harmonics bloom, and during a solo it steps back without getting quieter.",
      "You write these relationships as rules, and the plugin runs them in real time, the same way every time. It's a programmable musical-interaction system, not an automatic mixing assistant or a sidechain ducker.",
    ],
    highlights: [
      {
        title: "Rules you can read",
        description: "WHEN vocal presence ... GATE ... WIDTH +30 %, UNLESS lead plays. Eight rules, each with its own range, attack and release.",
      },
      {
        title: "Hears the whole arrangement",
        description: "Up to four sidechain tracks (or eight linked instances), this track itself, and the mix as a whole: fullness, energy, density, brightness.",
      },
      {
        title: "Musical timing",
        description: "Rules can follow a feature smoothly, gate on it, or wait for the next beat or bar line.",
      },
      {
        title: "Eight behaviours",
        description: "Width, motion, low end, tone, sustain, harmonics, depth and level, with Level Lock to keep the loudness the same.",
      },
      {
        title: "See it happen",
        description: "A timeline shows each track's features and every behaviour moving, so you know why the sound changed.",
      },
      {
        title: "Every format",
        description: "VST3, CLAP, LV2 and a standalone app with ASIO on Windows; AU too on macOS.",
      },
    ],
    gallery: [
      shot("arrangement-reactive-processor", "main", 1062, 837, "Arrangement-Reactive Processor on a rhythm guitar: the tracks it hears, the timeline of features, and eight rules that steer width, motion, low end and more"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `ArrangementReactive-0.1.0-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP, LV2) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Debian / Ubuntu: download the `.deb` and install it (double-click, or `sudo apt install ./arrangement-reactive_0.1.0_amd64.deb`).",
            "Other distributions: download the Linux zip, unzip it and run `./install.sh` (no root needed).",
            "Start it from your applications menu, and rescan plug-ins in your DAW.",
          ],
        },
      ],
      after: "Start from the Rhythm guitar: full song preset, route the kick, bass, vocal and lead to sidechains 1-4, and play the song.",
    },
    specs: [
      ["Type", "Rule-based arrangement-reactive effect"],
      ["Inputs", "Sidechains 1-4 or LINK 1-8, this track, and the mix"],
      ["Formats", "VST3 · AU (macOS) · CLAP · LV2 · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
    ],
  },

  "sonic-dna-transplant": {
    headline: "Transfer how a sound behaves, not just how it sounds.",
    overview: [
      "Load a target (the sound you keep) and a donor (the behaviour you want). Each part of the donor's behaviour has its own control, and you transplant only the parts you choose. The target keeps its timing and its pitch.",
      "It isn't convolution, EQ or blending. Each target hit is reshaped toward the donor hit with the closest intensity, so with a multi-velocity donor even how the decay changes with intensity carries over.",
    ],
    highlights: [
      {
        title: "Behaviour genes",
        description: "Attack, body, decay and harmonic evolution, each with its own amount, plus the donor's noise, resonance and instability.",
      },
      {
        title: "Longer tails when needed",
        description: "Where the target's tail runs out, a longer one is synthesised to match the donor's decay.",
      },
      {
        title: "Two donors",
        description: "Blend the behaviour of a second donor, and keep versions to compare and drag into your DAW.",
      },
      {
        title: "See the transfer",
        description: "The DNA view compares target, donor and transplant: energy over time, tonal share and a hit-by-hit table.",
      },
      {
        title: "Live mode",
        description: "In the plugin, the transplant can follow the knobs as you listen.",
      },
      {
        title: "Every format",
        description: "VST3, CLAP, LV2 and a standalone app with ASIO on Windows; AU too on macOS.",
      },
    ],
    gallery: [
      shot("sonic-dna-transplant", "main", 1240, 800, "Sonic DNA Transplant with a target groove and a donor: the behaviour view comparing their energy over time, and the gene knobs"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `SonicDnaTransplant-0.1.1-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP, LV2) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Debian / Ubuntu: download the `.deb` and install it (double-click, or `sudo apt install ./sonic-dna-transplant_0.1.1_amd64.deb`).",
            "Other distributions: download the Linux zip, unzip it and run `./install.sh` (no root needed).",
            "Start it from your applications menu, and rescan plug-ins in your DAW.",
          ],
        },
      ],
      after: "Load a target and a donor (drums work best to start with), press TRANSPLANT, then turn the gene knobs.",
    },
    specs: [
      ["Type", "Sound behaviour transfer"],
      ["Input", "A target and one or two donors (audio files, or the track in your DAW)"],
      ["Formats", "VST3 · AU (macOS) · CLAP · LV2 · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
    ],
  },

  "sound-atlas": {
    headline: "You have thousands of samples. You use the same fifty.",
    overview: [
      "Sound Atlas listens to the samples you already own and organises them the way a musician thinks: by key, tempo, type, instrument and character. Point it at your sample folders, on your laptop, an external drive or a whole NAS, and it builds a map of your library.",
      "Then it helps you find the right sound, hear it in your song, and get it into your DAW. It only reads your files: it never changes, moves or renames them, and everything it learns stays in one library file on your computer. This is a beta: it works on large real libraries, but it's still being tested.",
    ],
    highlights: [
      {
        title: "Search like you talk",
        description: "Type “dark D minor guitar loops around 120 BPM” or “punchy kick one shots”. Relative keys and half or double time count, and every result says why it matched.",
      },
      {
        title: "Hear it in your song",
        description: "Set your project's tempo and key once: loops play time-stretched to your tempo and pitched sounds move into your key. In your DAW, the plugin follows the project tempo.",
      },
      {
        title: "See what fits, and why",
        description: "Pick a sound and the compatibility map puts the best partners around it, with the reasons: key, tempo, frequency space and groove.",
      },
      {
        title: "From idea to arrangement",
        description: "One sound per role, two alternatives for each, then an arrangement plan with sections and an energy curve. Export stems, MIDI, markers, a Reaper project or a DAWproject file.",
      },
      {
        title: "See, hear and play the notes",
        description: "A piano roll with the chords named as they play, and a floating piano: slow it to 10 %, hear it on a piano, then play it yourself with feedback.",
      },
      {
        title: "Built for big libraries",
        description: "Hundreds of thousands of samples on a NAS: parallel scanning, rescans that read only what changed, instant previews, duplicates found and binned safely.",
      },
    ],
    gallery: [
      shot("sound-atlas", "main", 1280, 720, "Search in plain words: every result says why it matched"),
      shot("sound-atlas", "compatibility", 1280, 720, "The compatibility map: the best partners around a sound, with the reasons"),
      shot("sound-atlas", "blueprint", 1280, 720, "From idea to arrangement: sections, an energy curve and export to your DAW"),
      shot("sound-atlas", "floating-piano", 1280, 720, "The floating piano: watch the notes fall onto the keys, then play them yourself"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `SoundAtlas-0.3.0-beta-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP, LV2, the manual) and finish.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Debian / Ubuntu: download the `.deb` and install it (double-click, or `sudo apt install ./soundatlas_0.3.0_amd64.deb`).",
            "Other distributions: download the Linux zip, unzip it and run `./install.sh` (no root needed).",
          ],
        },
      ],
      after: "Start the app, follow the welcome tour, add a folder of samples, and try a search like “dark loops around 90 BPM”.",
    },
    specs: [
      ["Type", "Sample library manager and search (app + plugin, one shared library)"],
      ["Formats", "Standalone app · VST3 · AU (macOS) · CLAP · LV2"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
      ["Your files", "Read only: never changed, moved or renamed"],
    ],
  },

  "performance-graft": {
    headline: "Keep the right notes. Give them the feel of your best take.",
    overview: [
      "You have one take with the right notes and a good sound, but it's stiff, and another that has the feel but also the mistakes. Performance Graft transfers the feel of the expressive take (the source) onto the take you keep (the target): its timing, dynamics, attack, vibrato and palm-mute character. The target keeps its notes and its tone.",
      "Each part of the feel has its own knob, so you choose how much of it carries over. With LIVE on, the result follows the knobs as you listen; keep the ones you like as versions and drag the result onto a track as a normal clip.",
    ],
    highlights: [
      {
        title: "Five parts of the feel",
        description: "Timing (note placement), dynamics (loudness contour), attack (pick strength), vibrato (depth and speed) and palm mute (decay and darkness), each from 0 to 100 %.",
      },
      {
        title: "Note for note, or groove",
        description: "Match the source note by note, or carry over only its groove when the two takes don't play the same notes.",
      },
      {
        title: "See every note",
        description: "The graft view shows the result's spectrum, how far each note moved in time and level, and how many notes were matched.",
      },
      {
        title: "Takes from your DAW",
        description: "Capture takes as you play, import files, or, in DAWs with ARA (VST3 and AU), use the clips already on your tracks.",
      },
      {
        title: "Versions and drag to track",
        description: "Keep versions to compare, then drag the result onto a track. It's the same audio you hear in the plugin.",
      },
      {
        title: "Every format",
        description: "VST3 (with ARA), AU (with ARA, macOS), CLAP, LV2 and a standalone app with ASIO on Windows.",
      },
    ],
    gallery: [
      shot("performance-graft", "main", 1240, 800, "Two takes grafted: the result's spectrum, the timing and level changes per note, and the transfer knobs"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `PerformanceGraft-0.10.2-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app and the plug-in formats) and finish. The engine is installed once and shared by every format.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the macOS zip and unzip it.",
            "Double-click `install.command`: it copies the plug-ins and the app, and lets macOS open them.",
            "Rescan plug-ins in your DAW. Logic uses the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Download the Linux archive, extract it and run `./install.sh`.",
            "Rescan plug-ins in your DAW.",
          ],
        },
      ],
      after: "Load two takes of the same part: the stiff one as TARGET, the expressive one as SOURCE. Press GRAFT, then turn the knobs.",
    },
    specs: [
      ["Type", "Performance feel transfer for guitar takes"],
      ["Formats", "VST3 (ARA) · AU (ARA, macOS) · CLAP · LV2 · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS (Universal) · Linux x86_64"],
    ],
  },

  "nex-audio": {
    headline: "Hear a tone you love. Get close to it in minutes.",
    overview: [
      "Nex Audio is a reference-driven tone matcher for guitar and bass. Give it a recording whose sound you like, and it analyzes the tone, finds the closest amp model in your library, loads it and dials in a matching EQ.",
      "Then fine-tune it like any amp rig: drive, cab, dynamics and master, with A/B comparison against the reference.",
    ],
    highlights: [
      {
        title: "Drop in a reference",
        description: "Load a song or stem and see its tone curve next to the predicted result.",
      },
      {
        title: "Finds your best model",
        description: "Ranks every model in your library by how close it, with your cab IR, sounds to the reference, and loads the closest one.",
      },
      {
        title: "Match EQ",
        description: "Sets a matching EQ for the loaded model and cab automatically. LEARN listens to your guitar for about 8 seconds for an even closer match, and every band stays draggable.",
      },
      {
        title: "Full signal chain",
        description: "Gate, drive, amp, cab, EQ, compressor and limiter, with loudness metering on the master.",
      },
      {
        title: "Presets, A/B and bounce",
        description: "Factory and user presets, A/B compare and bouncing your result to a file.",
      },
      {
        title: "TONE3000 built in",
        description: "Find captures online and add them to your library straight from the app.",
      },
    ],
    gallery: [
      shot("nex-audio", "main", 1440, 980, "A finished match: the reference curve and your rig's predicted result"),
      shot("nex-audio", "tour", 864, 588, "Guided tour for first-time users"),
      shot("nex-audio", "presets", 884, 664, "Preset browser"),
      shot("nex-audio", "tone-match", 574, 238, "Tone match EQ"),
      shot("nex-audio", "settings", 620, 634, "Standalone audio settings"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `Nex-Audio-1.0.0-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP, LV2) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
          tip: "Needs a CPU with AVX2 (most PCs from 2015 on).",
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP, LV2.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Download the Linux archive and extract it.",
            "In that folder, run `./install.sh`. It asks whether to install the app, VST3, CLAP and LV2.",
            "Start it from your applications menu, and rescan plug-ins in your DAW.",
          ],
          tip: "`./install.sh --all` installs everything, `--uninstall` removes it.",
        },
      ],
      after: "Nex Audio comes without amp models. Point it at a folder of your own .nam / .json captures, or sign in to TONE3000 inside the app and download captures from there.",
    },
    specs: [
      ["Type", "Tone matcher and amp rig"],
      ["Formats", "Standalone (ASIO on Windows) · VST3 · CLAP · LV2 · AU (macOS)"],
      ["Platforms", "Windows 10/11 x64 (AVX2) · macOS (Universal) · Linux x86_64"],
      ["Amp models", "NAM (including A2) · Omni models · GuitarML · AIDA-X"],
      ["Cab IRs", ".wav · .aif · .flac"],
      ["References", ".wav · .aif · .mp3 · .flac · .ogg · .m4a"],
      ["Trademarks", "ASIO is a trademark of Steinberg Media Technologies GmbH, registered in Europe and other countries."],
    ],
  },

  "atinamatic-trainer": {
    headline: "A trainer for NAM and Omni models. Not a player.",
    overview: [
      "AtiNAMatiC Trainer records your amp, pedal or rig and trains a .nam model from it. It plays the test signal through your gear, records what comes back, checks the recording, trains, and lets you compare the result with the real thing.",
      "It goes in six steps, one screen each: Choose, Connect, Capture, Check, Train, Test. Training runs on your own computer, on the CPU, without Python or an online service. How long it takes depends on your computer and the training mode.",
      "It can also make AtiNAMatiC Omni models (one model with a gain knob), from recordings at several gain settings or from .nam files you already have.",
      {
        lead: "It's a trainer only.",
        text: "It makes model files; it isn't an amp player or plugin. To play what you make, load the .nam files into a NAM player (AtiNAMatiC Tone, or any other NAM player). Omni models need an Omni-capable player: AtiNAMatiC Omni. The Test step lets you try a model through your guitar, but only to check it.",
      },
    ],
    highlights: [
      {
        title: "Checked before training",
        description: "Timing, clipping, background noise and a start-and-end match are checked before training.",
      },
      {
        title: "Quick, Standard or Best",
        description: "Choose how long to train. Progress, time left and the quality so far are shown while it runs.",
      },
      {
        title: "Compare with the real gear",
        description: "Switch between the model and the recorded gear on audio the model didn't train on, with a null test and a tone curve.",
      },
      {
        title: "Omni models",
        description: "Record 3, 5 or 7 gain settings, or use .nam files of the same amp, to make one Omni model with a gain knob. Plays in AtiNAMatiC Omni.",
      },
      {
        title: "Training queue",
        description: "Record several captures, then train them one after another. Each finished model is saved.",
      },
      {
        title: "Gear tags",
        description: "Name, gear and tone are written into NAM's standard metadata fields, with a short report of the training.",
      },
    ],
    gallery: [
      shot("atinamatic-trainer", "1-choose", 1180, 711, "Choose what you're capturing: amp, pedal, amp + cab, or an Omni model with a gain knob"),
      shot("atinamatic-trainer", "2-connect", 1180, 711, "Connect: the patch diagram, interface settings and a level check with a VU meter"),
      shot("atinamatic-trainer", "3-capture", 1180, 711, "Capture: the test signal plays through your gear for about 3 minutes"),
      shot("atinamatic-trainer", "4-check", 1180, 711, "Check: timing, clipping, noise and start-and-end match before any training"),
      shot("atinamatic-trainer", "5-train", 1180, 711, "Train: Quick, Standard or Best, with the quality so far"),
      shot("atinamatic-trainer", "6-test", 1180, 711, "Test: MODEL against REAL AMP, the DIFFERENCE null test and the tone curve"),
      shot("atinamatic-trainer", "omni-record", 1180, 711, "Omni: record your amp at several gain settings, one take each"),
      shot("atinamatic-trainer", "save-card", 1180, 711, "Save card: name, gear tags and the report card"),
      shot("atinamatic-trainer", "queue", 1180, 711, "Training queue: train several captures in one go"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `AtiNAMatiC-Trainer-1.0.0-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Start AtiNAMatiC Trainer from the Start menu. ASIO drivers work best.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it. It puts the app in Applications.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Allow microphone access when asked: that is how macOS lets the app record your interface.",
          ],
          tip: "Apple Silicon and Intel Macs, macOS 11 or newer.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Download the Linux archive and extract it.",
            "In that folder, run `./install.sh`. It adds the app to your menu and the `atinamatic-trainer` command.",
          ],
          tip: "`./install.sh --uninstall` removes it. Needs Ubuntu 22.04 / Debian 12 or newer. Audio goes through ALSA (PipeWire and PulseAudio provide it too).",
        },
      ],
      after: "To capture you need an audio interface with 2 inputs and 2 outputs, a reamp box, and a load box for an amp head. To play the models you need a NAM player, or AtiNAMatiC Omni for Omni models. The user manual (PDF) is on the download page.",
    },
    specs: [
      ["Type", "Capture and training app (standalone). Not a player or plugin."],
      ["Plays models in", "Any NAM player (.nam) · AtiNAMatiC Omni (Omni models)"],
      ["Platforms", "Windows 10/11 x64 · macOS 11+ (Universal) · Linux x86_64"],
      ["Makes", "Standard .nam models · AtiNAMatiC Omni models (gain knob)"],
      ["Training", "Built in, on the CPU (AVX2 on Intel/AMD); no Python, no cloud, no GPU"],
      ["Audio", "48 kHz (other rates resampled) · ASIO on Windows"],
      ["Price", "Free"],
    ],
  },
  "animora-studio": {
    headline: "From artwork to game-ready 2D animation.",
    overview: [
      "Animora Studio is a 2D character and sprite animation app for game makers. It takes artwork through six steps: Import, Extract, Rig, Animate, Frame Studio and Export.",
      "Start from a sprite sheet, a packed sheet with its .json, a single character picture or a short video clip. Animora removes the background, finds the frames, and can rig a character and generate animations from it. Then clean the frames up in the pixel editor and export them for your game engine.",
      "Everything runs on your computer and works offline. No artwork is uploaded. It's still an early version (0.2.0), so expect rough edges.",
    ],
    highlights: [
      {
        title: "Sheets, pictures or video",
        description: "Import PNG, JPG, WebP or GIF, sheets from TexturePacker, Aseprite, Phaser or Pixi, or an MP4, WebM or MOV clip (up to 240 frames).",
      },
      {
        title: "Background removal",
        description: "Colour-based removal for plain and green-screen backgrounds, plus an optional AI cut-out (U²-Net) for busy ones. It picks the most eye-catching subject, so some pictures need cleaning up afterwards.",
      },
      {
        title: "Rig and animate",
        description: "Mark the head, arms, legs and weapon, then generate from 14 presets such as idle, walk, run, attack, jump and death. Rigging moves the parts you have; it can't draw views the artwork doesn't show.",
      },
      {
        title: "Frame Studio",
        description: "A pixel editor and timeline: pencil, fill, selection, layers, onion skin, palettes, hit and hurt boxes, and event tags such as footstep or hit.",
      },
      {
        title: "Test in a mini game",
        description: "Move, run, jump and attack with the keyboard to check timing. Event tags show up and play a sound.",
      },
      {
        title: "Engine exports",
        description: "Sprite sheets plus ready ZIPs for Unity, Godot 4, Unreal Paper2D, Phaser and PixiJS, strips for GameMaker and Construct, and animated GIF, PNG and WebP. The Godot export is checked inside Godot; the others follow each format's documented layout.",
      },
    ],
    gallery: [
      shot("animora-studio", "animate", 1500, 900, "Animate: game templates and pose-to-animation presets for a rigged character"),
      shot("animora-studio", "rig", 1500, 900, "Rig: the character's parts, joints and root"),
      shot("animora-studio", "frame-studio", 1500, 900, "Frame Studio: pixel editor, timeline, onion skin and effects"),
      shot("animora-studio", "export", 1500, 900, "Export: a packed sprite sheet and one-click engine packages"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `Animora-Studio-Setup-0.2.0.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "It installs for your user account and adds Start menu and desktop shortcuts. It updates itself when a new version is out.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the `.dmg`, open it and drag Animora Studio to Applications.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
          ],
          tip: "Apple Silicon and Intel Macs. The Mac version doesn't update itself: download new versions from this page.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Download the `.AppImage`.",
            "Make it executable (Properties › Allow executing as program, or `chmod +x`), then double-click it.",
          ],
          tip: "One file that runs on Ubuntu, Mint, Fedora, Debian and most other desktop Linux. It updates itself.",
        },
      ],
      after: "Some iPhone videos use HEVC, which Animora can't open: convert those to MP4 first.",
    },
    specs: [
      ["Type", "2D sprite and character animation app (standalone)"],
      ["Platforms", "Windows 10/11 x64 · macOS (Apple Silicon and Intel) · Linux x86_64"],
      ["Imports", "PNG, JPG, WebP, GIF, sprite sheets + .json, MP4 / WebM / MOV clips"],
      ["Exports", "Unity, Godot 4, Unreal Paper2D, Phaser, PixiJS, GameMaker / Construct strips, GIF, APNG, WebP"],
      ["Languages", "English, Bahasa Indonesia"],
      ["Version", "0.2.0 (early)"],
    ],
  },
  "atinamatic-midi-extract": {
    headline: "Sing it, hum it, beatbox it. Get MIDI.",
    overview: [
      "MIDI Extract turns your voice or any instrument into MIDI, live into your DAW, recorded into its own piano roll, or converted from an audio file.",
      "It follows vibrato as pitch bend instead of chopping it into notes, adds in-key harmony, and turns beatboxing into drums you can teach your own sounds. Everything runs inside the plugin, with no internet needed.",
    ],
    highlights: [
      {
        title: "Accurate pitch tracking",
        description: "Accurate to a few cents from 65 Hz to 1.5 kHz, with scale quantize, root key, octave shift and MPE.",
      },
      {
        title: "Singer-aware",
        description: "Vibrato becomes pitch bend, and repeated syllables on one pitch become separate notes.",
      },
      {
        title: "Drum mode",
        description: "Beatbox kick, snare and hats out of the box, or teach it five sounds of your own by example.",
      },
      {
        title: "Piano roll",
        description: "Eight take slots, draw and edit notes, quantize with swing, and drag the result straight into your DAW.",
      },
      {
        title: "Audio file to MIDI",
        description: "Convert a file, a whole folder, or a full song: it can split drums, bass, vocals, guitar, piano and more into separate takes. New in beta: one model hears the whole mix and writes every instrument's take, several times faster.",
      },
      {
        title: "Built-in sounds",
        description: "Hear your MIDI with real General MIDI instruments and drum kits, or load your own .sfz and .sf2 instruments.",
      },
      {
        title: "Retune while you listen",
        description: "After an import, drag SENS to keep only the clear notes or catch the ghost notes too. It re-picks in a moment, with no re-import.",
      },
      {
        title: "Vowel to MIDI",
        description: "Sing \"oo\" to \"ee\" and VOWEL sends it as a controller, so your voice opens a synth's filter like a talk box.",
      },
      {
        title: "Play chords (beta)",
        description: "POLY turns keys, organ or a clean guitar into several notes at once. Strummed chords with doubled strings can lose notes.",
      },
    ],
    gallery: [
      shot("atinamatic-midi-extract", "main", 1100, 800, "A song turned into MIDI: one take per instrument, ready to edit in the piano roll"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download and run `AtiNAMatiC-MIDIExtract-1.1.3-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (the app, VST3, CLAP) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`) and double-click it.",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU, CLAP.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "Apple Silicon and Intel Macs, macOS 10.15 or newer.",
        },
        {
          name: "Linux (x86_64)",
          steps: [
            "Download the Linux archive and extract it.",
            "In that folder, run `./install.sh`. It asks whether to install the app, VST3 and CLAP.",
            "Start it with `A-MIDIExtract` or from your applications menu, and rescan plug-ins in your DAW.",
          ],
          tip: "`./install.sh --all` installs everything, `--system` installs for all users, `--uninstall` removes it. Needs Ubuntu 22.04 / Debian 12 or newer.",
        },
      ],
    },
    specs: [
      ["Type", "Audio-to-MIDI converter"],
      ["Formats", "VST3 · AU (macOS) · CLAP · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS 10.15+ (Universal) · Linux x86_64"],
      ["Pitch range", "65 Hz – 1.5 kHz"],
      ["Timing", "Live (lowest latency) or Aligned (±5 ms with DAW delay compensation)"],
      ["Export", "MIDI per take, melody + drums, or all takes"],
    ],
  },

  arcsyn: {
    headline: "A synth with real hardware in its signal path.",
    overview: [
      "ArcSyn is a polyphonic synthesizer with a neural twist. At heart it's a classic two-oscillator subtractive synth with unison, FM, ring modulation and hard sync.",
      "What makes it different are its two neural capture slots: they run recordings of real amps, pedals, preamps and outboard gear right inside the synth's signal path.",
    ],
    highlights: [
      {
        title: "Two neural capture slots",
        description: "Run NAM, AtiNAMatiC Omni, AIDA-X and GuitarML captures as a filter stage and a drive stage.",
      },
      {
        title: "Classic synth engine",
        description: "Two oscillators with unison, FM, ring mod and hard sync, a zero-delay-feedback filter, three envelopes and two LFOs.",
      },
      {
        title: "Deep modulation",
        description: "An 8-slot mod matrix, four macros and MPE support for expressive controllers.",
      },
      {
        title: "Patterns",
        description: "A host-synced arpeggiator, an 8-step sequencer and a chord mode.",
      },
      {
        title: "Effects rack",
        description: "Saturation, chorus, phaser, bitcrusher, delay, reverb, EQ and a compressor.",
      },
      {
        title: "302 presets",
        description: "Level-matched factory presets, plus undo/redo, A/B compare and a TONE3000 browser for captures.",
      },
    ],
    gallery: [
      shot("arcsyn", "main", 1520, 1080, "The full ArcSyn panel"),
      shot("arcsyn", "nam", 1520, 1080, "Neural capture slots in the signal path"),
      shot("arcsyn", "mod-matrix", 1520, 1080, "Mod matrix"),
    ],
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download the Installer and run `ArcSyn-2.0.0-Windows-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick what you want (VST3, the app, the manual) and finish.",
            "Rescan plug-ins in your DAW.",
          ],
          tip: "No installer? The Portable zip has `ArcSyn.exe`, which runs from anywhere, and `ArcSyn.vst3`, which you copy to `C:\\Program Files\\Common Files\\VST3`.",
        },
        {
          name: "macOS",
          steps: [
            "Download the Installer (`.pkg`).",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick what you want: the app, VST3, AU.",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU version.",
          ],
          tip: "No installer? The Manual install zip has the app and both plug-ins to copy yourself; its README says where they go.",
        },
        {
          name: "Linux (x86_64 / ARM64)",
          steps: [
            "Download the archive for your machine and extract it.",
            "In that folder, run `./install.sh`. It asks whether to install the app and the VST3 plug-in.",
            "Start it with `arcsyn` or from your applications menu, and rescan plug-ins in your DAW.",
          ],
          tip: "`./install.sh --all` installs everything, `--system` installs for all users, `--uninstall` removes it. Raspberry Pi 5: use the ARM64 archive.",
        },
      ],
    },
    specs: [
      ["Type", "Polyphonic synthesizer (instrument)"],
      ["Formats", "VST3 · AU (macOS) · Standalone"],
      ["Platforms", "Windows 10/11 x64 · macOS (Apple Silicon + Intel) · Linux x86_64 · Linux ARM64"],
      ["Oscillators", "2, with unison, FM, ring mod and hard sync"],
      ["Neural slots", "2 · NAM, AtiNAMatiC Omni, AIDA-X, GuitarML"],
      ["Modulation", "8-slot matrix · 4 macros · MPE"],
      ["Presets", "302 factory presets"],
    ],
    credits: [
      {
        title: "Built with",
        items: [
          { name: "NeuralAmpModelerCore", by: "Steven Atkinson", use: "NAM and A2 capture playback", license: "MIT", url: "https://github.com/sdatkinson/NeuralAmpModelerCore" },
          { name: "RTNeural", by: "Jatin Chowdhury", use: "AIDA-X and GuitarML capture playback", license: "BSD 3-Clause", url: "https://github.com/jatinchowdhury18/RTNeural" },
          { name: "Eigen", by: "Eigen contributors", use: "Linear algebra for the neural engines", license: "MPL 2.0", url: "https://eigen.tuxfamily.org" },
          { name: "nlohmann/json", by: "Niels Lohmann", use: "Reading model files", license: "MIT", url: "https://github.com/nlohmann/json" },
          { name: "JUCE", by: "Raw Material Software", use: "Application and plug-in framework", url: "https://juce.com" },
          { name: "Barlow", by: "Jeremy Tribby", use: "Interface font", license: "SIL OFL 1.1", url: "https://github.com/jpt/barlow" },
        ],
      },
    ],
  },

  "one-knob-series": {
    headline: "One knob. One job. Done.",
    overview: [
      "The One Knob Series is a collection of focused plugins that each do one thing well, built for players who want to shape a tone fast without menu-diving.",
      "Use them around your amp sim: boost the front end, tighten the low end, tame fizz, add room and width, and keep levels even.",
    ],
    highlights: [
      { title: "Boost", description: "Front-end clean boost: life, punch and clarity before the amp sim." },
      { title: "Dirt", description: "Harmonic saturation that adds grit and bite without muddying the low end." },
      { title: "Tight", description: "Controls flub and mud in down-tuned and high-gain rigs." },
      { title: "Gate", description: "An intelligent noise gate that silences hum and buzz between notes." },
      { title: "Cohere", description: "Catches amp-sim fizz only when it sticks out, and glues the tone together." },
      { title: "Air", description: "Post-cab amp-in-the-room feel: air, presence and stereo depth." },
      { title: "Double", description: "A natural double-tracker that thickens a mono signal without chorus artefacts." },
      { title: "Room", description: "Ducking room ambience that dips while you play and blooms in the gaps." },
    ],
    gallery: [
      shot("one-knob-series", "air", 501, 642, "AtiNAMatiC-Air"),
      shot("one-knob-series", "bloom", 501, 642, "AtiNAMatiC-Bloom"),
      shot("one-knob-series", "boost", 501, 642, "AtiNAMatiC-Boost"),
      shot("one-knob-series", "cab", 501, 642, "AtiNAMatiC-Cab"),
      shot("one-knob-series", "choke", 501, 642, "AtiNAMatiC-Choke"),
      shot("one-knob-series", "cohere", 501, 642, "AtiNAMatiC-Cohere"),
      shot("one-knob-series", "dirt", 501, 642, "AtiNAMatiC-Dirt"),
      shot("one-knob-series", "double", 501, 642, "AtiNAMatiC-Double"),
      shot("one-knob-series", "feel", 501, 642, "AtiNAMatiC-Feel"),
      shot("one-knob-series", "gate", 501, 642, "AtiNAMatiC-Gate"),
      shot("one-knob-series", "hitzone", 501, 642, "AtiNAMatiC-HitZone"),
      shot("one-knob-series", "hum", 501, 642, "AtiNAMatiC-Hum"),
      shot("one-knob-series", "level", 501, 642, "AtiNAMatiC-Level"),
      shot("one-knob-series", "mono", 501, 642, "AtiNAMatiC-Mono"),
      shot("one-knob-series", "pick", 501, 642, "AtiNAMatiC-Pick"),
      shot("one-knob-series", "pitch", 501, 642, "AtiNAMatiC-Pitch"),
      shot("one-knob-series", "reach", 501, 642, "AtiNAMatiC-Reach"),
      shot("one-knob-series", "room", 501, 642, "AtiNAMatiC-Room"),
      shot("one-knob-series", "sag", 501, 642, "AtiNAMatiC-Sag"),
      shot("one-knob-series", "slow", 501, 642, "AtiNAMatiC-Slow"),
      shot("one-knob-series", "squash", 501, 642, "AtiNAMatiC-Squash"),
      shot("one-knob-series", "strum", 501, 642, "AtiNAMatiC-Strum"),
      shot("one-knob-series", "tight", 501, 642, "AtiNAMatiC-Tight"),
    ],
    // Small plugin windows: show them in an even grid instead of one big first image.
    galleryLayout: "compact",
    install: {
      platforms: [
        {
          name: "Windows 10/11",
          steps: [
            "Download the All plug-ins installer and run `ONE-KNOB-Series-v1.0.0-Windows-x64-Setup.exe`.",
            "If you see \"Windows protected your PC\", click More info, then Run anyway.",
            "Tick the plug-ins and formats you want (VST3, CLAP, LV2), untick the rest, and finish.",
            "Rescan plug-ins in your DAW.",
          ],
          tip: "Just one plug-in? Unzip it and copy the `.vst3`, `.clap` and `.lv2` into `C:\\Program Files\\Common Files\\` (folders `VST3`, `CLAP`, `LV2`).",
        },
        {
          name: "macOS 10.15+",
          steps: [
            "Download the All plug-ins installer (`.pkg`).",
            "If macOS says it can't be opened, go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
            "Click Customize and tick the plug-ins and formats you want (VST3, AU, CLAP, LV2).",
            "Rescan plug-ins in your DAW. Logic and GarageBand use the AU versions.",
          ],
          tip: "Just one plug-in? Copy its files into `/Library/Audio/Plug-Ins/` (`VST3`, `Components`, `CLAP`, `LV2`), then run `xattr -cr` on each, e.g. `xattr -cr /Library/Audio/Plug-Ins/VST3/AtiNAMatiC-Boost.vst3`.",
        },
        {
          name: "Linux (x86_64 / ARM64)",
          steps: [
            "Download the All plug-ins archive for your machine and extract it.",
            "In that folder, run `./install.sh`. It asks which plug-ins and formats to install.",
            "Rescan plug-ins in your DAW.",
          ],
          tip: "`./install.sh --all` installs everything, `--system` installs for all users, `--uninstall` removes them. Single zips go into `~/.vst3`, `~/.clap` and `~/.lv2`.",
        },
      ],
      after: "Every plug-in's manual is inside its zip, and the full ONE KNOB Series manual (PDF) is in the download window.",
    },
    specs: [
      ["Type", "Single-knob effect plug-ins (no standalone apps)"],
      ["Formats", "VST3 · CLAP · LV2 on every platform · AU (macOS)"],
      ["Platforms", "Windows 10+ x64 · macOS 10.15+ (Universal) · Linux x86_64 · Linux ARM64"],
      ["Includes", "23 plugins: Air, Bloom, Boost, Cab, Choke, Cohere, Dirt, Double, Feel, Gate, HitZone, Hum, Level, Mono, Pick, Pitch, Reach, Room, Sag, Slow, Squash, Strum, Tight"],
      ["Installers", "Windows Setup.exe and macOS .pkg: tick the plug-ins and formats you want · Linux: install script that asks"],
      ["Single downloads", "One zip per plug-in per platform, with every format and its manual"],
      ["License", "Free and open source (GNU GPL v3), source on GitHub"],
    ],
  },

  tonematic: {
    headline: "A fast, lightweight DAW with a classic studio workflow.",
    overview: [
      "ToneMatic is a native DAW for recording, editing, MIDI and mixing, built on the open-source Tracktion Engine. It aims to stay light and fast, with a classic studio workflow that feels instantly familiar.",
      "It comes loaded: hundreds of built-in effects, a drummer and session players, mastering tools, and hosting for your own plugins. It's free and open source.",
      "Why it exists: most of my apps exist because I wanted something that suits the way I work, so I built it. ToneMatic is one of them, a DAW made for my own needs first. Everything in it was built for me, but here it is, and I'm sharing it. If it suits you too, enjoy it.",
    ],
    highlights: [
      {
        title: "Record and edit",
        description: "Multitrack recording, real edit tools and modes, take folders with quick-swipe comping, strip silence and tab to transient.",
      },
      {
        title: "Mix window",
        description: "Vertical channel strips with five insert slots each, sends to any track, track stacks, groups and sidechain inputs.",
      },
      {
        title: "Hundreds of effects",
        description: "Every Airwindows effect built in, plus bundled open-source plugins from Chowdhury DSP, Dexed, Dragonfly Reverb, IEM, LSP, Surge XT, x42 and ZAM.",
      },
      {
        title: "Mastering",
        description: "A Mastering Assistant that listens to your mix and builds a master, loudness targets, reference A/B, and click and clip repair.",
      },
      {
        title: "Songwriting tools",
        description: "Tempo and meter changes, tempo ramps, a chord track, and a drum track with a built-in kit and step sequencer.",
      },
      {
        title: "Automation and export",
        description: "Volume, pan and plugin automation, bounce to disk, and stem export as WAV or AIFF.",
      },
    ],
    gallery: [
      shot("tonematic", "mix", 2560, 1008, "Mix window: channel strips with EQ, dynamics, inserts and sends"),
      shot("tonematic", "edit", 2560, 1008, "Edit window: colour-coded tracks, track stacks and waveforms"),
    ],
    // Open-source projects ToneMatic is built with or ships. Taken from its
    // third_party folder, licence files and About box.
    credits: [
      {
        title: "Built with",
        items: [
          { name: "Tracktion Engine", by: "Tracktion", use: "Audio engine", license: "GPLv3", url: "https://github.com/Tracktion/tracktion_engine" },
          { name: "JUCE", by: "Raw Material Software", use: "Application framework", license: "AGPLv3", url: "https://juce.com" },
          { name: "Ableton Link", by: "Ableton", use: "Tempo sync with other apps and devices", license: "GPL", url: "https://github.com/Ableton/link" },
          { name: "Lua", by: "Lua.org, PUC-Rio", use: "Scripting", license: "MIT", url: "https://www.lua.org" },
          { name: "whisper.cpp", by: "the ggml authors", use: "Speech to text", license: "MIT", url: "https://github.com/ggml-org/whisper.cpp" },
          { name: "ONNX Runtime", by: "Microsoft", use: "Stem splitting", license: "MIT", url: "https://onnxruntime.ai" },
          { name: "ptformat", by: "Damien Zammit", use: "Session import", license: "LGPL-2.1", url: "https://github.com/zamaudio/ptformat" },
          { name: "TinySoundFont", by: "Bernhard Schelling", use: "SoundFont playback", license: "MIT", url: "https://github.com/schellingb/TinySoundFont" },
          { name: "GeneralUser GS", by: "S. Christian Collins", use: "General MIDI sound set", license: "GeneralUser GS License", url: "https://www.schristiancollins.com/generaluser.php" },
          { name: "CLAP", by: "Alexandre Bique and the CLAP team", use: "Plugin format", license: "MIT", url: "https://github.com/free-audio/clap" },
          { name: "DPF", by: "Filipe Coelho (falktx)", use: "Framework for the bundled DPF plugins", license: "ISC", url: "https://github.com/DISTRHO/DPF" },
          { name: "ARA SDK", by: "Celemony", use: "Audio Random Access plugin support", url: "https://github.com/Celemony/ARA_SDK" },
          { name: "SoundCraft", by: "the ArtCraft team and SoundCraft contributors", use: "Colour theme and clip drawing recipes", license: "MIT or Apache-2.0", url: "https://github.com/storytold/soundcraft" },
        ],
      },
      {
        title: "Bundled plugins",
        items: [
          { name: "Airwindows", by: "Chris Johnson", use: "Every Airwindows effect", license: "MIT", url: "https://www.airwindows.com" },
          { name: "Airwindows Consolidated", by: "Paul Walker", use: "Open-source host adaptation of Airwindows", license: "MIT", url: "https://github.com/baconpaul/airwin2rack" },
          { name: "BYOD and ChowTape", by: "Chowdhury DSP (Jatin Chowdhury)", use: "Build-your-own distortion and tape emulation", license: "GPLv3", url: "https://chowdsp.com" },
          { name: "Dexed", by: "Pascal Gauthier and contributors", use: "DX7-style FM synth", license: "GPLv3", url: "https://github.com/asb2m10/dexed" },
          { name: "Dragonfly Reverb", by: "Michael Willis", use: "Hall, room, plate and early-reflection reverbs", license: "GPLv3", url: "https://michaelwillis.github.io/dragonfly-reverb/" },
          { name: "IEM Plug-in Suite", by: "IEM, University of Music and Performing Arts Graz", use: "Spatial audio and utility plugins", license: "GPLv3", url: "https://plugins.iem.at" },
          { name: "LSP Plugins", by: "Vladimir Sadovnikov and the LSP project", use: "Linux Studio Plugins collection", license: "LGPLv3", url: "https://lsp-plug.in" },
          { name: "Surge XT", by: "the Surge Synth Team", use: "Surge XT synth and effects", license: "GPLv3", url: "https://surge-synthesizer.github.io" },
          { name: "x42 plugins", by: "Robin Gareus", use: "Compressor, limiter and EQ", license: "GPLv2+", url: "https://x42-plugins.com" },
          { name: "ZAM Plugins", by: "Damien Zammit", use: "Compressors, EQs, gates, delays and saturation", license: "GPLv2+", url: "https://github.com/zamaudio/zam-plugins" },
        ],
      },
    ],
    specs: [
      ["Type", "Digital audio workstation (DAW)"],
      ["Engine", "Tracktion Engine"],
      ["License", "Free and open source, GNU AGPL v3"],
      ["Platforms", "Windows 10/11 x64 · early builds for macOS (Apple Silicon) and Linux x86_64"],
      ["Plugin hosting", "VST3 · CLAP"],
      ["Built-in effects", "All Airwindows effects, plus bundled open-source plugins"],
      ["Export", "Mix or stems as WAV or AIFF"],
    ],
  },

  soulcrusher: {
    gallery: [
      shot("soulcrusher", "main", 1202, 828, "SoulCrusher v2.9.0: five distortion characters around the morph knob, with gate, distortion and Global EQ"),
    ],
    specs: [
      ["Type", "High-gain distortion and neural amp engine"],
      ["Formats", "VST3 · Standalone"],
      ["Platform", "Windows 10/11 (64-bit)"],
      ["Engine", "NAM, including Architecture 2 (A2) models"],
      ["Distortion types", "5, each a real NAM capture, with crossfade morphing"],
      ["Signal chain", "Noise gate · 5-band EQ · pre/post boost · ±12 st pitch shifter · IR loader"],
    ],
  },
};
