# vendor/ — submission blocker

The bounty requires `vendor/makefun-game.ts`, copied byte-for-byte from the
bounty kit's starter, with `main.ts` importing `buildDossier` from it.

That file could not be obtained in the session that built this prototype
(the kit download was not safely accessible), so it is **not** present yet
and `main.ts` currently writes `out/dossier.json` itself.

Before submitting: download the kit for
`best-kart-racer-game-20261222-1600`, copy `starter/vendor/makefun-game.ts`
to `vendor/makefun-game.ts` unchanged, and switch `main.ts` to hand the
dossier in through `buildDossier` exactly as the kit starter does.
