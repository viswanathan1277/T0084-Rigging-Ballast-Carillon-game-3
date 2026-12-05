# Manual Test Plan

Run `index.html` in a current desktop or mobile browser.

## Startup and controls
- [ ] The title overlay appears before play begins.
- [ ] Begin Descent starts Level 1 and hides the overlay.
- [ ] WASD and arrow keys move the player; movement stops at deck boundaries.
- [ ] Keys 1–4 and bell buttons select the matching tone.
- [ ] E, Space, and Strike Selected attempt a strike.
- [ ] Striking outside the 76-pixel range shows a proximity message without adding a note.
- [ ] Escape and Pause toggle the pause overlay.
- [ ] Restart requires confirmation and resets the game to Level 1.

## Puzzle progression
- [ ] Level 1 opens after C, E, and G have been struck near the bell row.
- [ ] A wrong three-note phrase resets the active lane's sequence.
- [ ] Level 1 victory offers Level 2.
- [ ] Level 2 requires C, G, B in the upper lane and E, G, B in the lower lane.
- [ ] Level 2 only completes after both gates open.

## Hazards and endings
- [ ] Every fifth player action rotates gravity clockwise.
- [ ] Ballast collisions reduce hull integrity and grant brief protection.
- [ ] Zero hull or zero time ends the run.
- [ ] Victory and defeat overlays show the correct message.

Record browser, device, and any reproducible steps when reporting a failure.
