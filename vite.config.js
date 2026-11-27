import { defineConfig } from "vite";

// Cesium, Workers/Assets gibi statik dosyaları window.CESIUM_BASE_URL adresinden
// yükler. Bu adres index.html içinde ayarlanır; dosyalar scripts/copy-cesium.mjs
// ile public/cesium klasörüne kopyalanır.
export default defineConfig({
  // Göreli yollar: derleme çıktısı (dist) alt klasörde yayınlansa da çalışır.
  base: "./",
  server: { port: 5173, open: true },
});
