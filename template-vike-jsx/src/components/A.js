import van from "vanjs-core";
import { usePageContext } from "../renderer/usePageContext";
import { getValue } from "../util/getValue";

/**
 * Internal navigation link for Vike.
 *
 * Unlike @vanjs/router's A, this does not call preventDefault(), allowing
 * Vike to handle client-side navigation (required by Vike 0.5+).
 * @type {JSX.Component<"a">}
 */
export const A = ({ href, children, ...rest } = {}, ...otherChildren) => {
  const { a } = van.tags;
  const props = Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined));
  return a(
    {
      ...props,
      href: /** @type {string} */ (href),
      "aria-current": van.derive(() => {
        const { urlPathname = "/" } = usePageContext();
        /** @type {string} */
        const HREF = String(getValue(href));

        if (urlPathname === HREF) return "page";
        if (HREF !== "/" && urlPathname.startsWith(`${HREF}/`)) {
          return "location";
        }
        return "";
      }),
    },
    /** @type {import("vanjs-core").ChildDom} */ (children || otherChildren),
  );
};
