# Accessibility Notes

- The document declares its language and a responsive viewport.
- The game status region uses `aria-live="polite"` so log messages can be announced by assistive technology.
- The canvas has a descriptive accessible name.
- Game actions are available through keyboard controls and labeled HTML buttons; canvas clicking is an additional pointer option.
- Buttons have visible keyboard focus styling.
- The HUD is grouped in a labeled status section.

## Known limitations
The puzzle board is primarily visual and rendered on a canvas. The current game does not provide a fully equivalent text description of every board position or a screen-reader-operable alternative to movement and bell proximity. The game uses color to distinguish selected and open states, so color should not be the only cue when interpreting the labels and log.
