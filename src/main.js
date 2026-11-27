import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import { DISTANCE_DISPLAY, SHADOW_MODE } from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.wall → WallGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/WallGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.wall",
  description:
    "<code>WallGraphics</code>: bir hat boyunca yerden yukarı doğru dikey bir duvar çizer. " +
    "Varsayılan olarak duvarın üstü noktaların yüksekliği, altı yer seviyesidir. Örnek: geofence (sanal çit).",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/WallGraphics.html#.ConstructorOptions",
});

const PATHS = {
  "Kapalı geofence (300 m)": [
    offset(-1000, -800, 300),
    offset(1000, -800, 300),
    offset(1000, 800, 300),
    offset(-1000, 800, 300),
    offset(-1000, -800, 300),
  ],
  "Açık hat, değişken yükseklik": [
    offset(-1500, 0, 100),
    offset(-500, 400, 400),
    offset(500, -400, 200),
    offset(1500, 0, 600),
  ],
};

const fence = viewer.entities.add({
  name: "Geofence",
  wall: {
    show: true,
    positions: PATHS["Kapalı geofence (300 m)"],
    material: Cesium.Color.RED.withAlpha(0.4),
  },
});
const g = fence.wall;

panel
  .section("Temel", "positions yüksekliği duvarın üst kenarını belirler.")
  .checkbox("show", true, panel.setter(g, "show", "wall"))
  .select("positions", PATHS, "Kapalı geofence (300 m)", (v, k) => {
    g.positions = v;
    // Nokta sayısı değiştiği için yükseklik dizileri sıfırlanır.
    g.minimumHeights = undefined;
    g.maximumHeights = undefined;
    panel.log("wall.positions =", k, `(${v.length} nokta) | min/maximumHeights = undefined`);
  });

flyHome(viewer, { range: 4000, pitch: -30 });

const count = () => g.positions.getValue().length;
panel
  .section(
    "Yükseklik dizileri",
    "Her nokta için bir değer içeren diziler. Verilirse positions yüksekliği yerine duvarın alt/üst kenarı bu değerler olur.",
  )
  .slider("minimumHeights", { min: 0, max: 500, step: 10, value: 0, hint: "tüm noktalar için, 0 = undefined" }, (v) => {
    g.minimumHeights = v ? new Array(count()).fill(v) : undefined;
    panel.log("wall.minimumHeights =", v ? JSON.stringify(g.minimumHeights.getValue()) : "undefined");
  })
  .slider("maximumHeights", { min: 0, max: 1000, step: 10, value: 0, hint: "tüm noktalar için, 0 = undefined" }, (v) => {
    g.maximumHeights = v ? new Array(count()).fill(v) : undefined;
    panel.log("wall.maximumHeights =", v ? JSON.stringify(g.maximumHeights.getValue()) : "undefined");
  })
  .button("Testere dişi maximumHeights", () => {
    g.maximumHeights = Array.from({ length: count() }, (_, i) => (i % 2 ? 600 : 200));
    panel.log("wall.maximumHeights =", JSON.stringify(g.maximumHeights.getValue()));
  });

panel
  .section("Çözünürlük", "Noktalar arasında ara nokta aralığı (radyan). Kısa mesafelerde etkisi azdır.")
  .slider("granularity", { min: 0.001, max: 0.5, step: 0.001, value: 0.017 }, panel.setter(g, "granularity", "wall"));

panel
  .section("Dolgu ve kenar")
  .checkbox("fill", true, panel.setter(g, "fill", "wall"))
  .select("material", surfaceMaterials(Cesium.Color.RED), "Color (yarı saydam)", panel.setter(g, "material", "wall"))
  .checkbox("outline", false, panel.setter(g, "outline", "wall"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "wall"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "wall"));

panel
  .section("Gölge ve görünürlük")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("wall.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "wall"));

panel.log("Wall oluşturuldu. Nokta sayısı:", count());
