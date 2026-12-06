# Glass

A translucent glass-and-neon theme for [Obsidian](https://obsidian.md). Everything around your note (sidebars, tabs, status bar, modals) becomes frosted glass. The note itself stays solid, so it's always easy to read.

<!-- SHOWCASE: hero loop. Same note, Neon dark, a 12 s day: day accent → dusk → night accent. -->
![Glass, Neon preset, from day to night](assets/hero.webp)

## Features

- **Four presets in light and dark.** Neon (the default), Muted, Pastel and Clean. Each sets the canvas, glass panels, tint, edges, blur and text colours for both modes, not only the accent.
- **Readable everywhere.** Body text and type colours meet WCAG contrast on the glass they sit on, in all eight preset × mode combinations.
- **Frosted surfaces where they belong.** Blur and tint go on the outer containers only. Inner panes stay clear, so nothing is blurred twice.
- **Neon dashboard styling.** Card grids, glow and terminal colours for dashboard and landing notes.
- **Calm motion.** Optional animations for modals and opening notes. One switch turns all motion off.
- **Fallback.** If the system can't blur, the glass turns into solid panels.

<!-- SHOWCASE: 2×4 grid. Each preset in light and dark, same note, same window size. -->
![The four presets, light and dark](assets/presets.png)

## Install

1. Copy this folder to `<your vault>/.obsidian/themes/Glass/`.
2. Choose **Settings → Appearance → Themes → Glass**.
3. Optional: install the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin to choose a preset and adjust the glass.
4. Optional: to let your desktop show through the glass, turn on **Settings → Appearance → Translucent window** (Windows and macOS).

## Style Settings

| Group | Settings |
|---|---|
| Appearance | Theme preset: Neon, Muted, Pastel, Clean |
| Accent colours | Day accent, night accent |
| Glass & blur | Blur intensity, panel opacity, tint colour, tint intensity, edge opacity |
| Neon / dashboard | Glow strength, terminal background and foreground |
| Animations | Turn off all animations, animate modals, animate opening notes (beta) |
| Miscellaneous | Note width, scrollbar width, hide canvas dots, show the properties panel |

A preset is a starting point. Anything you change in Style Settings overrides it.

## Day and night accent

Glass has two accent colours: one for day and one for night.

- **On its own,** Glass uses one fixed accent per mode.
- **With [Æther](#aether),** the accent follows the sun where you are. It moves from the day accent to the night accent across sunset and back at sunrise. The blend runs in OKLCH and takes the warm path, so dusk passes through amber and rose rather than a muddy grey-green.

<!-- SHOWCASE: one strip. Sunrise → noon → sunset → midnight, with the accent swatch under each. -->

## Compatibility

- Obsidian 1.0 or later, desktop and mobile.
- Light and dark modes both work.
- Works with or without Style Settings. Without it you get Neon, in both modes.
- Æther is optional. Æther itself also runs on the default theme and on popular community themes.

## Credits and licence

Made by b1u2th. Released under the [PolyForm Noncommercial License 1.0.0](LICENSE): use it, change it and share it for personal and noncommercial purposes. Selling it, or using it commercially, needs permission.
