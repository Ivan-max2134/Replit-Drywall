import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const rawPort = process.env.PORT;
const port = rawPort && !Number.isNaN(Number(rawPort)) ? Number(rawPort) : 3000;
const basePath = process.env.BASE_PATH || "/";

function cssPreloadFirst(): import("vite").Plugin {
  return {
    name: "css-preload-first",
    transformIndexHtml: {
      order: "post",
      handler(html: string): string {
        const cssLinks: string[] = [];
        const stripped = html.replace(/<link rel="stylesheet"[^\n]*\n?/g, (m) => {
          cssLinks.push(m.trimEnd());
          return "";
        });
        if (!cssLinks.length) return html;
        const preloads = cssLinks.map((l) =>
          l.replace('rel="stylesheet"', 'rel="preload" as="style"')
        );
        return stripped.replace(
          /(\s*)(<script type="module")/,
          `$1${preloads.join("\n    ")}\n    ${cssLinks.join("\n    ")}\n    $2`
        ).replace(/[ \t]+<\/head>/, "  </head>");
      },
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    cssPreloadFirst(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          runtimeErrorOverlay(),
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            // Core React runtime — always needed immediately
            if (id.includes("/react-dom/") || id.includes("/react/") || id.includes("/wouter/")) {
              return "vendor-react";
            }
            // Framer Motion — lazy-loaded via loadMotionFeatures
            if (id.includes("/framer-motion/")) {
              return "vendor-motion";
            }
            // Radix UI primitives — used across many UI components; group to avoid many small chunks
            if (id.includes("@radix-ui/")) {
              return "vendor-radix";
            }
            // Form stack — only used on the Contact page (lazy-loaded)
            if (
              id.includes("/react-hook-form/") ||
              id.includes("/@hookform/") ||
              id.includes("/zod/")
            ) {
              return "vendor-forms";
            }
            // Google Maps loader — only used on the Contact page
            if (id.includes("@googlemaps/")) {
              return "vendor-maps";
            }
            // TanStack Query — only used on the Contact page via the API client
            if (id.includes("@tanstack/react-query")) {
              return "vendor-query";
            }
            // Remaining shared utilities (helmet, sonner, clsx, etc.)
            if (
              id.includes("/react-helmet-async/") ||
              id.includes("/sonner/") ||
              id.includes("/clsx/") ||
              id.includes("/tailwind-merge/") ||
              id.includes("/class-variance-authority/") ||
              id.includes("/lucide-react/")
            ) {
              return "vendor-utils";
            }
          }
        },
      },
    },
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
