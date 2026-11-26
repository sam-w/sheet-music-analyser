# Decisions

> High-level design choices made by the user. One line each. Implementation detail and agent choices are not recorded here; Entire holds session context. Rules are in CLAUDE.md.

- **2026-11-26 — The engine is a local CLI: JSON in, JSON out.** Runs locally only for now.
- **2026-11-26 — The repo is a monorepo.** It is expected to grow to several workspaces; the engine is the first.
- **2026-11-26 — Toolchain: pnpm, TypeScript 7 (tsgo), oxfmt, oxlint, Node 24, Vitest, Lefthook, Zod.**
- **2026-11-26 — Engine input is a structured format describing a passage of music.** Hand-converted from sheet music for now; where data comes from is out of scope.
- **2026-11-26 — The engine identifies and labels musical features.** Initial scope: key, modes and common scales, chromatic notes, chords labelled within the key (as in jazz charts), time signatures, cadences. More may follow.
- **2026-11-26 — Ambiguity is surfaced, not hidden.** Where an analysis is subjective or ambiguous, the engine presents multiple options, and the user chooses which one is expressed in the output.
- **2026-11-26 — Engine input is MNX, the W3C draft JSON music notation format.** Using an existing format; depart from it only when needed.
- **2026-11-26 — The engine can infer time and key signatures from the notes.**
- **2026-11-26 — Chord symbols are carried in MNX's `_x` extension field.** MNX has no chord symbols of its own.
- **2026-11-26 — Time and key signatures are inferred even when the input gives them.** The engine flags any disagreement.
