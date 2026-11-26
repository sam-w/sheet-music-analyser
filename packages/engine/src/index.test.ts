import { describe, expect, it } from "vitest";
import { run } from "./index.ts";

describe("run", () => {
  it("echoes valid input", () => {
    expect(run({ hello: "world" })).toEqual({ ok: true, received: { hello: "world" } });
  });

  it("returns issues for invalid input", () => {
    const result = run([1, 2, 3]);
    expect(result.ok).toBe(false);
    expect(result).toMatchObject({ issues: [{ path: "" }] });
  });
});
