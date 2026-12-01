# The Reaping Record

Every known Hunger Games and every known tribute, from Suzanne Collins's novels and the Lionsgate films: placements, days and causes of death, kills, mentors, alliances and film actors. Filterable, sortable, and on fire.

Built with React 19, TypeScript and Vite. No UI framework; fonts are self-hosted (Cinzel and Archivo).

## What's in it

- **Home**: 1,824 cinders, one per child ever reaped across 75 Games, laid out in three columns that each end on a Quarter Quell. The ones we can identify are lit.
- **Games**: the 10th, 50th, 74th and 75th, each with the arena, hazards (the 75th gets its clock), a day-by-day timeline and every tribute in the order they fell.
- **Tributes**: all 122 identifiable tributes, including every one of the 48 in the 50th, as cards or a table. Filter by Games, district, outcome, gender, named-only and has-a-film-actor; search names, mentors, actors and causes; sort by Games, placement, district, name, day of death or kills. Filters live in the URL, so a filtered view can be shared.
- **Victors**: every named or described victor, how they won where the story says, pinned to a 1–75 timeline where their Games is known.
- **Tidbits**: every other Games the story mentions in passing (tapes rewatched, years remembered, history taught), in order, filterable by book and topic. Annie's flood, Wiress's mirror arena, Titus, the frozen arena and the rest. Rows of the home grid that have tidbits link straight to them.

Book canon wins where the films differ; differences are noted on the tribute or the Games page. Games numbers worked out from the text (Annie, Johanna) are marked as estimates; numbers that come from the films' tie-in material say so.

## Changing the data

Everything lives in `src/data/`:

- `tributes.ts`: one record per tribute. `killerIds` drive the kill counts.
- `games.ts`: per-Games summary, arena, hazards, stats and timeline.
- `fiftieth.ts`: all 48 tributes of the 50th, with placements matched to the book's nightly death counts.
- `victors.ts`: victors, including those known only from the 75th.
- `tidbits.ts`: passing mentions of other Games, each with its source and, where the year is worked out rather than stated, a note saying how.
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
