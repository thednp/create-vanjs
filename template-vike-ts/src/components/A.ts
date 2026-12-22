import van from "vanjs-core";
import type { ChildDom } from "vanjs-core";
import type { LinkProps } from "../types/types";
import { usePageContext } from "../renderer/usePageContext";
import { getValue } from "../util/getValue";

type AProps = LinkProps & { children?: ChildDom };

/**
 * Internal navigation link for Vike.
 *
 * Unlike @vanjs/router's A, this does not call preventDefault(), allowing
 * Vike to handle client-side navigation (required by Vike 0.5+).
 */
export const A = ({ href, children, ...rest }: AProps, ...otherChildren: ChildDom[]): ChildDom => {
  const { a } = van.tags;
  const props = Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined));
  return a(
    {
      ...props,
      href,
      "aria-current": van.derive(() => {
        const { urlPathname = "/" } = usePageContext();
        const HREF = getValue(href) as string;

        if (urlPathname === HREF) return "page";
        if (HREF !== "/" && urlPathname.startsWith(`${HREF}/`)) {
          return "location";
        }
        return "";
      }),
    },
    children || otherChildren,
  );
};
