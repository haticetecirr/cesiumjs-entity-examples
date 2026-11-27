import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  CLASSIFICATION_TYPE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  SHADOW_MODE,
} from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.ellipse → EllipseGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/EllipseGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.ellipse",
  description:
    "<code>EllipseGraphics</code>: <code>position</code> merkezli, yüzeye paralel elips veya daire çizer. " +
    "İHA'nın uçuş yasak bölgesi ya da bekleme (loiter) alanı gibi düşünülebilir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/EllipseGraphics.html#.ConstructorOptions",
});

const zone = viewer.entities.add({
  name: "Uçuş bölgesi",
  position: offset(0, 0, 0),
  ellipse: {
    show: true,
    semiMajorAxis: 800,
    semiMinorAxis: 500,
    material: Cesium.Color.RED.withAlpha(0.5),
  },
});
const g = zone.ellipse;

panel
  .section("Temel", "Yarı eksenler metre. semiMajorAxis ≥ semiMinorAxis olmalıdır; eşitse daire olur.")
  .checkbox("show", true, panel.setter(g, "show", "ellipse"))
  .slider("semiMajorAxis", { min: 50, max: 1500, step: 10, value: 800 }, (v) => {
    g.semiMajorAxis = Math.max(v, g.semiMinorAxis.getValue());
    panel.log("ellipse.semiMajorAxis =", g.semiMajorAxis.getValue());
  })
  .slider("semiMinorAxis", { min: 50, max: 1500, step: 10, value: 500 }, (v) => {
    g.semiMinorAxis = Math.min(v, g.semiMajorAxis.getValue());
    panel.log("ellipse.semiMinorAxis =", g.semiMinorAxis.getValue());
  });

flyHome(viewer, { range: 3500, pitch: -45 });

panel
  .section(
    "Yükseklik",
    "height: elipsin yüksekliği. extrudedHeight verilirse elips o yüksekliğe kadar uzatılarak hacim (silindir) olur.",
  )
  .slider("height", { min: 0, max: 1000, step: 10, value: 0, hint: "metre" }, panel.setter(g, "height", "ellipse"))
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "ellipse"))
  .slider("extrudedHeight", { min: 0, max: 1000, step: 10, value: 0, hint: "0 = undefined" }, (v) => {
    g.extrudedHeight = v || undefined;
    panel.log("ellipse.extrudedHeight =", v || "undefined");
  })
  .select("extrudedHeightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "extrudedHeightReference", "ellipse"));

const deg = Cesium.Math.toRadians;
panel
  .section(
    "Dönüş",
    "rotation elipsin kendisini kuzeyden saat yönünün tersine döndürür. stRotation yalnızca dokuyu (materyali) döndürür; " +
      "farkı görmek için Stripe/Image materyali seçin.",
  )
  .slider("rotation", { min: 0, max: 180, step: 5, value: 0, hint: "derece" }, (d) => {
    g.rotation = deg(d);
    panel.log("ellipse.rotation =", `${d}°`);
  })
  .slider("stRotation", { min: 0, max: 180, step: 5, value: 0, hint: "derece" }, (d) => {
    g.stRotation = deg(d);
    panel.log("ellipse.stRotation =", `${d}°`);
  });

panel
  .section("Çözünürlük", "granularity: kenar noktaları arasındaki açı (radyan). Büyüdükçe elips çokgene dönüşür.")
  .slider("granularity", { min: 0.005, max: 0.5, step: 0.005, value: 0.015 }, panel.setter(g, "granularity", "ellipse"));

panel
  .section("Dolgu ve kenar", "numberOfVerticalLines yalnızca extrudedHeight ve outline birlikteyken görünür.")
  .checkbox("fill", true, panel.setter(g, "fill", "ellipse"))
  .select("material", surfaceMaterials(Cesium.Color.RED), "Color (yarı saydam)", panel.setter(g, "material", "ellipse"))
  .checkbox("outline", false, panel.setter(g, "outline", "ellipse"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "ellipse"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "ellipse"))
  .slider("numberOfVerticalLines", { min: 0, max: 64, value: 16 }, panel.setter(g, "numberOfVerticalLines", "ellipse"));
