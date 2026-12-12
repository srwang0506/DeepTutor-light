import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const webRoot = path.dirname(fileURLToPath(import.meta.url));
const compactLocale = createRequire(import.meta.url)("./scripts/compact-locale-loader.cjs");

export default defineConfig({
  plugins: [{
    name: "deeptutor-english-catalog",
    enforce: "pre",
    transform(source, id) {
      const [file, query] = id.split("?");
      if (!file.endsWith("/locales/en/app.json") || !query) return;
      const params = new URLSearchParams(query);
      const part = ["bootstrap", "phrases"].find((name) => params.has(name));
      if (!part) return;
      // Exercise the same two resource bundles as the production build.
      return compactLocale.call({ resourceQuery: `?${part}` }, source)
        .replace("module.exports =", "export default");
    },
  }],
  resolve: {
    alias: {
      "@": webRoot,
    },
  },
  test: {
    environment: "jsdom",
    environmentOptions: {
      jsdom: { url: "http://localhost/" },
    },
    setupFiles: ["./tests/setup/rendered.ts"],
    include: ["tests/**/*.spec.ts", "tests/**/*.spec.tsx"],
    clearMocks: true,
    restoreMocks: true,
  },
});
