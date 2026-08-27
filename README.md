# Unblocked Games (basic)

This repository contains a small static website that loads games listed in data/games.json and displays them inside an iframe.

How it works
- index.html loads js/app.js which fetches /data/games.json
- Each game entry in the JSON must provide: id, title, description, src, allow (optional)
- The src can be a relative path (for games included in the repo) or an absolute URL. Note: many external sites prevent embedding via X-Frame-Options or CSP.

To run locally
1. Serve the repository with a static server (e.g., `npx serve` or `python -m http.server`) from the repo root.
2. Open `http://localhost:5000` (or the port your server uses).

To add more games
- Edit `data/games.json` and add additional entries. Example:

```
{
  "id": "my-game",
  "title": "My Game",
  "description": "A cool game",
  "src": "/games/my-game/index.html",
  "allow": "allow-scripts allow-same-origin"
}
```

Notes
- External game URLs may refuse to be embedded — if a game doesn't load, check the browser console for X-Frame-Options or CSP errors.
- For a production site, consider additional security (CSP headers, nonce, sanitized inputs) and more robust layout/responsive handling.
