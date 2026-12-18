# Anti-Scam Tools

A nonprofit set of free tools that help older adults spot scams.

The app listens to a phone call placed on speakerphone, and:

- **Live notes, large type** — writes what's being said in real time, in text big enough to read comfortably.
- **Advice pane** — a separate panel alongside the notes that watches the conversation and warns about known scam patterns (gift cards, wire transfers, "your account is compromised", urgent secrecy, and so on), with a **STOP** warning.
- **Call history** — keeps a record of past calls and their notes so nothing is lost.
- **Text size and contrast settings, in plain view** — text size and high-contrast controls are first-class, not buried in a menu, because the audience is older adults with varying vision.

Site: [antiscamtools.tech](https://antiscamtools.tech).

---

Built during the **Fireworks Ultra-Fast Buildathon** (started Dec 14, 2026). All code in this repo was written during the event.

AI disclosure: built with AI coding agents (Claude Code routed through Fireworks Nexus).

## Setup

There's no build step. Open `index.html` in a browser, or serve the folder with any static file server.

## Deploy

The site is plain static HTML/CSS, deployed to Vercel at
[www.antiscamtools.tech](https://www.antiscamtools.tech). The project is Git-connected, so
every push to `main` redeploys.

`vercel.json` rewrites `/mycallhelper` and `/mycallhelper/:path*` to My Call Helper's own
Vercel deployment.

Note: Vercel rewrites cannot read environment variables, so `MYCALLHELPER_URL` cannot be
interpolated there. The destination has to be a literal URL in `vercel.json` (or generated
by a build step).

## Tech stack

Plain HTML, CSS, and JavaScript, with the Atkinson Hyperlegible Next font, hosted on Vercel.

## License

[MIT](LICENSE)
