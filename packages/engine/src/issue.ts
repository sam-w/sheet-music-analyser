/** A problem with the engine's input. `path` is a JSON Pointer into the input ("" for the root). */
export interface Issue {
  path: string;
  message: string;
}
