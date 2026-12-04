
import { defineConfig } from "vite";
import { resolve } from "node:path";

const root = process.cwd();

export default defineConfig({
  root: resolve(root, "public"),
  publicDir: false,

  build: {
    outDir: resolve(root, "dist"),
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: resolve(root, "public/index.html"),
        admin: resolve(root, "public/admin.html")
      }
    }
  }
});
