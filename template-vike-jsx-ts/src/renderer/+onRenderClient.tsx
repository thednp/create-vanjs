export { onRenderClient };

import { Layout } from "../components/Layout";
import { Layout as LayoutAdmin } from "../components/LayoutAdmin";
import type { PageContextCLIENT } from "../types/types";
import { hydrate } from "@vanjs/client";
import { Header } from "../components/Header";
// import { Footer } from "../components/Footer";
import { setPageContext } from "./usePageContext";
import { applyMeta } from "../util/applyMeta";

const onRenderClient = async (pageContext: PageContextCLIENT) => {
  const { Page } = pageContext;
  const main = document.getElementById("main") as HTMLElement;
  const header = document.getElementById("app-header") as HTMLElement;
  const theme = localStorage.getItem("ui-theme");
  if (theme === "light" || theme === "dark" || theme === "system")
    document.documentElement.dataset.theme = theme;
  // only hydrate if you have interactive/dynamic elements in Footer
  // const footer = document.getElementById("app-footer") as HTMLElement;
  const App = () => {
    setPageContext(pageContext);
    return pageContext.pageId?.includes("/admin") ? (
      <LayoutAdmin pageContext={pageContext}>
        <Page />
      </LayoutAdmin>
    ) : (
      <Layout pageContext={pageContext}>
        <Page />
      </Layout>
    );
  };

  hydrate(header, <Header />);
  hydrate(main, () => <App />);
  // hydrate(footer, <Footer />)

  applyMeta(pageContext);
};
