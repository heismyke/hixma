import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import "./index.css";

export { canonicalUrl, prerenderRoutes, seoRoutes } from "./data/seoRoutes";

export function render(url: string) {
  const helmetContext = {} as { helmet?: HelmetServerState | null };
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );

  const { helmet } = helmetContext;

  return {
    html,
    head: [
      helmet?.title.toString(),
      helmet?.meta.toString(),
      helmet?.link.toString(),
    ]
      .filter(Boolean)
      .join("\n    "),
  };
}
