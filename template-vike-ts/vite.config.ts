import { defineConfig } from "vite";
import vike from "vike/plugin";
import vanjs from "vite-plugin-vanjs";
import svg from "vite-vanjs-svg";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  plugins: [vanjs(), vike(), svg(), tailwind()],
});
