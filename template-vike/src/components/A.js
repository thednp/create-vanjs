import van from "vanjs-core";
import { usePageContext } from "../renderer/usePageContext";

/** @typedef {import("../types/types.ts").LinkProps & { children?: import("vanjs-core").ChildDom }} AProps */

/**
 * Internal navigation link for Vike.
 *
 * Unlike @vanjs/router's A, this does not call preventDefault(), allowing
 * Vike to handle client-side navigation (required by Vike 0.5+).
 * @param {AProps} param0
 * @param {...import("vanjs-core").ChildDom} otherChildren
 * @returns {import("vanjs-core").ChildDom}
 */
export const A = ({ href, children, ...rest }, ...otherChildren) => {
  const { a } = van.tags;
  const props = Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined));
  return a(
    {
      ...props,
      href,
      "aria-current": van.derive(() => {
        const { urlPathname = "/" } = usePageContext();
        if (urlPathname === href) return "page";
        if (href !== "/" && urlPathname.startsWith(`${href}/`)) {
          return "location";
        }
        return "";
      }),
    },
    children || otherChildren,
  );
};
