import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  compressHTML: true,
  devToolbar: { enabled: false },
  site: "https://zoidberg.tech",
  vite: {
    plugins: [tailwindcss()],
  },
});
