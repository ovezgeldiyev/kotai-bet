import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(() => ({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [react()],
  base: "/", // Adjust base for production and development
  build: {
    outDir: 'dist/', // Ensure the build output goes to 'dist'
    rollupOptions: {
      // optional: if you have assets in public/
      input: 'index.html'
    }
  },
}));