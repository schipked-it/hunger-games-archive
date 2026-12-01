# The Reaping Record

Every known Hunger Games and every known tribute, from Suzanne Collins's novels and the Lionsgate films: placements, days and causes of death, kills, mentors, alliances and film actors. Filterable, sortable, and on fire.

Built with React 19, TypeScript and Vite. No UI framework; fonts are self-hosted (Cinzel and Archivo).

## What's in it

- **Home**: 1,824 cinders, one per child ever reaped across 75 Games, laid out in three columns that each end on a Quarter Quell. The ones we can identify are lit.
- **Games**: the 10th, 50th, 74th and 75th, each with the arena, hazards (the 75th gets its clock), a day-by-day timeline and every tribute in the order they fell.
- **Tributes**: all 88 identifiable tributes, as cards or a table. Filter by Games, district, outcome, gender, named-only and has-a-film-actor; search names, mentors, actors and causes; sort by Games, placement, district, name, day of death or kills. Filters live in the URL, so a filtered view can be shared.
- **Victors**: every named or described victor, pinned to a 1–75 timeline where their Games is known.

Book canon wins where the films differ; differences are noted on the tribute or the Games page. Games numbers that fans work out from the text (Enobaria, Annie, Johanna) are marked as estimates.

## Changing the data

Everything lives in `src/data/`:

- `tributes.ts`: one record per tribute. `killerIds` drive the kill counts.
- `games.ts`: per-Games summary, arena, hazards, stats and timeline.
- `victors.ts`: victors, including those known only from the 75th.
- `districts.ts`: district industries and the accent colour each one uses.

`src/data/data.test.ts` checks roster sizes, placements, kill references and the URL round-trip, so run the tests after editing.

## Scripts

```sh
npm install
npm run dev      # local dev server
npm test         # data and filter tests
npm run lint     # oxlint
npm run build    # type-check and build to dist/
```

A fan reference, not affiliated with the author, the publisher or the studio.
