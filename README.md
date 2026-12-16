# Anti-Scam Tools (name TBD)

A nonprofit **"Granola for scam calls"** for older adults.

The app listens to a phone call placed on speakerphone, and:

- **Live notes, large type** — writes what's being said in real time, in text big enough to read comfortably.
- **Advice pane** — a separate panel alongside the notes that watches the conversation and warns about known scam patterns (gift cards, wire transfers, "your account is compromised", urgent secrecy, and so on), with a clear red **Stop** alert.
- **Call history** — keeps a record of past calls and their notes so nothing is lost.
- **Eyesight settings front and centre** — text size and high-contrast controls are first-class, not buried in a menu, because the audience is older adults with varying vision.

Product name is still TBD. Site: [antiscamtools.tech](https://antiscamtools.tech).

---

Built during the **Fireworks Ultra-Fast Buildathon** (started Dec 14, 2026). All code in this repo was written during the event.

AI disclosure: built with AI coding agents (Claude Code routed through Fireworks Nexus).

## Setup

TODO

## Deploy

The site is plain static HTML/CSS, deployed to Vercel at
[www.antiscamtools.tech](https://www.antiscamtools.tech). The project is Git-connected, so
every push to `main` redeploys.

TODO: when My Call Helper has its own Vercel deployment, add rewrites to `vercel.json` so
`/mycallhelper` and `/mycallhelper/:path*` proxy to it, and restore the card's link.

Note: Vercel rewrites cannot read environment variables, so `MYCALLHELPER_URL` cannot be
interpolated there. The destination has to be a literal URL in `vercel.json` (or generated
by a build step).

## Demo

TODO

## Tech stack

TODO

## License

[MIT](LICENSE)
