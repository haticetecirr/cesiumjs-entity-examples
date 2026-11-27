import { defineConfig } from "vite";

// Cesium, Workers/Assets gibi statik dosyaları bu adresten yükler.
// Dosyalar scripts/copy-cesium.mjs ile public/cesium klasörüne kopyalanır.
const cesiumBaseUrl = "cesium";

export default defineConfig({
  base: "./",
  define: {
    CESIUM_BASE_URL: JSON.stringify(`./${cesiumBaseUrl}/`),
  },
  server: { port: 5173, open: true },
});
