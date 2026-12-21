import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// DAYMARK is deployed from the /daymark/ path on GitHub Pages.
export default defineConfig({
  base: "/daymark/",
  plugins: [react()],
});
