import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [tailwindcss()],
  build: { assetsInlineLimit: 0, manifest: true },
  server: { 
    allowedHosts: ["terminal.local"] ,
    proxy: {
      "/api": {
        // Inside Docker, localhost is the web container itself; compose sets this to the gateway service.
        target: process.env.API_PROXY_TARGET ?? "http://api-gateway:8080",
        changeOrigin: true,
        secure: false,
        // No rewrite: the gateway routes on /api/catalog/** and /api/customer/**.
      },
    },
  },
});
