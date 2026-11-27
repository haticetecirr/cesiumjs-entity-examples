import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  CLASSIFICATION_TYPE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  SHADOW_MODE,
} from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.polygon → PolygonGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/PolygonGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.polygon",
  description:
    "<code>PolygonGraphics</code>: köşe noktalarıyla tanımlanan çokgen çizer. Delikli çokgenler " +
    "<code>PolygonHierarchy</code> ile tanımlanır. Örnek: içinde yasak bölge (delik) olan bir görev alanı.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/PolygonGraphics.html#.ConstructorOptions",
});

// Farklı yüksekliklere sahip köşeler (perPositionHeight için).
const outer = [
  offset(-1000, -700, 100),
  offset(1000, -700, 300),
  offset(1300, 500, 500),
  offset(0, 1100, 300),
  offset(-1200, 500, 100),
];
const hole = [offset(-300, -200, 0), offset(300, -200, 0), offset(300, 300, 0), offset(-300, 300, 0)];

const HIERARCHIES = {
  "Beşgen": new Cesium.PolygonHierarchy(outer),
  "Delikli beşgen (holes)": new Cesium.PolygonHierarchy(outer, [new Cesium.PolygonHierarchy(hole)]),
  "Üçgen": new Cesium.PolygonHierarchy([outer[0], outer[1], outer[3]]),
};

const area = viewer.entities.add({
  name: "Görev alanı",
  polygon: {
    show: true,
    hierarchy: HIERARCHIES["Beşgen"],
    material: Cesium.Color.MEDIUMPURPLE.withAlpha(0.6),
  },
});
const g = area.polygon;

panel
  .section("Temel", "hierarchy: dış sınır + iç delikler. Düz Cartesian3 dizisi de verilebilir.")
  .checkbox("show", true, panel.setter(g, "show", "polygon"))
  .select("hierarchy", HIERARCHIES, "Beşgen", panel.setter(g, "hierarchy", "polygon"));

flyHome(viewer, { range: 4500, pitch: -40 });

panel
  .section(
    "Yükseklik",
    "perPositionHeight açıkken her köşe kendi yüksekliğini (100–500 m) kullanır ve height yok sayılır.",
  )
  .slider("height", { min: 0, max: 1000, step: 10, value: 0 }, panel.setter(g, "height", "polygon"))
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "polygon"))
  .slider("extrudedHeight", { min: 0, max: 1000, step: 10, value: 0, hint: "0 = undefined" }, (v) => {
    g.extrudedHeight = v || undefined;
    panel.log("polygon.extrudedHeight =", v || "undefined");
  })
  .select("extrudedHeightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "extrudedHeightReference", "polygon"))
  .checkbox("perPositionHeight", false, panel.setter(g, "perPositionHeight", "polygon"));

panel
  .section("Kapaklar", "Yalnızca extrudedHeight verilmişken anlamlıdır: kapatılırsa hacmin üst/alt yüzü çizilmez.")
  .checkbox("closeTop", true, panel.setter(g, "closeTop", "polygon"))
  .checkbox("closeBottom", true, panel.setter(g, "closeBottom", "polygon"));

// Her dış köşeye bir doku koordinatı (s, t ∈ [0, 1]) atanır.
const TEXTURE_COORDS = {
  "undefined (otomatik)": undefined,
  "Özel doku koordinatları": new Cesium.PolygonHierarchy([
    new Cesium.Cartesian2(0, 0),
    new Cesium.Cartesian2(1, 0),
    new Cesium.Cartesian2(1, 0.6),
    new Cesium.Cartesian2(0.5, 1),
    new Cesium.Cartesian2(0, 0.6),
  ]),
};

panel
  .section(
    "Doku ve çizgi",
    "stRotation ve textureCoordinates etkisini görmek için Image/Stripe materyali seçin. " +
      "textureCoordinates köşe sayısı hierarchy ile aynı olmalıdır (beşgen).",
  )
  .slider("stRotation", { min: 0, max: 180, step: 5, value: 0, hint: "derece" }, (d) => {
    g.stRotation = Cesium.Math.toRadians(d);
    panel.log("polygon.stRotation =", `${d}°`);
  })
  .slider("granularity", { min: 0.001, max: 0.1, step: 0.001, value: 0.017, hint: "radyan" }, panel.setter(g, "granularity", "polygon"))
  .select("arcType", { GEODESIC: Cesium.ArcType.GEODESIC, RHUMB: Cesium.ArcType.RHUMB }, "GEODESIC", panel.setter(g, "arcType", "polygon"), "NONE yalnızca perPositionHeight ile")
  .select("textureCoordinates", TEXTURE_COORDS, "undefined (otomatik)", (v, k) => {
    g.hierarchy = HIERARCHIES["Beşgen"];
    g.textureCoordinates = v;
    panel.log("polygon.textureCoordinates =", k, "(hierarchy = Beşgen)");
  });

panel
  .section("Dolgu ve kenar")
  .checkbox("fill", true, panel.setter(g, "fill", "polygon"))
  .select("material", surfaceMaterials(Cesium.Color.MEDIUMPURPLE), "Color (yarı saydam)", panel.setter(g, "material", "polygon"))
  .checkbox("outline", false, panel.setter(g, "outline", "polygon"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "polygon"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "polygon"));

const other = viewer.entities.add({
  name: "İkinci alan",
  polygon: {
    hierarchy: [offset(200, 200, 0), offset(1500, 200, 0), offset(1500, 1200, 0), offset(200, 1200, 0)],
    material: Cesium.Color.GOLD,
    zIndex: 1,
  },
});

panel
  .section("Gölge, görünürlük ve sıralama", "zIndex ve classificationType yalnızca yere çizilen çokgenlerde etkilidir. Sarının zIndex'i 1.")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("polygon.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "polygon"))
  .select("classificationType", CLASSIFICATION_TYPE, "BOTH", panel.setter(g, "classificationType", "polygon"))
  .slider("zIndex", { min: 0, max: 2, value: 0 }, (v) => {
    g.height = undefined;
    g.extrudedHeight = undefined;
    g.perPositionHeight = false;
    g.zIndex = v;
    panel.log("polygon.zIndex =", v, "| sarı polygon.zIndex =", other.polygon.zIndex.getValue());
  });

panel.log("Polygon oluşturuldu. Köşe sayısı:", g.hierarchy.getValue().positions.length);
