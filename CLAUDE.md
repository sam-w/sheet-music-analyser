# Agent Guidelines

## Project

A music analysis engine (`packages/engine`): it takes a JSON description of a passage of music and returns JSON labelling its features, such as key, scales, chromatic notes, chord functions and cadences. DECISIONS.md holds the user's design choices.

Input is [MNX](https://w3c-cg.github.io/mnx/), validated against the official JSON Schema pinned at `packages/engine/src/mnx/mnx-schema.json`. Never edit that file or `mnx.generated.ts` by hand, and only update them when the user asks (`pnpm --filter @sheet-music-analyser/engine mnx:update`).

## Analysis features

- Never implement a new analysis type, or widen the scope of an existing one, without the user's approval. Suggesting them is welcome.
- Music analysis is often ambiguous. When more than one reading is reasonable, return all of them as options rather than silently picking one.

## STATUS.md and DECISIONS.md

Both files exist so a human returning after time away can restore their context quickly. Read both before starting a task.

**STATUS.md is a snapshot of now, not a log.** It answers only "what is being worked on, and what's next?"

- Update it when you start a task (add your line to In progress), when the plan changes, and when you finish (remove your In progress line, add one line to Recently done).
- Edit in place. Replace or delete stale lines; never append history. Keep Next and Recently done to 5 items each, and the whole file under ~40 lines.
- Never put rationale, investigation notes, step-by-step progress or explanations in it. Rationale goes in DECISIONS.md; detail goes in code, commits or PRs.
- Other sessions may be working at the same time. Only edit your own In progress line.

**DECISIONS.md records high-level design choices made by the user**, such as scope, architecture, data formats and workflow.

- Only add an entry when the user makes a high-level design choice. Never record choices you made yourself, implementation detail or tooling configuration. Entire already holds that context.
- One line per entry: the date and the choice, plus the user's reason if they gave one.
- If you're unsure whether something qualifies, ask the user.
- Never edit or delete old entries. If a decision is reversed, add a new entry and mark the old one `(superseded YYYY-MM-DD)`.

## Comments

Never reference the state of code before a change (e.g. "previously this was X", "this fixes issue Y"). If historical context is genuinely necessary to understand a constraint, add a `// TODO: link to PR for context` comment and remind the human to fill it in.

Most comments go stale. Review what you've written to ensure a good balance between brevity and future usefulness.

## Implementation tasks

For any implementation task, always create a TODO list. Always include these as the final steps:

1. Review comments as per Claude guidelines
2. Update STATUS.md, and DECISIONS.md if the user made a design decision

## Fixing defects

When working on a defect, always create a TODO list with these items before starting:

1. Understand the issue
2. Write a reproducing test
3. Run the test — confirm it fails
4. Fix the issue
5. Run the test — confirm it passes
6. Review comments as per Claude guidelines
7. Update STATUS.md, and DECISIONS.md if the user made a design decision

Do not skip straight to fixing — the failing test is the proof that you understood the problem correctly, and re-running after the fix is the proof that it is resolved.

## Testing

### Integration tests

Integration tests assert the full output of an engine call for a given input. They are the user's main way of assessing the engine, so:

- Every analysis feature needs at least one integration test.
- Never change an integration test's expected output without the user's approval. If a change alters expected output, show the user the difference and ask.

### Unit tests

Unit tests cover the correctness of individual parts.

Never write an expected value as an inline calculation expression (e.g. `100 * 10`). Precompute the literal and put the calculation in a comment.

```ts
// wrong
expect(value).toBeCloseTo(100 * 10, 3);

// correct
expect(value).toBeCloseTo(1000, 3); // 100 apples x 1.0 pears x 10 oranges
```

## Checks

Edited files are formatted and linted automatically at the end of each turn; fix any errors the hook reports.
Typecheck and tests do not run automatically. Before finishing a task, run `pnpm check`
(or `pnpm typecheck` / `pnpm test <path>` individually).

## Improving these guidelines

When a user expresses dissatisfaction with an output or approach, consider whether the root cause is a missing or unclear guideline. If so, propose a concrete addition or change to the guidelines and ask the user whether they want to add it.

## Git

Git write operations (commit, push, add, checkout, merge, rebase, etc.) are performed by humans. Read-only commands (`git log`, `git diff`, `git status`, `git show`, etc.) are fine.
