import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "./",
  build: {
    outDir: "docs",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        ej1: resolve(__dirname, "ej1.html"),
        ej2: resolve(__dirname, "ej2.html"),
        ej3: resolve(__dirname, "ej3.html"),
        ej4: resolve(__dirname, "ej4.html"),
        ej5: resolve(__dirname, "ej5.html"),
        ej6: resolve(__dirname, "ej6.html"),
        ej7: resolve(__dirname, "ej7.html"),
        ej8: resolve(__dirname, "ej8.html"),
        ej9: resolve(__dirname, "ej9.html"),
      },
    },
  },
});
