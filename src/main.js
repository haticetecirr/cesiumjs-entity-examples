import * as Cesium from "cesium";
import { createViewer, createPanel } from "./common/index.js";

// Entity.tileset → Cesium3DTilesetGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/Cesium3DTilesetGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.tileset",
  description:
    "<code>Cesium3DTilesetGraphics</code>: bir 3D Tiles veri setini (binalar, nokta bulutu, fotogrametri) entity olarak yükler. " +
    "Örnekte CesiumJS test verisindeki küçük bir bina tileset'i (Philadelphia yakını) kullanılıyor.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Cesium3DTilesetGraphics.html#.ConstructorOptions",
});

const URIS = {
  "Yerel örnek (tilesets/sample)": "tilesets/sample/tileset.json",
  "Aynı örnek, uzak URL (GitHub)":
    "https://raw.githubusercontent.com/CesiumGS/cesium/main/Specs/Data/Cesium3DTiles/Tilesets/Tileset/tileset.json",
};
if (import.meta.env.VITE_CESIUM_ION_TOKEN) {
  // Token varsa Cesium OSM Buildings (ion asset 96188) da denenebilir.
  URIS["Cesium OSM Buildings (ion 96188)"] = () => Cesium.IonResource.fromAssetId(96188);
}

const buildings = viewer.entities.add({
  name: "Bina tileset'i",
  tileset: {
    show: true,
    uri: URIS["Yerel örnek (tilesets/sample)"],
  },
});
const g = buildings.tileset;

panel
  .section("Temel", "uri: tileset.json adresi (URL, yerel yol veya IonResource).")
  .checkbox("show", true, panel.setter(g, "show", "tileset"))
  .select("uri", URIS, "Yerel örnek (tilesets/sample)", async (v, k) => {
    g.uri = await v;
    panel.log("tileset.uri =", k);
    // Eski tileset'in kaldırılıp yenisinin oluşması için bir kare bekle.
    setTimeout(flyToTileset, 500);
  });

// Entity'nin arkasındaki Cesium3DTileset nesnesini bulmak için yardımcı.
function findTileset() {
  const list = viewer.scene.primitives;
  for (let i = 0; i < list.length; i++) {
    const p = list.get(i);
    const candidates = p instanceof Cesium.PrimitiveCollection ? [...Array(p.length).keys()].map((j) => p.get(j)) : [p];
    // Yok edilmiş (uri değişince kaldırılan) veya henüz kökü yüklenmemiş tileset'leri atla.
    const t = candidates.find((c) => c instanceof Cesium.Cesium3DTileset && !c.isDestroyed() && c.root);
    if (t) return t;
  }
  return undefined;
}

async function flyToTileset() {
  // Tileset yüklenene kadar kısa aralıklarla dene.
  for (let i = 0; i < 50; i++) {
    const t = findTileset();
    if (t) {
      await viewer.zoomTo(t, new Cesium.HeadingPitchRange(0.5, -0.5, 700));
      return t;
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  panel.log("Tileset bulunamadı (yüklenemedi).");
  return undefined;
}

flyToTileset().then((t) => {
  if (!t) return;
  panel.log("Tileset yüklendi. asset.version =", t.asset.version, "| tilesetVersion =", t.asset.tilesetVersion);
});

let loaded = 0;
panel
  .section(
    "Detay seviyesi (LOD)",
    "maximumScreenSpaceError: kabul edilen en büyük ekran hatası (piksel). Küçük değer daha detaylı (alt) tile'ları yükler, " +
      "büyük değer kaba (üst) tile ile yetinir. Bu tileset'te 1 ana + 4 alt tile var.",
  )
  .slider("maximumScreenSpaceError", { min: 1, max: 256, step: 1, value: 16, hint: "piksel, varsayılan 16" }, (v) => {
    g.maximumScreenSpaceError = v;
    loaded = 0;
    panel.log("tileset.maximumScreenSpaceError =", v);
  })
  .checkbox(
    "debugShowBoundingVolume",
    false,
    (v) => {
      const t = findTileset();
      if (t) t.debugShowBoundingVolume = v;
      panel.log("(yardımcı) Cesium3DTileset.debugShowBoundingVolume =", v);
    },
    "Entity seçeneği değil, tile sınırlarını gösterir",
  )
  .button("Çizilen tile sayısını yazdır", () => {
    const t = findTileset();
    if (!t) return;
    panel.log(
      "Seçilen (çizilen) tile:",
      t.statistics.selected,
      "| bellekteki tile içeriği:",
      t.statistics.numberOfTilesWithContentReady,
      "| yeni yüklenen:",
      loaded,
    );
  });

// Yüklenen her tile'ı Çıktı kutusuna yaz.
// uri değiştiğinde yeni bir tileset oluştuğu için kontrol sürekli yapılır.
setInterval(() => {
  const t = findTileset();
  if (!t || t.__hooked) return;
  t.__hooked = true;
  t.tileLoad.addEventListener((tile) => {
    loaded++;
    panel.log("tileLoad:", tile.content.url.split("/").pop().split("?")[0]);
  });
}, 200);
