#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { text } from "node:stream/consumers";
import { run, type EngineResult } from "./index.ts";

// Usage: sma-engine [input.json]   (reads stdin when no file is given)
// Always writes a JSON result to stdout. Exit code 1 when `ok` is false.
async function main(): Promise<EngineResult> {
  const path = process.argv[2];
  const raw = path ? await readFile(path, "utf8") : await text(process.stdin);

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, issues: [{ path: "", message: `Invalid JSON: ${message}` }] };
  }
  return run(input);
}

const result = await main();
process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
if (!result.ok) process.exitCode = 1;
