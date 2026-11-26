import type { Issue } from "./issue.ts";
import { parseMnx, type MNXDocument } from "./mnx/validate.ts";

export type { Issue } from "./issue.ts";
export type { MNXDocument } from "./mnx/validate.ts";

// Placeholder output until the output format is designed.
export type EngineResult = { ok: true; received: MNXDocument } | { ok: false; issues: Issue[] };

/** Pure entry point: an MNX document in, a JSON result out. No I/O. */
export function run(input: unknown): EngineResult {
  const parsed = parseMnx(input);
  if (!parsed.ok) return parsed;
  return { ok: true, received: parsed.doc };
}
