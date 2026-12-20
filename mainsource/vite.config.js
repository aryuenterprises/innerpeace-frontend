import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: true,
    minify: "esbuild",
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            // Keep React + React-dependent UI/context libraries together to prevent
            // circular chunk evaluation errors (e.g. undefined createContext)
            if (
              id.includes("axios") ||
              id.includes("dompurify") ||
              id.includes("he") ||
              id.includes("jwt-decode") ||
              id.includes("sweetalert2")
            ) {
              return "utils-vendor";
            }
            if (id.includes("swiper")) {
              return "swiper-vendor";
            }
          }
        },
      },
    },
  },
});
