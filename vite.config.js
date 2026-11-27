import { defineConfig } from "vite";

// Cesium, Workers/Assets gibi statik dosyaları bu adresten yükler.
// Dosyalar scripts/copy-cesium.mjs ile public/cesium klasörüne kopyalanır.
const cesiumBaseUrl = "cesium";

export default defineConfig({
  base: "./",
  define: {
    // Sayfanın adresine göre çözülür; böylece hem `npm run dev` hem de alt
    // klasörde yayınlanan `npm run build` çıktısı doğru adresi kullanır.
    CESIUM_BASE_URL: `new URL("./${cesiumBaseUrl}/", document.baseURI).href`,
  },
  server: { port: 5173, open: true },
});
