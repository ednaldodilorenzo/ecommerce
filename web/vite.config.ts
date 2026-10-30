import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [tailwindcss()],
  build: { assetsInlineLimit: 0, manifest: true },
  server: { allowedHosts: ["terminal.local"] },
});
