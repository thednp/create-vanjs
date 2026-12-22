import { defineConfig } from "vite-plus";
import vanjs from "vite-plugin-vanjs";

export default defineConfig({
  plugins: [vanjs()],
});
