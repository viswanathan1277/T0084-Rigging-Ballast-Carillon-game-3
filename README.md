# Rigging-Ballast Carillon

A medium-difficulty, two-level logic game set aboard a sunken galleon. Strike the required three distinct notes in any order to open acoustic gates while avoiding cannon ballast dragged by rotating gravity.

## Run
Open `index.html` in a modern browser. The game is standalone: no build step, server, external assets, or dependencies are required.

## Controls
- Move: WASD or arrow keys (one deck step per press)
- Select bell: keys 1–4 or the bell buttons
- Strike selected bell: E, Space, or the Strike button
- Mobile movement: on-screen directional pad
- Click a bell on the deck to select it; if close enough, the click also strikes it
- Pause / resume: Escape or Pause
- Restart: Restart, then confirm

## Levels
1. **Training Hold:** ring C–E–G to open one acoustic gate.
2. **Split-Lane Galleon:** ring C–G–B in the upper lane and E–G–B in the lower lane to open both gates.

Each chord accepts its three distinct notes in any order. A wrong three-note phrase resets that lane's sequence. Every successful movement or strike counts as one action. On each fifth action, gravity rotates 90 degrees clockwise and cannon ballast shifts. Ballast collisions reduce hull integrity. The timer and three hull points must last until all gates are open.

## Project
The game is implemented in a single HTML5 Canvas/JavaScript page with DOM controls and HUD feedback. See `docs/` for controls, level design, architecture, puzzle strategy, accessibility notes, troubleshooting, security notes, and a manual test plan.

## Project files

The browser game is split into three standalone files:

- `index.html` — page structure and game controls
- `style.css` — responsive underwater-console interface
- `script.js` — canvas rendering, puzzle rules, input, and game state

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

## Controls

Use the on-screen controls or the keyboard controls shown in the game. The game remains a client-side project and can be hosted with GitHub Pages.
