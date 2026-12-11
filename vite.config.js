import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base keeps asset paths working on GitHub Pages project sites
// (https://<user>.github.io/<repo>/) and on localhost.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
