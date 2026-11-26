# Status

> What is being worked on right now, and what's next. A snapshot, not a log: edit in place, delete stale lines, keep it under ~40 lines. Rules are in CLAUDE.md.

## In progress

<!-- One line per active session: - <what> — branch `<branch>` — started YYYY-MM-DD -->

_Nothing in progress._

## Next

1. Define the engine's output JSON format, including how options are presented and chosen
2. Set up integration tests: MNX input → expected output JSON
3. Define the `_x` shape for chord symbols

## Waiting on you

- Nothing

## Recently done

<!-- Last 5 only. Delete the oldest when adding a new one. -->

- 2026-11-26 — Engine validates MNX input against the pinned official schema (v57), with generated types
- 2026-11-26 — `STATUS.md` and `DECISIONS.md` added, with rules in CLAUDE.md
- 2026-11-26 — Claude hooks fixed: ESM, stricter git guard, format-lint calls `pnpm format` / `pnpm lint`
- 2026-11-26 — Repo scaffolded: pnpm workspace, TypeScript 7, oxlint, oxfmt, Vitest, Lefthook, Zod
