import * as Cesium from "cesium";
import { createViewer, createPanel, HOME, flyHome } from "./common/index.js";
import {
  CLASSIFICATION_TYPE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  SHADOW_MODE,
} from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.rectangle → RectangleGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/RectangleGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.rectangle",
  description:
    "<code>RectangleGraphics</code>: batı/güney/doğu/kuzey sınırlarıyla (derece) tanımlanan coğrafi bir dikdörtgen çizer. " +
    "Görev/tarama alanı göstermek için kullanılabilir. Entity'nin position değerine ihtiyaç duymaz.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/RectangleGraphics.html#.ConstructorOptions",
});

const size = { w: 0.02, h: 0.012 };
const rectFor = () =>
  Cesium.Rectangle.fromDegrees(HOME.lon - size.w / 2, HOME.lat - size.h / 2, HOME.lon + size.w / 2, HOME.lat + size.h / 2);

const area = viewer.entities.add({
  name: "Tarama alanı",
  rectangle: {
    show: true,
    coordinates: rectFor(),
    material: Cesium.Color.GREEN.withAlpha(0.5),
  },
});
const g = area.rectangle;

const logCoords = () => {
  const r = g.coordinates.getValue();
  panel.log(
    "rectangle.coordinates = Rectangle.fromDegrees(",
    [r.west, r.south, r.east, r.north].map((v) => Cesium.Math.toDegrees(v).toFixed(4)).join(", "),
    ")",
  );
};

panel
  .section("Temel", "coordinates: Rectangle (batı, güney, doğu, kuzey). Sınırlar derece olarak verilip radyana çevrilir.")
  .checkbox("show", true, panel.setter(g, "show", "rectangle"))
  .slider("genişlik (derece)", { min: 0.002, max: 0.05, step: 0.001, value: size.w, hint: "doğu - batı" }, (v) => {
    size.w = v;
    g.coordinates = rectFor();
    logCoords();
  })
  .slider("yükseklik (derece)", { min: 0.002, max: 0.05, step: 0.001, value: size.h, hint: "kuzey - güney" }, (v) => {
    size.h = v;
    g.coordinates = rectFor();
    logCoords();
  });

flyHome(viewer, { range: 4000, pitch: -50 });

panel
  .section("Yükseklik", "extrudedHeight verilirse dikdörtgen bir kutu hacmine dönüşür.")
  .slider("height", { min: 0, max: 1000, step: 10, value: 0 }, panel.setter(g, "height", "rectangle"))
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "rectangle"))
  .slider("extrudedHeight", { min: 0, max: 1000, step: 10, value: 0, hint: "0 = undefined" }, (v) => {
    g.extrudedHeight = v || undefined;
    panel.log("rectangle.extrudedHeight =", v || "undefined");
  })
  .select("extrudedHeightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "extrudedHeightReference", "rectangle"));

panel
  .section("Dönüş ve çözünürlük", "rotation şekli, stRotation yalnızca dokuyu döndürür.")
  .slider("rotation", { min: 0, max: 90, step: 5, value: 0, hint: "derece" }, (d) => {
    g.rotation = Cesium.Math.toRadians(d);
    panel.log("rectangle.rotation =", `${d}°`);
  })
  .slider("stRotation", { min: 0, max: 180, step: 5, value: 0, hint: "derece" }, (d) => {
    g.stRotation = Cesium.Math.toRadians(d);
    panel.log("rectangle.stRotation =", `${d}°`);
  })
  .slider("granularity", { min: 0.0005, max: 0.05, step: 0.0005, value: 0.0175, hint: "radyan" }, panel.setter(g, "granularity", "rectangle"));

panel
  .section("Dolgu ve kenar")
  .checkbox("fill", true, panel.setter(g, "fill", "rectangle"))
  .select("material", surfaceMaterials(Cesium.Color.GREEN), "Color (yarı saydam)", panel.setter(g, "material", "rectangle"))
  .checkbox("outline", false, panel.setter(g, "outline", "rectangle"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "rectangle"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "rectangle"));

const other = viewer.entities.add({
  name: "İkinci alan",
  rectangle: {
    coordinates: Cesium.Rectangle.fromDegrees(HOME.lon, HOME.lat, HOME.lon + 0.015, HOME.lat + 0.009),
    material: Cesium.Color.ORANGE,
    zIndex: 1,
  },
});

panel
  .section("Gölge, görünürlük ve sıralama", "zIndex ve classificationType yalnızca yere çizilen dikdörtgenlerde etkilidir. Turuncunun zIndex'i 1.")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("rectangle.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "rectangle"))
  .select("classificationType", CLASSIFICATION_TYPE, "BOTH", panel.setter(g, "classificationType", "rectangle"))
  .slider("zIndex", { min: 0, max: 2, value: 0 }, (v) => {
    g.height = undefined;
    g.extrudedHeight = undefined;
    g.zIndex = v;
    panel.log("rectangle.zIndex =", v, "| turuncu rectangle.zIndex =", other.rectangle.zIndex.getValue());
  });

logCoords();
