/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Dedicated Offline Distribution Vite Configuration
 * Emits a classic non-module IIFE bundle into dist-offline/ with zero CORS/file://
 * errors, zero undefined process/global references, zero ads, and relative ./Assets paths.
 */

import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "fs";
import path from "path";

function offlineClassicHtmlPlugin(): Plugin {
  return {
    name: "opossum-offline-classic-html",
    enforce: "post",
    transformIndexHtml(html) {
      const targetLiteral = JSON.stringify(process.env.VITE_DISTRO_TARGET || "offline-html");
      const bootstrapTag = `<script>window.__OPOSSUM_OFFLINE_DISTRO__=true;window.__OPOSSUM_DISTRO_TARGET__=${targetLiteral};</script>`;
      return html
        // Convert ES module scripts into classic deferred scripts so file:// works with zero CORS blocks
        .replace(/<script\s+type="module"\s+crossorigin\s+src="([^"]+)"><\/script>/gi, '<script defer src="$1"></script>')
        .replace(/<script\s+type="module"\s+src="([^"]+)"><\/script>/gi, '<script defer src="$1"></script>')
        // Remove crossorigin attributes on stylesheets/preloads that browsers reject under file://
        .replace(/\s+crossorigin(?:="[^"]*")?/gi, "")
        // Remove modulepreload hints that are unused in classic IIFE mode
        .replace(/<link\s+rel="modulepreload"[^>]*>\s*/gi, "")
        // Ensure favicon uses relative ./ path
        .replace(/href="\/vite\.svg"/gi, 'href="./vite.svg"')
        // Guarantee offline distro runtime flags before the deferred game bundle executes
        .replace(/<head>/i, `<head>\n    ${bootstrapTag}`);
    },
    closeBundle() {
      const outDir = path.resolve("dist-offline");
      if (!fs.existsSync(outDir)) return;

      // Copy public/Assets/Web_Assembly if available for local HTTP / Electron / AppImage runtimes
      const wasmSrc = path.resolve("public/Assets/Web_Assembly/index.wasm");
      const wasmDest = path.resolve(outDir, "Assets/Web_Assembly/index.wasm");
      if (fs.existsSync(wasmSrc)) {
        fs.mkdirSync(path.dirname(wasmDest), { recursive: true });
        fs.copyFileSync(wasmSrc, wasmDest);
      }

      // Copy LICENSE and VERSION.txt for GPLv3 compliance on every physical & offline medium
      for (const metaFile of ["LICENSE", "VERSION.txt"]) {
        const src = path.resolve(metaFile);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.resolve(outDir, metaFile));
        }
      }

      // Remove any stray .zip shadow archives inside dist-offline
      for (const entry of fs.readdirSync(outDir)) {
        if (entry.endsWith(".zip")) {
          fs.rmSync(path.join(outDir, entry), { force: true });
        }
      }
    }
  };
}

const distroTarget = process.env.VITE_DISTRO_TARGET || "offline-html";

export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [react(), tailwindcss(), offlineClassicHtmlPlugin()],
  resolve: {
    dedupe: ["react", "react-dom"]
  },
  define: {
    "import.meta.env.VITE_OFFLINE_DISTRO": JSON.stringify("true"),
    "import.meta.env.VITE_DISTRO_TARGET": JSON.stringify(distroTarget),
    "process.env.NODE_ENV": JSON.stringify("production"),
    "process.env.VITE_OFFLINE_DISTRO": JSON.stringify("true"),
    "process.env.VITE_DISTRO_TARGET": JSON.stringify(distroTarget)
  },
  build: {
    outDir: "dist-offline",
    assetsDir: "Assets",
    emptyOutDir: true,
    target: "es2020",
    cssCodeSplit: false,
    modulePreload: false,
    chunkSizeWarningLimit: 6000,
    rollupOptions: {
      output: {
        format: "iife",
        name: "OpossumRideAdventureOffline",
        inlineDynamicImports: true,
        entryFileNames: "Assets/JS/index.js",
        assetFileNames: (assetInfo) => {
          const assetName = (assetInfo.names && assetInfo.names[0]) || assetInfo.name || "";
          if (/\.css$/i.test(assetName)) {
            return "Assets/CSS/index.css";
          }
          if (/\.(png|jpe?g|gif|svg|webp|ico|avif)$/i.test(assetName)) {
            return "Assets/Images/[name].[ext]";
          }
          if (/\.(mp3|wav|ogg|m4a|flac)$/i.test(assetName)) {
            return "Assets/Audio/[name].[ext]";
          }
          if (/\.(woff2?|ttf|otf|eot)$/i.test(assetName)) {
            return "Assets/Fonts/[name].[ext]";
          }
          return "Assets/[name].[ext]";
        }
      }
    }
  }
});
