import van from "vanjs-core";

/** @type {import("vanjs-core").State<Partial<import("../types/types.ts").PageContext>>} */
export const CurrentPageContext = van.state({});

export const usePageContext = () => {
  return CurrentPageContext.val;
};

/** @param {import("../types/types.ts").PageContext} newContextVal */
export const setPageContext = (newContextVal) => {
  CurrentPageContext.val = newContextVal;
};
