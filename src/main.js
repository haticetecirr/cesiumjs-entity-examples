import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import { DISTANCE_DISPLAY, SHADOW_MODE } from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.plane → PlaneGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/PlaneGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.plane",
  description:
    "<code>PlaneGraphics</code>: entity'nin <code>position</code> noktasında, yerel doğu-kuzey-yukarı eksenlerine göre " +
    "tanımlanan sonlu bir düzlem (dikdörtgen levha) çizer. Örnek: bir pano veya kesit düzlemi.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/PlaneGraphics.html#.ConstructorOptions",
});

// Plane(normal, distance): normal düzlemin baktığı yön, distance orijinden (position) kayma (metre).
const PLANES = {
  "Dikey, doğuya bakan (UNIT_X, 0)": new Cesium.Plane(Cesium.Cartesian3.UNIT_X, 0),
  "Dikey, kuzeye bakan (UNIT_Y, 0)": new Cesium.Plane(Cesium.Cartesian3.UNIT_Y, 0),
  "Yatay, yukarı bakan (UNIT_Z, 0)": new Cesium.Plane(Cesium.Cartesian3.UNIT_Z, 0),
  "Dikey, 200 m kaydırılmış (UNIT_X, -200)": new Cesium.Plane(Cesium.Cartesian3.UNIT_X, -200),
  "Eğik (1, 0, 1)": new Cesium.Plane(Cesium.Cartesian3.normalize(new Cesium.Cartesian3(1, 0, 1), new Cesium.Cartesian3()), 0),
};

const dims = { x: 600, y: 400 };
const board = viewer.entities.add({
  name: "Düzlem",
  position: offset(0, 0, 250),
  plane: {
    show: true,
    plane: PLANES["Dikey, kuzeye bakan (UNIT_Y, 0)"],
    dimensions: new Cesium.Cartesian2(dims.x, dims.y),
    material: Cesium.Color.LIGHTSKYBLUE.withAlpha(0.8),
  },
});
const g = board.plane;

// position'ı gösteren işaret.
viewer.entities.add({ position: offset(0, 0, 250), point: { pixelSize: 10, color: Cesium.Color.RED } });

const setDims = () => {
  g.dimensions = new Cesium.Cartesian2(dims.x, dims.y);
  panel.log("plane.dimensions =", `Cartesian2(${dims.x}, ${dims.y})`);
};

panel
  .section("Temel", "Kırmızı nokta entity'nin position değeridir.")
  .checkbox("show", true, panel.setter(g, "show", "plane"))
  .select("plane", PLANES, "Dikey, kuzeye bakan (UNIT_Y, 0)", panel.setter(g, "plane", "plane"), "Plane(normal, distance)")
  .slider("dimensions.x", { min: 50, max: 1500, step: 10, value: dims.x, hint: "metre" }, (v) => { dims.x = v; setDims(); })
  .slider("dimensions.y", { min: 50, max: 1500, step: 10, value: dims.y, hint: "metre" }, (v) => { dims.y = v; setDims(); });

flyHome(viewer, { range: 2500, pitch: -25, heading: 20 });

panel
  .section("Dolgu ve kenar")
  .checkbox("fill", true, panel.setter(g, "fill", "plane"))
  .select("material", surfaceMaterials(Cesium.Color.LIGHTSKYBLUE), "Color (düz renk)", panel.setter(g, "material", "plane"))
  .checkbox("outline", false, panel.setter(g, "outline", "plane"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "plane"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "plane"));

panel
  .section("Gölge ve görünürlük")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("plane.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "plane"));

panel.log("Plane oluşturuldu. normal =", g.plane.getValue().normal, "distance =", g.plane.getValue().distance);
