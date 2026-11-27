// Cesium'un çalışma zamanında ihtiyaç duyduğu statik dosyaları (Workers, Assets,
// Widgets, ThirdParty) public/cesium klasörüne kopyalar. npm install, npm run dev
// ve npm run build öncesinde otomatik çalışır.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "node_modules", "cesium", "Build", "Cesium");
const target = join(root, "public", "cesium");

if (!existsSync(source)) {
  console.warn("[copy-cesium] node_modules/cesium bulunamadı, önce npm install çalıştırın.");
  process.exit(0);
}

mkdirSync(target, { recursive: true });
for (const dir of ["Workers", "ThirdParty", "Assets", "Widgets"]) {
  cpSync(join(source, dir), join(target, dir), { recursive: true });
}
console.log("[copy-cesium] Cesium statik dosyaları public/cesium klasörüne kopyalandı.");
