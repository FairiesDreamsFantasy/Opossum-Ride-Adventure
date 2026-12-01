import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  base: "./",
  publicDir: "public",
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"]
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    allowedHosts: true,
    hmr: false
  },
  optimizeDeps: {
    include: [
      "react",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "react-dom",
      "react-dom/client",
      "motion",
      "lucide-react",
      "@google/genai",
      "qrcode"
    ],
    holdUntilCrawlEnd: true
  },
  build: {
    outDir: "dist",
    assetsDir: "Assets",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        entryFileNames: "Assets/[name].js",
        chunkFileNames: "Assets/[name]-[hash].js",
        assetFileNames: "Assets/[name]-[hash].[ext]",
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('src/System/Registry')) {
            return 'registry';
          }
        }
      }
    }
  }
});
