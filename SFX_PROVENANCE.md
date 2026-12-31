# Fireworks audio provenance

All audio is for the virtual screen animation. Four embedded mono MP3 derivatives come from SpritePilot's [Explosions and impacts sound pack](https://spritepilot.com/free-game-assets/sound-effects/explosions), licensed [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The supplied pack license permits copying, adapting, distributing and commercial use.

| Embedded cue | Original CC0 sample | Adaptation |
|---|---|---|
| lift | firework.wav | Edited launch section, filter and fades |
| pop | firework.wav | Edited burst section, filter and fades |
| tail | explosion-distant.wav | Shortened distant rumble, softened band and fade |
| snap | explosion-small.wav | Short accent, softened filter and end fade |

Original Web Audio layers provide quiet spatial body, fallback and sparkle cues. There is no music or paid/generated account audio. Four samples are embedded in the single HTML, no external audio fetch. Audio starts only on a genuine user gesture, is bounded to ten voice groups, has a local fallback, and supports mute including active tails.

Reference: [Noggles sound that fits the picture](https://www.noggles.online/guides/sound-that-fits-the-picture). Original clips were adapted for these on-screen events.
