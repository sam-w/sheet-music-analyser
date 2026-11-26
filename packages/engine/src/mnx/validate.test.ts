import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseMnx } from "./validate.ts";

// From the MNX spec examples: https://w3c-cg.github.io/mnx/docs/mnx-reference/examples/two-bar-c-major-scale/
const scale = (): Record<string, any> =>
  JSON.parse(
    readFileSync(new URL("../../fixtures/mnx/two-bar-c-major-scale.json", import.meta.url), "utf8"),
  );

const firstEvent = "/parts/0/measures/0/sequences/0/content/0";

describe("parseMnx", () => {
  it("accepts the official two-bar C major scale example", () => {
    expect(parseMnx(scale()).ok).toBe(true);
  });

  it("accepts a document without a time signature", () => {
    const doc = scale();
    delete doc["global"].measures[0].time;
    expect(parseMnx(doc).ok).toBe(true);
  });

  it("accepts chord symbols in an _x extension", () => {
    const doc = scale();
    doc["parts"][0].measures[0]._x = { sma: { harmony: [{ chord: "Cmaj7" }] } };
    expect(parseMnx(doc).ok).toBe(true);
  });

  it("rejects input that is not an object", () => {
    expect(parseMnx([1, 2, 3])).toEqual({
      ok: false,
      issues: [{ path: "", message: "must be object" }],
    });
  });

  it("reports a bad value inside a note with its path and allowed values", () => {
    const doc = scale();
    doc["parts"][0].measures[0].sequences[0].content[0].notes[0].pitch.step = "H";
    expect(parseMnx(doc)).toEqual({
      ok: false,
      issues: [
        {
          path: `${firstEvent}/notes/0/pitch/step`,
          message: "must be one of: A, B, C, D, E, F, G",
        },
      ],
    });
  });

  it("reports a missing property on an event without errors from other content types", () => {
    const doc = scale();
    delete doc["parts"][0].measures[0].sequences[0].content[0].duration;
    expect(parseMnx(doc)).toEqual({
      ok: false,
      issues: [{ path: firstEvent, message: "must have required property 'duration'" }],
    });
  });

  it("reports an unknown content type", () => {
    const doc = scale();
    doc["parts"][0].measures[0].sequences[0].content[0].type = "chord";
    expect(parseMnx(doc)).toEqual({
      ok: false,
      issues: [
        {
          path: `${firstEvent}/type`,
          message: "must be one of: event, grace, tuplet, space, tremolo",
        },
      ],
    });
  });

  it("reports unknown properties by name", () => {
    const doc = scale();
    doc["parts"][0].bogus = 1;
    expect(parseMnx(doc)).toEqual({
      ok: false,
      issues: [{ path: "/parts/0", message: 'unknown property "bogus"' }],
    });
  });
});
