# The Twin Lanterns — Spot the Difference

A lantern-festival spot-the-difference game in eight chapters. Two pictures
side by side, seven small lies in each: a cat that wandered off, a moon with
a bite taken out of it, a second lantern that may or may not have returned.

Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
on [make.fun](https://make.fun).

## Play

Open `game/index.html` in a desktop browser — it plays fully offline, no
build step, no network requests. Or serve it:

```
node serve.ts
# http://localhost:8080
```

Click a difference on either picture. `H` spends a hint, `M` opens the
festival trail map, `R` restarts the chapter, arrow keys change chapter.
Wrong clicks cost five seconds; finishing fast earns up to three stars.

## Chapters

1. The Lantern Market
2. Harbor at Dusk
3. The Cat Café
4. Mountain Observatory
5. The Underwater Post Office
6. Autumn Train Station
7. Bakery at Dawn
8. Firefly Forest

Every scene is drawn procedurally on canvas with a seeded renderer, so both
pictures are identical except for the seven deliberate differences. Sound is
synthesised with WebAudio — an ambient pad under pentatonic chimes that climb
with each find. Progress, stars and score persist in localStorage.

## Hand-in

`main.ts` (Node 22) copies `game/` and `screenshots/` to `/output` and writes
the judge's `dossier.json` via the vendored `vendor/makefun-game.ts`.
Screenshots are real headless-Chrome renders of the game's own shot modes
(`?shot=play`, `?shot=forest`, `?shot=map`, `?shot=complete`).

MIT licensed. Original art, code, story and sound.
