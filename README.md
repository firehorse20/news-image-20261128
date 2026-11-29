# The World Today — 28 November 2026

[![news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/firehorse20/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/firehorse20/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

A one-page newspaper front page summing up the world news of Saturday,
28 November 2026 — 36 stories across 12 regions, with a UTC time bar and a
schematic world map. Leads: the Kunar school blast (7 killed, 99 injured),
Russia's record claim of 1,246 drones downed overnight, a Houthi missile
intercepted over Riyadh, the US disabling the Pacific Archer in the Gulf of
Oman, the KMT holding Taipei, and a strong week for stocks (S&P +1.6%,
Nasdaq +2.3%, gold $3,651.57).

## How it works

`page.html` is the front page, rendered at build time in headless Chromium
to `entry.png` (1024x1024, under 1 MiB). `main.ts` (Node 22, standard
library only) only copies the committed `entry.png` to `$MAKEFUN_OUTPUT_DIR`
after verifying its PNG magic, 1024x1024 IHDR, an IDAT chunk, a trailing
IEND chunk, and the 1 MiB size cap. It never launches a browser, never
touches the network, and never writes into the repository.

## Files

- `entry.png` — the submitted image (1024x1024 PNG)
- `page.html` — the front page source (build-time only)
- `main.ts` — copy-only entrypoint
- `LICENSE` — MIT
