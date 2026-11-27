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
