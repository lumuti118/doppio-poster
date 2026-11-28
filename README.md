# Doppio poster — make.fun entry

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/lumuti118/doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/lumuti118/doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for Doppio, an AI note taker for meetings, classes and
calls, made for the make.fun bounty "Make a Doppio poster, post it on X,
win $2" (`u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401`).

## The post

Posted on X from the public account @liki778:

- Post: https://x.com/liki778/status/2126693614080409846
- Play code: makefun-tollway-falcon-paddock (code 0 of the account's 4 for
  this competition)
- Caption (exact, as the bounty requires):

  > You talk. Doppio takes the notes. 🎙️
  > AI note taker in 60+ languages. No bot joins. Try free:
  > heydoppio.com/?ref=makefun @heydoppio
  > makefun-tollway-falcon-paddock

The post with the most engagement (likes, reposts and quotes) wins the
full $2 USDC. The bounty closes 30 Nov 2026 00:00 WIB
(2026-11-29T17:00:00Z).

## The poster

The poster is `doppio-poster-1200x675.png` (kept with the entry notes, not
in this repository). It was drawn with a Python/PIL script, not an image
generator, so every word is spelled exactly and the official Doppio logo
is rendered unchanged from the SVG in the bounty rules (Outfit 700, plum
#3B2C56, coral #F0664A, peach #F4A47E, second "p" coral).

It states only facts from the brief: 60+ languages, no bot joins the
call, summary and action items in about a minute, audio never stored,
free 2 hrs/month with no card, heydoppio.com.

## What this repository holds

- `POST.json` — the submitted X post, as `{"url": "<post URL>"}`.
- `main.ts` — the entrypoint. It reads `POST.json` next to itself,
  checks the URL is an `https://x.com/` post with a numeric status id,
  and copies the file byte-for-byte to `/output/POST.json`.
- `LICENSE` — MIT.

## Run it

```sh
node main.ts
```

It prints the entry post URL and writes `/output/POST.json`, identical
to `POST.json` in this repository.

## Verify

From the unpacked competition kit:

```sh
node cli/makefun.mjs check --repo . --commit <sha> \
  --transcripts transcripts.tar.gz --play-code 0
```

The check reads this repository at the submitted commit and the
transcripts that built it.
