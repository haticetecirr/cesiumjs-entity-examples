import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  CLASSIFICATION_TYPE,
  CORNER_TYPE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  SHADOW_MODE,
} from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.corridor → CorridorGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/CorridorGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.corridor",
  description:
    "<code>CorridorGraphics</code>: bir merkez hattı boyunca belirli genişlikte (metre) bir şerit çizer. " +
    "Polyline'dan farkı genişliğin piksel değil metre olmasıdır. Örnek: İHA'nın uçuş koridoru.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/CorridorGraphics.html#.ConstructorOptions",
});

const PATHS = {
  "Zikzak hat": [offset(-1500, -600, 0), offset(-500, 600, 0), offset(500, -600, 0), offset(1500, 600, 0)],
  "L şeklinde hat": [offset(-1200, 800, 0), offset(-1200, -600, 0), offset(1200, -600, 0)],
};

const corridor = viewer.entities.add({
  name: "Uçuş koridoru",
  corridor: {
    show: true,
    positions: PATHS["Zikzak hat"],
    width: 200,
    material: Cesium.Color.TEAL.withAlpha(0.7),
  },
});
const g = corridor.corridor;

// Merkez hattını göstermek için ince bir çizgi.
const centerLine = viewer.entities.add({
  polyline: { positions: PATHS["Zikzak hat"], width: 2, material: Cesium.Color.WHITE, clampToGround: true },
});

panel
  .section("Temel", "Beyaz ince çizgi koridorun merkez hattıdır (positions).")
  .checkbox("show", true, panel.setter(g, "show", "corridor"))
  .select("positions", PATHS, "Zikzak hat", (v, k) => {
    g.positions = v;
    centerLine.polyline.positions = v;
    panel.log("corridor.positions =", k);
  })
  .slider("width", { min: 10, max: 800, step: 10, value: 200, hint: "metre" }, panel.setter(g, "width", "corridor"));

flyHome(viewer, { range: 4500, pitch: -50 });

panel
  .section("Köşeler", "Dönüş noktalarındaki köşe biçimi. Farkı görmek için width'i büyütüp köşeye yakınlaşın.")
  .select("cornerType", CORNER_TYPE, "ROUNDED", panel.setter(g, "cornerType", "corridor"));

panel
  .section("Yükseklik", "extrudedHeight ile koridor bir hacme (tünel bloğu) dönüşür.")
  .slider("height", { min: 0, max: 1000, step: 10, value: 0 }, panel.setter(g, "height", "corridor"))
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "corridor"))
  .slider("extrudedHeight", { min: 0, max: 1000, step: 10, value: 0, hint: "0 = undefined" }, (v) => {
    g.extrudedHeight = v || undefined;
    panel.log("corridor.extrudedHeight =", v || "undefined");
  })
  .select("extrudedHeightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "extrudedHeightReference", "corridor"));

panel
  .section("Çözünürlük", "ROUNDED köşelerde yay üzerindeki nokta aralığı (radyan). Büyük değerler köşeli yay üretir.")
  .slider("granularity", { min: 0.001, max: 0.5, step: 0.001, value: 0.017 }, panel.setter(g, "granularity", "corridor"));

panel
  .section("Dolgu ve kenar")
  .checkbox("fill", true, panel.setter(g, "fill", "corridor"))
  .select("material", surfaceMaterials(Cesium.Color.TEAL), "Color (yarı saydam)", panel.setter(g, "material", "corridor"))
  .checkbox("outline", false, panel.setter(g, "outline", "corridor"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "corridor"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1, hint: "çoğu tarayıcıda 1 ile sınırlı" }, panel.setter(g, "outlineWidth", "corridor"));

const other = viewer.entities.add({
  name: "Kesişen yol",
  corridor: {
    positions: [offset(0, -1200, 0), offset(0, 1200, 0)],
    width: 250,
    material: Cesium.Color.ORANGERED,
    zIndex: 1,
  },
});

panel
  .section("Gölge, görünürlük ve sıralama", "zIndex ve classificationType yalnızca yere çizilen koridorlarda etkilidir. Kırmızı yolun zIndex'i 1.")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("corridor.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "corridor"))
  .select("classificationType", CLASSIFICATION_TYPE, "BOTH", panel.setter(g, "classificationType", "corridor"))
  .slider("zIndex", { min: 0, max: 2, value: 0 }, (v) => {
    g.height = undefined;
    g.extrudedHeight = undefined;
    g.zIndex = v;
    panel.log("corridor.zIndex =", v, "| kırmızı corridor.zIndex =", other.corridor.zIndex.getValue());
  });

panel.log("Corridor oluşturuldu. width =", g.width.getValue(), "m");
