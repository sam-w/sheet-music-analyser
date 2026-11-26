import { Ajv2020, type ErrorObject, type ValidateFunction } from "ajv/dist/2020.js";
import type { Issue } from "../issue.ts";
import type { MNXDocument } from "./mnx.generated.ts";
import mnxSchema from "./mnx-schema.json" with { type: "json" };

export type { MNXDocument } from "./mnx.generated.ts";

export type ParseResult = { ok: true; doc: MNXDocument } | { ok: false; issues: Issue[] };

// `verbose` attaches the failing data and schema to each error, which union handling needs.
// `strictTypes` is off because the official schema has bounds without a `type` (the `marks` properties).
const ajv = new Ajv2020({ allErrors: true, verbose: true, strictTypes: false });
const validateDocument = ajv.compile<MNXDocument>(mnxSchema);
const defs: Record<string, unknown> = mnxSchema.$defs;

/** Validates `input` against the pinned MNX JSON Schema. */
export function parseMnx(input: unknown): ParseResult {
  if (validateDocument(input)) return { ok: true, doc: input };

  const issues = issuesFor(validateDocument, input, "");
  const unique = new Map(issues.map((issue) => [`${issue.path}\n${issue.message}`, issue]));
  return { ok: false, issues: [...unique.values()] };
}

// Ajv reports a failed `anyOf` union by listing every branch's errors, which buries the real
// problem. MNX unions are discriminated by a `type` property (optional on `event`), so each
// failed union is re-validated against only the branch its `type` selects.
function issuesFor(validate: ValidateFunction, data: unknown, basePath: string): Issue[] {
  if (validate(data)) return [];
  const errors = validate.errors ?? [];

  const unionPaths: string[] = [];
  const issues: Issue[] = [];
  const unions = errors
    .filter((error) => error.keyword === "anyOf")
    .toSorted((a, b) => a.instancePath.length - b.instancePath.length);
  for (const union of unions) {
    if (unionPaths.some((path) => isWithin(union.instancePath, path))) continue;
    unionPaths.push(union.instancePath);
    issues.push(...issuesForUnion(union, basePath));
  }

  for (const error of errors) {
    if (unionPaths.some((path) => isWithin(error.instancePath, path))) continue;
    issues.push({ path: basePath + error.instancePath, message: describe(error) });
  }
  return issues;
}

function issuesForUnion(union: ErrorObject, basePath: string): Issue[] {
  const path = basePath + union.instancePath;
  const data: unknown = union.data;
  const branches = Array.isArray(union.schema) ? union.schema.map(branchInfo) : [];
  const instanceType = isRecord(data) ? data["type"] : undefined;

  const chosen = branches.find((branch) =>
    instanceType === undefined ? !branch.typeRequired : branch.typeConst === instanceType,
  );
  const validate = chosen && ajv.getSchema(`${mnxSchema.$id}${chosen.ref}`);
  if (validate) return issuesFor(validate, data, path);

  const allowed = branches.flatMap((branch) => branch.typeConst ?? []).join(", ");
  return instanceType === undefined
    ? [{ path, message: `missing property "type"; must be one of: ${allowed}` }]
    : [{ path: `${path}/type`, message: `must be one of: ${allowed}` }];
}

function branchInfo(branch: unknown): { ref: string; typeConst?: string; typeRequired: boolean } {
  const ref = isRecord(branch) && typeof branch["$ref"] === "string" ? branch["$ref"] : "";
  const def = defs[ref.replace("#/$defs/", "")];
  const typeProperty =
    isRecord(def) && isRecord(def["properties"]) ? def["properties"]["type"] : {};
  const typeConst = isRecord(typeProperty) ? typeProperty["const"] : undefined;
  const required = isRecord(def) && Array.isArray(def["required"]) ? def["required"] : [];
  return {
    ref,
    ...(typeof typeConst === "string" && { typeConst }),
    typeRequired: required.includes("type"),
  };
}

function describe(error: ErrorObject): string {
  const params: Record<string, unknown> = error.params;
  const allowed = params["allowedValues"];
  switch (error.keyword) {
    case "enum":
      if (Array.isArray(allowed)) return `must be one of: ${allowed.join(", ")}`;
      break;
    case "unevaluatedProperties":
      return `unknown property "${String(params["unevaluatedProperty"])}"`;
    case "additionalProperties":
      return `unknown property "${String(params["additionalProperty"])}"`;
  }
  return error.message ?? `failed "${error.keyword}" check`;
}

function isWithin(path: string, parent: string): boolean {
  return path === parent || path.startsWith(`${parent}/`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
