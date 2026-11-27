import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import { DISTANCE_DISPLAY, HEIGHT_REFERENCE, SHADOW_MODE } from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.ellipsoid → EllipsoidGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/EllipsoidGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.ellipsoid",
  description:
    "<code>EllipsoidGraphics</code>: <code>position</code> merkezli elipsoit/küre çizer. " +
    "Kesme açıları (clock/cone) ile kubbe, dilim veya radar kapsama alanı gibi şekiller elde edilir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/EllipsoidGraphics.html#.ConstructorOptions",
});

const radii = { x: 300, y: 300, z: 300 };
const e = viewer.entities.add({
  name: "Radar kapsama alanı",
  position: offset(0, 0, 0),
  ellipsoid: {
    show: true,
    radii: new Cesium.Cartesian3(radii.x, radii.y, radii.z),
    material: Cesium.Color.CYAN.withAlpha(0.5),
  },
});
const g = e.ellipsoid;

const setRadii = () => {
  g.radii = new Cesium.Cartesian3(radii.x, radii.y, radii.z);
  panel.log("ellipsoid.radii =", `Cartesian3(${radii.x}, ${radii.y}, ${radii.z})`);
};

panel
  .section("Temel", "radii: x, y, z eksenlerindeki yarıçaplar (metre). Üçü eşitse küre olur.")
  .checkbox("show", true, panel.setter(g, "show", "ellipsoid"))
  .slider("radii.x", { min: 20, max: 800, step: 10, value: 300 }, (v) => { radii.x = v; setRadii(); })
  .slider("radii.y", { min: 20, max: 800, step: 10, value: 300 }, (v) => { radii.y = v; setRadii(); })
  .slider("radii.z", { min: 20, max: 800, step: 10, value: 300 }, (v) => { radii.z = v; setRadii(); });

flyHome(viewer, { range: 2200, pitch: -25 });

panel
  .section("İç yarıçap", "innerRadii verilirse elipsoit içi boş bir kabuğa dönüşür (kesme açılarıyla birlikte görünür).")
  .slider("innerRadii", { min: 0, max: 280, step: 10, value: 0, hint: "0 = undefined, üç eksen eşit" }, (v) => {
    g.innerRadii = v ? new Cesium.Cartesian3(v, v, v) : undefined;
    panel.log("ellipsoid.innerRadii =", v ? `Cartesian3(${v}, ${v}, ${v})` : "undefined");
  });
