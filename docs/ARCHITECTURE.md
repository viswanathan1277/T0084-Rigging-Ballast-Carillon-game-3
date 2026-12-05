# Architecture

The game is a single-page, dependency-free HTML application.

## Layers
- **HTML:** HUD, canvas, bell selection buttons, pause/restart controls, live log, and modal overlay.
- **CSS:** Layout, color palette, responsive HUD and button arrangement, focus styling, and modal presentation.
- **JavaScript:** An immediately invoked strict-mode module owns game state, input listeners, puzzle rules, rendering, and the animation loop.
- **Canvas:** Draws the galleon deck, lanes, bells, gates, ballast, player, and gravity indicator.

## State model
`makeGame(level)` creates a fresh level state. Each lane tracks its target notes, current phrase, and open status. The player state tracks position and collision protection. The main state tracks time, hull integrity, action count, gravity direction, selected bell, and completion.

## Runtime
`start()` initializes a level and starts `requestAnimationFrame`. `tick()` advances the timer and transient state. `draw()` renders the current state. Input handlers call movement, selection, strike, pause, or restart operations.
