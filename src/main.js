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

const deg = Cesium.Math.toRadians;
const angleSlider = (name, min, max, value) =>
  panel.slider(name, { min, max, step: 5, value, hint: "derece" }, (d) => {
    g[name] = deg(d);
    panel.log(`ellipsoid.${name} =`, `${deg(d).toFixed(3)} rad (${d}°)`);
  });

panel.section(
  "Kesme açıları",
  "Clock: yatay düzlemde (azimut) 0°–360°. Cone: dikey eksenden (zenit) itibaren 0°–180°. " +
    "maximumCone = 90° yarım küre (kubbe) verir.",
);
angleSlider("minimumClock", 0, 360, 0);
angleSlider("maximumClock", 0, 360, 360);
angleSlider("minimumCone", 0, 180, 0);
angleSlider("maximumCone", 0, 180, 180);
panel
  .button("Kubbe (maximumCone = 90°)", () => {
    g.minimumCone = 0;
    g.maximumCone = deg(90);
    panel.log("ellipsoid.maximumCone = 90° → kubbe");
  })
  .button("Radar dilimi", () => {
    g.minimumClock = deg(-30);
    g.maximumClock = deg(30);
    g.minimumCone = deg(45);
    g.maximumCone = deg(90);
    g.innerRadii = new Cesium.Cartesian3(50, 50, 50);
    panel.log("clock: -30°…30°, cone: 45°…90°, innerRadii: 50 → radar dilimi");
  });

panel
  .section("Yükseklik referansı")
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "ellipsoid"));

panel
  .section("Dolgu ve kenar")
  .checkbox("fill", true, panel.setter(g, "fill", "ellipsoid"))
  .select("material", surfaceMaterials(Cesium.Color.CYAN), "Color (yarı saydam)", panel.setter(g, "material", "ellipsoid"))
  .checkbox("outline", false, panel.setter(g, "outline", "ellipsoid"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "ellipsoid"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "ellipsoid"));

panel
  .section("Çözünürlük", "Küçük değerler köşeli bir şekil üretir. Etkisi en iyi outline açıkken görülür.")
  .slider("stackPartitions", { min: 2, max: 64, value: 64, hint: "enlem dilimleri" }, panel.setter(g, "stackPartitions", "ellipsoid"))
  .slider("slicePartitions", { min: 3, max: 64, value: 64, hint: "boylam dilimleri" }, panel.setter(g, "slicePartitions", "ellipsoid"))
  .slider("subdivisions", { min: 1, max: 128, value: 128, hint: "outline çizgi noktaları" }, panel.setter(g, "subdivisions", "ellipsoid"));

panel
  .section("Gölge ve görünürlük")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("ellipsoid.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "ellipsoid"));

panel.log("Ellipsoid oluşturuldu. radii =", g.radii.getValue());
