import { z } from "zod";
import { EngineInputSchema, type EngineInput } from "./schema.ts";

export { EngineInputSchema, type EngineInput } from "./schema.ts";

export interface EngineIssue {
  path: string;
  message: string;
}

export type EngineResult =
  | { ok: true; received: EngineInput }
  | { ok: false; issues: EngineIssue[] };

/** Pure entry point: JSON value in, JSON value out. No I/O. */
export function run(input: unknown): EngineResult {
  const parsed = EngineInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      issues: parsed.error.issues.map((issue) => ({
        path: z.core.toDotPath(issue.path),
        message: issue.message,
      })),
    };
  }
  return { ok: true, received: parsed.data };
}
