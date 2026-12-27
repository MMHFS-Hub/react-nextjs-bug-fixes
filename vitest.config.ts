import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["bugs/**/*.test.*"],
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
  },
});
