import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { run } from "./index.ts";

const scale: unknown = JSON.parse(
  readFileSync(new URL("../fixtures/mnx/two-bar-c-major-scale.json", import.meta.url), "utf8"),
);

describe("run", () => {
  it("accepts a valid MNX document", () => {
    expect(run(scale)).toEqual({ ok: true, received: scale });
  });

  it("returns issues for invalid input", () => {
    expect(run({})).toEqual({
      ok: false,
      issues: [
        { path: "", message: "must have required property 'global'" },
        { path: "", message: "must have required property 'mnx'" },
        { path: "", message: "must have required property 'parts'" },
      ],
    });
  });
});
