import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: true,
    minify: "esbuild",
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("react-dom") ||
              id.includes("react-router-dom") ||
              id.includes("@tanstack/react-query") ||
              id.includes("/react/")
            ) {
              return "react-vendor";
            }
            if (id.includes("framer-motion") || id.includes("motion")) {
              return "motion-vendor";
            }
            if (
              id.includes("swiper") ||
              id.includes("embla-carousel") ||
              id.includes("react-multi-carousel") ||
              id.includes("react-responsive-carousel")
            ) {
              return "carousel-vendor";
            }
            if (
              id.includes("lucide-react") ||
              id.includes("react-icons") ||
              id.includes("sweetalert2") ||
              id.includes("react-toastify")
            ) {
              return "ui-vendor";
            }
            if (
              id.includes("axios") ||
              id.includes("dompurify") ||
              id.includes("he") ||
              id.includes("jwt-decode")
            ) {
              return "utils-vendor";
            }
          }
        },
      },
    },
  },
});
