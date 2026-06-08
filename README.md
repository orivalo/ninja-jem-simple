# Ninja Jem (simple)

A small static website for learning guitar — from your first note to a simple solo.
It's my student project: a clear, no-frills order of what to learn and in what sequence,
with the focus on practice.

**Live demo:** https://orivalo.github.io/ninja-jem-simple/

## Pages
- **Home** — short intro and how to use the site
- **Lessons** — 7 levels (0–6) with a bit of theory and practice tasks you can check off
- **Chords** — chords, the minor pentatonic scale and common chord progressions
- **Basics** — how to hold the guitar, tuning, reading tabs, and a metronome
- **Notes** — a place to write down what to practise (saved in the browser)
- **About** — what it is and how it's built

## Features
- Plain HTML, CSS and a little JavaScript — no libraries and no build step
- Works offline and opens instantly (no external requests)
- Light / dark theme toggle, remembered between visits
- Lesson progress and notes are saved in the browser (localStorage)

## Run locally
Just open `index.html` in a browser. Or serve the folder:

```
python -m http.server 8000
```

then open http://localhost:8000

## Deploy (GitHub Pages)
Put the files in a repository (at the root), then:
**Settings → Pages → Build and deployment → Source: _Deploy from a branch_ → `main` / `(root)` → Save.**
The site goes live at `https://<username>.github.io/<repo>/`.

## Files
```
index.html  learn.html  chords.html  basics.html  notes.html  about.html
style.css   app.js
```

## Notes on songs
This site does not host full tabs of copyrighted songs. For specific songs, search for tabs
and videos on third-party sites. All rights to the songs belong to their authors.

---
Student project, 2026.
