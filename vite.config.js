import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  publicDir: false,

  build: {
    outDir: "dist",
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: resolve(__dirname, "public/index.html"),
        admin: resolve(__dirname, "public/admin.html"),
        dashboard: resolve(__dirname, "public/dashboard.html")
      }
    }
  }
});