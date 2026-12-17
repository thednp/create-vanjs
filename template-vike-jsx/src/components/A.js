import van from "vanjs-core";
import { usePageContext } from "../renderer/usePageContext";

/**
 * Internal navigation link for Vike.
 *
 * Unlike @vanjs/router's A, this does not call preventDefault(), allowing
 * Vike to handle client-side navigation (required by Vike 0.5+).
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
