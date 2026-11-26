# Agent Guidelines

## Comments

Never reference the state of code before a change (e.g. "previously this was X", "this fixes issue Y"). If historical context is genuinely necessary to understand a constraint, add a `// TODO: link to PR for context` comment and remind the human to fill it in.

Most comments go stale. Review what you've written to ensure a good balance between brevity and future usefulness.

## Implementation tasks

For any implementation task, always create a TODO list. Always include this as the final step:

1. Review comments as per Claude guidelines

## Fixing defects

When working on a defect, always create a TODO list with these items before starting:

1. Understand the issue
2. Write a reproducing test
3. Run the test — confirm it fails
4. Fix the issue
5. Run the test — confirm it passes
6. Review comments as per Claude guidelines

Do not skip straight to fixing — the failing test is the proof that you understood the problem correctly, and re-running after the fix is the proof that it is resolved.

## Testing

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
