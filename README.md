# memoh-brand-assets

Brand visuals for [Memoh](https://memoh.ai) — promo cards, mascot assets, and tweet graphics.

## Layout

- `cards/` — HTML card sources (1600×900) + `brand.css` design tokens (Space Grotesk / JetBrains Mono, both SIL OFL)
- `assets/` — logo + mascot PNGs (`logo-solid.png` for compositions; `logo.png` has a transparent screen, footer use only)
- `output/light/` — rendered 3200×1800 PNGs, ready to post
- `output/icon/`, `output/meme/` — app icon renders and meme edits
- `copy/` — tweet copy paired with posters
- `gifs/`, `frames/` — animated cards and their frame sequences
- `render.js` — Playwright render loop (cards 1..16, `deviceScaleFactor: 2`)
- `render-cards.js` — renders the named cards: the Product Q&A series (`qa-*.html` + `qa.css`) and one-off posters (`gift-v2`, `x-1000`, `release`, `day-1024`)
- `cards-v1/`, `output/v1/` — deprecated first-gen cards (contain SF Pro / Apple Emoji, do not publish)

## Render

```bash
npm i
node render.js                        # card1..16
node render-cards.js                  # all named cards, light
THEME=dark node render-cards.js       # dark versions
node render-cards.js qa-9-take-over   # just the cards you list
```
