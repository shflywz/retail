import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [
    laravel({
      input: "resources/js/app.jsx",
      refresh: true,
    }),
    react(),
  ],

  resolve: {
    alias: {
      // jQuery alias tidak perlu kalau tidak pakai lagi
      // jquery: path.resolve(__dirname, "node_modules/jquery/dist/jquery.min.js"),
    },
  },

  optimizeDeps: {
    // Hapus jquery & select2 karena sudah tidak pakai
    // include: ["jquery", "select2"],
  },

  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
});
