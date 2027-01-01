import { renderToString } from "react-dom/server";
import App from "./App";
import { jsonLd } from "./seo";

export function render() {
  return renderToString(<App />);
}

export { jsonLd };
