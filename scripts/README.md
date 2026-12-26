# Contribution Quest

The public GitHub calendar supplies a contribution count and a color level (0–4) for each day, Sunday through Saturday. The map shows 26 weeks ending on the latest Saturday in that calendar. Color reflects the GitHub level. Active tiles rise by 8–50 pixels using log(1 + count) scaled against the busiest day. Empty dates remain flat. No account credentials are sent to the calendar endpoint.

A* minimizes steps plus two units per level climbed. The robot can cross any height, even on dense maps. The two planned paths meet a fixed arcade sequence at the gate. The ball, paddle and brick impacts are choreographed. GitHub displays a rendered GIF, so the profile needs no JavaScript or model calls.

## Build

Use Node.js 22+, npm, curl, FFmpeg and DejaVu Sans Mono. From the repository root run:

```sh
npm ci --ignore-scripts
npm test
npm run build
```

Run `npm run refresh` to regenerate only the map. Use `npm run build -- --offline` to render from the committed calendar snapshot. The weekly workflow runs on Sundays at 06:23 UTC and can also be started manually. Invalid or incomplete calendar data stops the update before publication.

## Publish

The workflow commits the generated maps, then pins both README image URLs to that exact commit and pushes both commits together. This gives every new map a fresh URL for both animation and reduced motion. For a manual publication, run `node scripts/pin-quest.mjs` after committing the new images, then commit both README files before pushing.
