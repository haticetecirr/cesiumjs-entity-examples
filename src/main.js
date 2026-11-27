import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import { DISTANCE_DISPLAY, HEIGHT_REFERENCE, SHADOW_MODE } from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.cylinder → CylinderGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/CylinderGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.cylinder",
  description:
    "<code>CylinderGraphics</code>: <code>position</code> merkezli silindir, koni veya kesik koni çizer. " +
    "topRadius = 0 ile koni elde edilir; örneğin bir İHA'nın kamera görüş konisi.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/CylinderGraphics.html#.ConstructorOptions",
});

const cyl = viewer.entities.add({
  name: "Silindir",
  position: offset(0, 0, 200),
  cylinder: {
    show: true,
    length: 400,
    topRadius: 150,
    bottomRadius: 150,
    material: Cesium.Color.ORANGE.withAlpha(0.8),
  },
});
const g = cyl.cylinder;

panel
  .section("Temel", "Uzunluk ve yarıçaplar metre cinsindendir. position silindirin merkezidir.")
  .checkbox("show", true, panel.setter(g, "show", "cylinder"))
  .slider("length", { min: 10, max: 1000, step: 10, value: 400 }, panel.setter(g, "length", "cylinder"))
  .slider("topRadius", { min: 0, max: 400, step: 5, value: 150 }, panel.setter(g, "topRadius", "cylinder"))
  .slider("bottomRadius", { min: 0, max: 400, step: 5, value: 150 }, panel.setter(g, "bottomRadius", "cylinder"))
  .button("Koni (topRadius = 0)", () => {
    g.topRadius = 0;
    panel.log("cylinder.topRadius = 0 → koni");
  })
  .button("Ters koni (bottomRadius = 0)", () => {
    g.topRadius = 150;
    g.bottomRadius = 0;
    panel.log("cylinder.topRadius = 150, bottomRadius = 0 → ters koni (görüş konisi)");
  });

flyHome(viewer, { range: 2200, pitch: -25 });

panel
  .section("Yükseklik referansı", "Merkez 200 m'de. CLAMP_TO_GROUND merkezi yere indirir.")
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "cylinder"));

panel
  .section("Dolgu")
  .checkbox("fill", true, panel.setter(g, "fill", "cylinder"))
  .select("material", surfaceMaterials(Cesium.Color.ORANGE), "Color (yarı saydam)", panel.setter(g, "material", "cylinder"));

panel
  .section("Kenar çizgisi", "numberOfVerticalLines yalnızca outline açıkken görünür.")
  .checkbox("outline", false, panel.setter(g, "outline", "cylinder"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "cylinder"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1'den büyüğü çizilmez" }, panel.setter(g, "outlineWidth", "cylinder"))
  .slider("numberOfVerticalLines", { min: 0, max: 64, value: 16 }, panel.setter(g, "numberOfVerticalLines", "cylinder"));

panel
  .section("Çözünürlük", "slices: çevredeki kenar sayısı. 3 → üçgen prizma, 4 → kare prizma, 128 → pürüzsüz silindir.")
  .slider("slices", { min: 3, max: 128, value: 128 }, panel.setter(g, "slices", "cylinder"));

panel
  .section("Gölge ve görünürlük")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("cylinder.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "cylinder"));

panel.log("Cylinder oluşturuldu. length =", g.length.getValue(), "m");
