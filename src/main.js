import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import { CORNER_TYPE, DISTANCE_DISPLAY, SHADOW_MODE } from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.polylineVolume → PolylineVolumeGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/PolylineVolumeGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.polylineVolume",
  description:
    "<code>PolylineVolumeGraphics</code>: 2B bir kesit şeklini (<code>shape</code>) bir hat (<code>positions</code>) boyunca " +
    "süpürerek boru, tünel, kiriş gibi hacimler oluşturur. Şekil metre cinsindendir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/PolylineVolumeGraphics.html#.ConstructorOptions",
});

function circle(radius, n = 24) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return new Cesium.Cartesian2(radius * Math.cos(a), radius * Math.sin(a));
  });
}
function star(outer, inner, arms = 5) {
  return Array.from({ length: arms * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (i / (arms * 2)) * Math.PI * 2;
    return new Cesium.Cartesian2(r * Math.cos(a), r * Math.sin(a));
  });
}
const SHAPES = {
  "Daire (r = 60 m)": circle(60),
  "Kare (120 m)": [
    new Cesium.Cartesian2(-60, -60),
    new Cesium.Cartesian2(60, -60),
    new Cesium.Cartesian2(60, 60),
    new Cesium.Cartesian2(-60, 60),
  ],
  "Yıldız": star(90, 40),
  "Üçgen": [new Cesium.Cartesian2(-70, -50), new Cesium.Cartesian2(70, -50), new Cesium.Cartesian2(0, 70)],
};

const PATHS = {
  "Kıvrımlı boru hattı": [
    offset(-1500, -500, 200),
    offset(-500, 500, 200),
    offset(500, -500, 200),
    offset(1500, 500, 200),
  ],
  "Düz hat": [offset(-1500, 0, 200), offset(1500, 0, 200)],
};

const pipe = viewer.entities.add({
  name: "Boru hattı",
  polylineVolume: {
    show: true,
    positions: PATHS["Kıvrımlı boru hattı"],
    shape: SHAPES["Daire (r = 60 m)"],
    material: Cesium.Color.STEELBLUE,
  },
});
const g = pipe.polylineVolume;

panel
  .section("Temel")
  .checkbox("show", true, panel.setter(g, "show", "polylineVolume"))
  .select("positions", PATHS, "Kıvrımlı boru hattı", panel.setter(g, "positions", "polylineVolume"))
  .select("shape", SHAPES, "Daire (r = 60 m)", panel.setter(g, "shape", "polylineVolume"), "Cartesian2[] kesit");

flyHome(viewer, { range: 4000, pitch: -30 });

panel
  .section("Köşeler ve çözünürlük", "cornerType hattın kırıldığı noktalardaki biçimi belirler.")
  .select("cornerType", CORNER_TYPE, "ROUNDED", panel.setter(g, "cornerType", "polylineVolume"))
  .slider("granularity", { min: 0.001, max: 0.5, step: 0.001, value: 0.017, hint: "radyan" }, panel.setter(g, "granularity", "polylineVolume"));

panel
  .section("Dolgu ve kenar")
  .checkbox("fill", true, panel.setter(g, "fill", "polylineVolume"))
  .select("material", surfaceMaterials(Cesium.Color.STEELBLUE), "Color (düz renk)", panel.setter(g, "material", "polylineVolume"))
  .checkbox("outline", false, panel.setter(g, "outline", "polylineVolume"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "polylineVolume"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "polylineVolume"));

panel
  .section("Gölge ve görünürlük")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("polylineVolume.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "polylineVolume"));

panel.log("PolylineVolume oluşturuldu. Kesit köşe sayısı:", g.shape.getValue().length);
