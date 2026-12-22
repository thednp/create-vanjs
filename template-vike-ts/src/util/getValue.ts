import type { PropValueOrDerived, Primitive, PropValue } from "vanjs-core";

export const getValue = <T extends PropValueOrDerived>(input: T): PropValue => {
  if (input && typeof input === "object" && "val" in input) return input.val;
  if (input && typeof input === "function") return (input as () => Primitive)();
  return input;
};
