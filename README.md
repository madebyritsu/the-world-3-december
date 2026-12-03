# THE WORLD — Thursday 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/madebyritsu/the-world-3-december/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/madebyritsu/the-world-3-december/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image that sums up the world's news of **Thursday 3 December 2026** — a
single editorial front page, drawn scenes plus short factual labels in
English. [Sum up 3 December's world news in one image](https://make.fun/bounty/news-image-20261203)
on make.fun.

## The page

- **Lead, Thu 3 Dec** — Kim Jong Un's train heads for Pyongyang, ending his
  first state visit to China.
- **Wed 2 Dec** — Russian drones hit Kyiv (10 dead; German embassy and
  National Opera damaged); Berlin plans a €6.7bn space shield; the UAE quits
  the Sudan peace Quad.
- **Tue 1 Dec** — A UN report finds both Israel and Hezbollah likely
  committed war crimes in Lebanon; Nvidia's chief is grilled for 12 hours on
  Capitol Hill; the yen slides past 160 to the dollar.

Every panel carries its own day label, so no story is dated as a day it did
not happen on. All seven scenes are drawn illustrations (no photographs, no
borrowed artwork); the type is set with Playfair Display, EB Garamond and
Oswald.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. It runs twice and writes identical bytes both times.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is a PNG, 1024 × 1024 pixels, under the 1 MiB gate cap.
