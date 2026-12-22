import van from "vanjs-core";
import type { ChildDom } from "vanjs-core";
import { usePageContext } from "../renderer/usePageContext";
import { getValue } from "../util/getValue";

/**
 * Internal navigation link for Vike.
 *
 * Unlike @vanjs/router's A, this does not call preventDefault(), allowing
 * Vike to handle client-side navigation (required by Vike 0.5+).
 */
export const A: JSX.Component<"a"> = ({ href, children, ...rest } = {}) => {
  const { a } = van.tags;
  const props = Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined));
  return a(
    {
      ...props,
      href: href as string,
      "aria-current": van.derive(() => {
        const { urlPathname = "/" } = usePageContext();
        const HREF = getValue(href as string) as string;
        if (urlPathname === HREF) return "page";
        if (HREF !== "/" && urlPathname.startsWith(`${HREF}/`)) {
          return "location";
        }
        return "";
      }),
    },
    children as ChildDom,
  );
};
