import { defineConfig } from "vite";
import riot from "rollup-plugin-riot";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    riot({
      hot: true,
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@components": path.resolve(import.meta.dirname, "src/components"),
      "@services": path.resolve(import.meta.dirname, "src/services"),
    },
  },
});
