import { globSync } from "node:fs";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: {
      vue: "vue/dist/vue.esm.js",
    },
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      input: globSync(["index.html", "demos/**/*.html"]),
    },
  },
});
