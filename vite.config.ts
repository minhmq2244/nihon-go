import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Ban standalone chay doc lap, khong can buoc build-content cua repo cu.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
