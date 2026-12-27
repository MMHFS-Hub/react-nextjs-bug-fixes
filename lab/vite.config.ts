import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const path = (name: string) => fileURLToPath(new URL(name, import.meta.url));

export default defineConfig({
  root: path("."),
  base: "./",
  plugins: [react()],
  server: { fs: { allow: [".."] } },
  // The development version of React explains its errors in full sentences.
  define: { "process.env.NODE_ENV": JSON.stringify("development") },
  build: {
    target: "es2023",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
    rolldownOptions: { input: [path("index.html"), path("app.html")] },
  },
});
