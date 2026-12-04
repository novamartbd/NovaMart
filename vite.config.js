
import { defineConfig } from "vite";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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
