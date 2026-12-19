import { defineConfig } from "vite";

export default defineConfig({
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  esbuild: {
    jsx: "automatic",
  },
  build: {
    outDir: "static/build",
    emptyOutDir: true,
    lib: {
      entry: "static/react/main.jsx",
      formats: ["es"],
      fileName: "app",
    },
    rollupOptions: {
      output: {
        assetFileNames: "app.[ext]",
        inlineDynamicImports: true,
      },
    },
  },
});
