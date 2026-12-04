# THE WORLD — Thursday 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/madebyritsu/the-world-3-december/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/madebyritsu/the-world-3-december/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image that sums up the world's news of **Thursday 3 December 2026** — a
single editorial front page, drawn scenes plus short factual labels in
English. [Sum up 3 December's world news in one image](https://make.fun/bounty/news-image-20261203)
on make.fun.

## The page — v2 (final entry)

All eight scenes happened, or were first reported, on Thursday 3 December
2026. Every panel carries its own day label, so no story is dated as a day
it did not happen on.

- **Lead, Thu 3 Dec** — Kim Jong Un's train heads for Pyongyang, ending his
  first state visit to China.
- **Thu 3 Dec** — A Russian strike hits the Oasis mall in Kyiv (4 dead in
  the mall); a tanker hits a mine in the Strait of Hormuz and burns;
  Nepal declares 3,915 missing people dead; Eisenkot's coalition is back
  on track in Israel; the WMO calls the 2026/27 El Niño the strongest
  since records began in 1950; Lamine Yamal is out for the rest of 2026;
  Nvidia's Jensen Huang faces the Senate for three hours on AI chips.
- **Index** — Houthi debris hits a Riyadh tower (4 hurt); chess Game 8
  drawn in 41 moves (Sindarov leads 5–3); Berlin summons Russia's envoy.

All eight scenes are drawn illustrations (no photographs, no borrowed
artwork); the type is set with Playfair Display, EB Garamond and Oswald.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. It runs twice and writes identical bytes both times.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is a PNG, 1024 × 1024 pixels, under the 1 MiB gate cap.
