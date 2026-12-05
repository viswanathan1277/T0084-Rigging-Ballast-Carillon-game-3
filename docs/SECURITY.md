# Security and Privacy Notes

- The game is a static HTML/CSS/JavaScript page.
- It does not require accounts, passwords, API keys, or server-side services.
- The current page contains no external script or stylesheet imports.
- The current game source contains no `fetch()` or `XMLHttpRequest` calls.
- Game state is held in page memory; no account or gameplay data is transmitted by the game.

For hosted deployments, serve the repository over HTTPS and keep the deployed source aligned with the reviewed repository version.
