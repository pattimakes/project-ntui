import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import { docsPages } from "./src/docsPages.mjs";

// Static hosts such as GitHub Pages need a file for each direct route.
function staticRouteEntries() {
  return {
    name: "static-route-entries",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset") {
        this.error("The build did not generate index.html.");
      }

      const routes = ["docs", ...docsPages.map(({ path }) => `docs/${path}`)];
      for (const route of routes) {
        this.emitFile({
          type: "asset",
          fileName: `${route}/index.html`,
          source: index.source,
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), svgr(), staticRouteEntries()],
  build: {
    outDir: "build",
  },
});
