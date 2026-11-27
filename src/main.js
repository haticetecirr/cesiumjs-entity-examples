import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  DEPTH_TEST_DISTANCE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  NEAR_FAR,
  SPLIT_DIRECTION,
} from "./common/options.js";

// Entity.point → PointGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/PointGraphics.html#.ConstructorOptions
// @commit: temel point örneği (show, pixelSize, color)

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.point",
  description:
    "<code>PointGraphics</code>: entity'nin <code>position</code> değerinde, ekrana dönük, " +
    "piksel boyutlu bir nokta çizer. Örnekte bir İHA'nın konumu 200 m yükseklikte gösteriliyor.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/PointGraphics.html#.ConstructorOptions",
});

const uav = viewer.entities.add({
  name: "İHA konumu",
  position: offset(0, 0, 200),
  point: {
    show: true,
    pixelSize: 16,
    color: Cesium.Color.RED,
  },
});
const g = uav.point;

// Konumu göstermek için yerden İHA'ya inen yardımcı çizgi.
viewer.entities.add({
  polyline: {
    positions: [offset(0, 0, 0), offset(0, 0, 200)],
    width: 1,
    material: Cesium.Color.WHITE.withAlpha(0.6),
  },
});

panel
  .section("Temel")
  .checkbox("show", true, panel.setter(g, "show", "point"))
  .slider("pixelSize", { min: 1, max: 60, value: 16, hint: "piksel" }, panel.setter(g, "pixelSize", "point"))
  .color("color", "#ff0000", panel.setter(g, "color", "point"))
  .slider("color alpha", { min: 0, max: 1, step: 0.05, value: 1, hint: "saydamlık" }, (a) => {
    g.color = g.color.getValue().withAlpha(a);
    panel.log("point.color =", g.color.getValue());
  });

flyHome(viewer, { range: 1500, pitch: -30 });

// @commit: outlineColor ve outlineWidth seçenekleri

panel
  .section("Kenar çizgisi")
  .color("outlineColor", "#ffffff", panel.setter(g, "outlineColor", "point"))
  .slider("outlineWidth", { min: 0, max: 15, value: 0, hint: "piksel" }, panel.setter(g, "outlineWidth", "point"));

// @commit: heightReference seçeneği

panel
  .section(
    "Yükseklik referansı",
    "NONE: 200 m mutlak yükseklik. CLAMP_TO_*: yere yapışır. RELATIVE_TO_*: yüksekliği zeminden itibaren ölçer. " +
      "Bu örnekte arazi düz olduğu için RELATIVE ile NONE aynı görünür.",
  )
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "point"));

// @commit: scaleByDistance ve translucencyByDistance seçenekleri

panel
  .section(
    "Mesafeye göre ölçek/saydamlık",
    "NearFarScalar(yakın mesafe, yakın değer, uzak mesafe, uzak değer). Etkiyi görmek için yakınlaşıp uzaklaşın.",
  )
  .select("scaleByDistance", NEAR_FAR, "Kapalı (undefined)", panel.setter(g, "scaleByDistance", "point"))
  .select("translucencyByDistance", NEAR_FAR, "Kapalı (undefined)", panel.setter(g, "translucencyByDistance", "point"))
  .button("Yakına git (500 m)", () => flyHome(viewer, { range: 500, pitch: -30, duration: 1 }))
  .button("Uzağa git (12 km)", () => flyHome(viewer, { range: 12000, pitch: -30, duration: 1 }));

// @commit: distanceDisplayCondition ve disableDepthTestDistance seçenekleri

// Noktanın önünde duran bir duvar: disableDepthTestDistance etkisini görmek için.
viewer.entities.add({
  name: "Bina",
  position: offset(0, 150, 150),
  box: { dimensions: new Cesium.Cartesian3(300, 40, 300), material: Cesium.Color.SLATEGRAY },
});

panel
  .section(
    "Görünürlük",
    "Gri bina noktanın önünde duruyor. disableDepthTestDistance büyükse nokta binanın arkasında kalsa bile çizilir.",
  )
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "point"))
  .select("disableDepthTestDistance", DEPTH_TEST_DISTANCE, "Varsayılan (undefined)", panel.setter(g, "disableDepthTestDistance", "point"))
  .button("Binanın arkasından bak", () =>
    flyHome(viewer, { range: 900, pitch: -5, heading: 180, duration: 1 }),
  );

// @commit: splitDirection seçeneği

// Ekranı ikiye bölen çizgi; splitDirection hangi yarıda çizileceğini belirler.
viewer.scene.splitPosition = 0.5;
const splitBar = document.createElement("div");
splitBar.style.cssText =
  "position:absolute;top:0;bottom:0;left:50%;width:2px;background:#fdd663;pointer-events:none;display:none;z-index:5";
document.body.appendChild(splitBar);

panel
  .section(
    "Ekran bölme",
    "viewer.scene.splitPosition = 0.5 (sarı çizgi). LEFT: nokta yalnızca sol yarıda, RIGHT: yalnızca sağ yarıda çizilir.",
  )
  .select("splitDirection", SPLIT_DIRECTION, "NONE", (v, k) => {
    g.splitDirection = v;
    splitBar.style.display = v === Cesium.SplitDirection.NONE ? "none" : "block";
    panel.log("point.splitDirection =", k);
  });

panel.log("Point oluşturuldu. Konum:", uav.position.getValue(Cesium.JulianDate.now()));
