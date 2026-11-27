import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  ARC_TYPE,
  CLASSIFICATION_TYPE,
  DISTANCE_DISPLAY,
  SHADOW_MODE,
} from "./common/options.js";
import { lineMaterials } from "./common/materials.js";

// Entity.polyline → PolylineGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/PolylineGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.polyline",
  description:
    "<code>PolylineGraphics</code>: konumlar dizisini birleştiren çizgi. Aşağıdaki her kontrol " +
    "ConstructorOptions içindeki bir seçeneğe karşılık gelir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/PolylineGraphics.html#.ConstructorOptions",
});

// Bir İHA uçuş rotası gibi düşünülebilir: yerden 300 m yükseklikte zikzak.
const routes = {
  "Zikzak rota (300 m)": [
    offset(-1500, -800, 300),
    offset(-700, 600, 300),
    offset(0, -600, 300),
    offset(700, 600, 300),
    offset(1500, -800, 300),
  ],
  "Yerde düz çizgi (0 m)": [offset(-1500, 0, 0), offset(1500, 0, 0)],
  "Kapalı kare (500 m)": [
    offset(-1000, -1000, 500),
    offset(1000, -1000, 500),
    offset(1000, 1000, 500),
    offset(-1000, 1000, 500),
    offset(-1000, -1000, 500),
  ],
};

const line = viewer.entities.add({
  name: "Uçuş rotası",
  polyline: {
    show: true,
    positions: routes["Zikzak rota (300 m)"],
    width: 5,
    material: Cesium.Color.ORANGE,
  },
});
const g = line.polyline;

// Uzun mesafeli bir çizgi: arcType ve granularity farkını görmek için.
const longLine = viewer.entities.add({
  name: "İstanbul → New York",
  show: false,
  polyline: {
    positions: Cesium.Cartesian3.fromDegreesArray([28.97, 41.01, -74.0, 40.71]),
    width: 3,
    material: Cesium.Color.CYAN,
  },
});

panel
  .section("Temel")
  .checkbox("show", true, panel.setter(g, "show", "polyline"))
  .select("positions", routes, "Zikzak rota (300 m)", panel.setter(g, "positions", "polyline"));

flyHome(viewer, { range: 6000, pitch: -40 });

panel
  .section("Görünüm")
  .slider("width", { min: 1, max: 30, step: 1, value: 5, hint: "piksel" }, panel.setter(g, "width", "polyline"))
  .select("material", lineMaterials(Cesium.Color.ORANGE), "Color (düz renk)", panel.setter(g, "material", "polyline"));

// Çizginin bir kısmını kapatan bir kutu: depthFailMaterial, çizginin başka bir
// nesnenin ARKASINDA kalan kısmının nasıl çizileceğini belirler.
viewer.entities.add({
  name: "Engel kutusu",
  position: offset(0, 0, 300),
  box: {
    dimensions: new Cesium.Cartesian3(600, 2000, 800),
    material: Cesium.Color.GRAY,
  },
});

panel
  .section("Derinlik", "Gri kutunun arkasında kalan çizgi parçasının görünümü:")
  .select(
    "depthFailMaterial",
    {
      "undefined (arkada kalan kısım gizlenir)": undefined,
      "Kırmızı renk": Cesium.Color.RED,
      "Kesikli sarı": () => new Cesium.PolylineDashMaterialProperty({ color: Cesium.Color.YELLOW }),
    },
    "undefined (arkada kalan kısım gizlenir)",
    panel.setter(g, "depthFailMaterial", "polyline"),
  );

panel
  .section(
    "Eğri ve çözünürlük",
    "Fark uzun mesafede görünür. Aşağıdaki düğme ile İstanbul → New York çizgisine bakın.",
  )
  .select("arcType", ARC_TYPE, "GEODESIC", (v, k) => {
    longLine.polyline.arcType = v;
    g.arcType = v;
    panel.log("polyline.arcType =", k);
  })
  .slider(
    "granularity",
    { min: 0.001, max: 0.5, step: 0.001, value: Cesium.Math.RADIANS_PER_DEGREE.toFixed(3), hint: "radyan" },
    (v) => {
      longLine.polyline.granularity = v;
      g.granularity = v;
      panel.log("polyline.granularity =", v);
    },
  )
  .button("Uzun çizgiyi göster", () => {
    longLine.show = true;
    viewer.flyTo(longLine, { duration: 1.5 });
  })
  .button("Rotaya dön", () => flyHome(viewer, { range: 6000, pitch: -40, duration: 1.5 }));

// Yere yapışık iki çizgi: zIndex hangisinin üstte çizileceğini belirler.
const groundA = viewer.entities.add({
  name: "Yer çizgisi A",
  polyline: {
    positions: [offset(-1200, -1200, 0), offset(1200, 1200, 0)],
    width: 12,
    clampToGround: true,
    material: Cesium.Color.LIME,
    zIndex: 1,
  },
});
const groundB = viewer.entities.add({
  name: "Yer çizgisi B",
  polyline: {
    positions: [offset(-1200, 1200, 0), offset(1200, -1200, 0)],
    width: 12,
    clampToGround: true,
    material: Cesium.Color.MAGENTA,
    zIndex: 0,
  },
});

panel
  .section(
    "Yere yapışma",
    "clampToGround açıkken çizgi araziye yapışır ve yükseklik değerleri yok sayılır. " +
      "zIndex ve classificationType yalnızca yere yapışık çizgilerde geçerlidir.",
  )
  .checkbox("clampToGround", false, panel.setter(g, "clampToGround", "polyline"))
  .select("classificationType", CLASSIFICATION_TYPE, "BOTH", panel.setter(g, "classificationType", "polyline"))
  .slider("zIndex (yeşil çizgi)", { min: 0, max: 2, step: 1, value: 1, hint: "pembe çizginin zIndex'i 1" }, (v) => {
    groundA.polyline.zIndex = v;
    groundB.polyline.zIndex = 1;
    panel.log("yeşil polyline.zIndex =", v, "| pembe polyline.zIndex = 1");
  });

panel
  .section("Gölge ve görünürlük mesafesi")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("polyline.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "polyline"))
  .note("Mesafe koşulunu denemek için fare tekerleğiyle yakınlaşıp uzaklaşın.");

panel.log("Polyline oluşturuldu. Nokta sayısı:", g.positions.getValue().length);
