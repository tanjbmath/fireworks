# Happy New Year 2027 — visual fireworks remaster (approved release)
 
## Reference and history gate (2 January 2027)
Current production: tanjbmath/fireworks main 1c12b62d533657b9358fd3d640eaacac88d4eefd. The live HTML blob was verified as c544c92ef73f566ae1839228e874a1bcdf029f6a. Earlier 65f9b65 introduced pooled particles, localized flash, layered licensed sound and quality adaptation; do not restore the old geometric blast ring or redesign the renderer. 28c1378/1c12b62 added install support and a unique manifest ID; preserve.
 
Read shared AGENTS, PROJECTS, PROJECT_HISTORY, LESSONS_LEARNED, NOGGLES_GUIDES, VFX_LIBRARY, asset index, performance, testing, animation and SFX routing files; repo AGENTS and SFX_PROVENANCE. Relevant live Noggles index + six articles successfully loaded:
- https://www.noggles.online/guides/particle-dust-effects (soft, bounded puffs)
- https://www.noggles.online/guides/12-principles-of-animation (staging, timing arcs and follow-through)
- https://www.noggles.online/guides/post-processing-on-phones (lower decorative pixel cost under load)
- https://www.noggles.online/guides/why-games-stutter (frame timing and stress testing)
- https://www.noggles.online/guides/memory-leaks-in-browser-games (reuse particles and bound queues)
- https://www.noggles.online/guides/sound-that-fits-the-picture (layered variations and timing)
 
Display visuals only: [JapanGov hanabi gallery](https://www.japan.go.jp/tomodachi/2014/summer2014/seasons_and_customs.html), [APA visual glossary](https://www.americanpyro.com/display-fireworks-glossary), [Pyro Innovations visual effect descriptions](https://pyroinnovations.com/types-of-fireworks). The implementation is an original Canvas simulation in screen units; no real-world pyrotechnic construction or operation instructions.
 
## Pattern plan and implementation
Original remaster preview: 20 distinct selectable effects (7 retained and 13 new), plus Finale and 2027 greeting. The greeting was subsequently removed at owner request; see the 3 January revision below. Peony has colored discrete points rather than a universal spark streak; Chrysanthemum leaves visible rays; Dahlia fewer large colored points; Pistil nested contrasting spheres; Diadem gold streaks with colored tips; Ring a tilted open plane; Heart and Star dotted silhouettes; Butterfly four lobes; Willow, Brocade, Kamuro and Horsetail differentiated by falling shapes, density and time; Palm separate thick fronds and longer rising stem; Falling Leaves sways; Crossette splits into four visual stars; Flying Fish bends and darts; Thousand Blooms renders separate delayed small floral bursts; Spider is sparse long straight rays; Crackle creates late sparkling specks. All animations use bounded original particle logic and the existing embedded CC0 audio, no new external assets or paid generation.
 
Five category tabs (Classic, Blooms, Cascades, Patterns, Specials); stable 1–9 shortcuts, Finale and 2027, plus tap, drag, hold, score, combo, Auto Show, mute and install unchanged. Auto and Finale can use all twenty types. Existing skyline/architecture retained. Each new type has one scored launch; multi-burst children are decorative only.
 
Visual QA: test actual pointer inputs, category switches, keyboard, auto, mute, install, repeated launch, reduced motion and all 20 silhouettes. Software desktop/mobile browser emulation only, not physical-device performance. The original preview was kept private until owner approval; the final revision below supersedes the initial prototype.

## Owner revision — 3 January 2027
The owner rejected the scripted text firework and perfect geometric patterns. The app's title/installation identity remains Happy New Year 2027, but its text-burst selector, all text-particle animation, startup greeting and auto/finale greeting calls are removed. Finale remains a coordinated display of ordinary virtual blooms, crackling effects and a long gold cascade. The 20 effect catalogue remains intact.
Verified shape references: [JapanGov festival photographs](https://www.japan.go.jp/tomodachi/2014/summer2014/seasons_and_customs.html) illustrate heart and butterfly aerial displays; [APA effects glossary](https://www.americanpyro.com/display-fireworks) lists pattern displays; [Red Apple visual description](https://www.redapplefireworks.com/blogs/we-love-fireworks/shaped-fireworks) confirms five-point star/heart/ring patterns. Reference only the visible display motifs, not physical construction. To avoid idealized icons in the sky, each shaped burst now has varied viewing angle, projection foreshortening, individual scatter, uneven gaps, brightness/lifetime variation, and normal free motion under gravity. HUD and sound remain the same; shortcut 9 is retired with the removed greeting.

## Release verification
Owner approved this latest preview on 3 January 2027 at 00:13 MYT. Exact approved HTML SHA-256: `3093e6df57e29f92b1c2366f2cd121948188738d698508df3b9ae756beac9823`. Original remaster: all 20 pattern animations plus four viewport stress checks (90 rapid launches, bounded and settled). Final revision: 12 projected-shape captures and four viewport checks of finale, auto, mute, install, layout and no greeting launches. Browser emulation, not physical device. No additional paid asset generation.
