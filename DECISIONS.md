# Decisions

> High-level design choices made by the user. One line each. Implementation detail and agent choices are not recorded here; Entire holds session context. Rules are in CLAUDE.md.

- **2026-11-26 — The engine is a local CLI: JSON in, JSON out.** Runs locally only for now.
- **2026-11-26 — The repo is a monorepo.** It is expected to grow to several workspaces; the engine is the first.
- **2026-11-26 — Toolchain: pnpm, TypeScript 7 (tsgo), oxfmt, oxlint, Node 24, Vitest, Lefthook, Zod.**
