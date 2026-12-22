/** @typedef {import("vanjs-core").Primitive} Primitive */
/** @typedef {import("vanjs-core").State<Primitive>} State */
/** @typedef {import("vanjs-core").PropValueOrDerived} PropValueOrDerived */
/** @typedef {import("vanjs-core").PropValue} PropValue */

/**
 * @template {PropValueOrDerived} T
 * @param {T | undefined} input
 * @return {PropValue | undefined | null} input
 */
export const getValue = (input) => {
  if (input && typeof input === "object" && "val" in input) return input.val;
  // @ts-expect-error - this is fine
  if (input && typeof input === "function") return input();
  return input;
};
