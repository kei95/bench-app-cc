import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

const sdsRoot = path.resolve(__dirname, "../sds/src");

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      compositions: path.resolve(sdsRoot, "ui/compositions"),
      data: path.resolve(sdsRoot, "data"),
      hooks: path.resolve(sdsRoot, "ui/hooks"),
      icons: path.resolve(sdsRoot, "ui/icons"),
      images: path.resolve(sdsRoot, "ui/images"),
      layout: path.resolve(sdsRoot, "ui/layout"),
      primitives: path.resolve(sdsRoot, "ui/primitives"),
      utils: path.resolve(sdsRoot, "ui/utils"),
    },
  },
});
