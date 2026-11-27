import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  DEPTH_TEST_DISTANCE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  HORIZONTAL_ORIGIN,
  NEAR_FAR,
  VERTICAL_ORIGIN,
} from "./common/options.js";

// Entity.label → LabelGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/LabelGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.label",
  description:
    "<code>LabelGraphics</code>: entity'nin <code>position</code> değerinde ekrana dönük bir metin çizer. " +
    "Kırmızı nokta etiketin bağlı olduğu konumu gösterir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/LabelGraphics.html#.ConstructorOptions",
});

const uav = viewer.entities.add({
  name: "İHA-1",
  position: offset(0, 0, 200),
  point: { pixelSize: 8, color: Cesium.Color.RED },
  label: {
    show: true,
    text: "İHA-1\nİrtifa: 200 m",
    font: "24px sans-serif",
    scale: 1.0,
  },
});
const g = uav.label;

panel
  .section("Temel")
  .checkbox("show", true, panel.setter(g, "show", "label"))
  .text("text", "İHA-1 | İrtifa: 200 m", (v) => {
    // Metindeki "|" karakteri satır sonuna çevrilir: çok satırlı etiket örneği.
    g.text = v.replaceAll("|", "\n");
    panel.log("label.text =", JSON.stringify(g.text.getValue()));
  }, "| = yeni satır")
  .select(
    "font",
    ["24px sans-serif", "bold 32px serif", "italic 20px monospace", "16px Arial", "48px Impact"],
    "24px sans-serif",
    panel.setter(g, "font", "label"),
    "CSS font sözdizimi",
  )
  .slider("scale", { min: 0.2, max: 3, step: 0.1, value: 1 }, panel.setter(g, "scale", "label"));

flyHome(viewer, { range: 1500, pitch: -30 });

panel
  .section("Renk ve stil")
  .select(
    "style",
    { FILL: Cesium.LabelStyle.FILL, OUTLINE: Cesium.LabelStyle.OUTLINE, FILL_AND_OUTLINE: Cesium.LabelStyle.FILL_AND_OUTLINE },
    "FILL",
    panel.setter(g, "style", "label"),
  )
  .color("fillColor", "#ffffff", panel.setter(g, "fillColor", "label"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "label"))
  .slider("outlineWidth", { min: 0, max: 10, value: 1, hint: "piksel, style OUTLINE içerirse" }, panel.setter(g, "outlineWidth", "label"));

panel
  .section("Arka plan")
  .checkbox("showBackground", false, panel.setter(g, "showBackground", "label"))
  .color("backgroundColor", "#2a3646", panel.setter(g, "backgroundColor", "label"), { alpha: 0.8 })
  .slider("backgroundPadding x", { min: 0, max: 30, value: 7, hint: "piksel" }, (x) => {
    const p = g.backgroundPadding?.getValue() ?? new Cesium.Cartesian2(7, 5);
    g.backgroundPadding = new Cesium.Cartesian2(x, p.y);
    panel.log("label.backgroundPadding =", g.backgroundPadding.getValue());
  })
  .slider("backgroundPadding y", { min: 0, max: 30, value: 5, hint: "piksel" }, (y) => {
    const p = g.backgroundPadding?.getValue() ?? new Cesium.Cartesian2(7, 5);
    g.backgroundPadding = new Cesium.Cartesian2(p.x, y);
    panel.log("label.backgroundPadding =", g.backgroundPadding.getValue());
  });

const pixelOffset = new Cesium.Cartesian2(0, 0);
const eyeOffset = new Cesium.Cartesian3(0, 0, 0);

panel
  .section(
    "Konumlandırma",
    "pixelOffset ekran pikseli (y aşağı doğru artar), eyeOffset ise metre cinsinden kameraya göre kaydırmadır. " +
      "Origin değerleri metnin hangi kenarının noktaya hizalanacağını belirler.",
  )
  .slider("pixelOffset x", { min: -150, max: 150, value: 0 }, (x) => {
    pixelOffset.x = x;
    g.pixelOffset = Cesium.Cartesian2.clone(pixelOffset);
    panel.log("label.pixelOffset =", pixelOffset);
  })
  .slider("pixelOffset y", { min: -150, max: 150, value: 0 }, (y) => {
    pixelOffset.y = y;
    g.pixelOffset = Cesium.Cartesian2.clone(pixelOffset);
    panel.log("label.pixelOffset =", pixelOffset);
  })
  .slider("eyeOffset z", { min: -500, max: 500, step: 10, value: 0, hint: "metre (negatif = kameraya yakın)" }, (z) => {
    eyeOffset.z = z;
    g.eyeOffset = Cesium.Cartesian3.clone(eyeOffset);
    panel.log("label.eyeOffset =", `(0, 0, ${z})`);
  })
  .select("horizontalOrigin", HORIZONTAL_ORIGIN, "CENTER", panel.setter(g, "horizontalOrigin", "label"))
  .select("verticalOrigin", VERTICAL_ORIGIN, "CENTER", panel.setter(g, "verticalOrigin", "label"));

panel
  .section("Yükseklik referansı", "CLAMP_TO_* seçenekleri etiketi 200 m'den yere indirir.")
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "label"));

panel
  .section("Mesafeye göre değişim", "Etkiyi görmek için yakınlaşıp uzaklaşın.")
  .select("scaleByDistance", NEAR_FAR, "Kapalı (undefined)", panel.setter(g, "scaleByDistance", "label"))
  .select("translucencyByDistance", NEAR_FAR, "Kapalı (undefined)", panel.setter(g, "translucencyByDistance", "label"))
  .select(
    "pixelOffsetScaleByDistance",
    NEAR_FAR,
    "Kapalı (undefined)",
    panel.setter(g, "pixelOffsetScaleByDistance", "label"),
    "pixelOffset y'yi önce 80 yapın",
  )
  .button("Yakına git (500 m)", () => flyHome(viewer, { range: 500, pitch: -30, duration: 1 }))
  .button("Uzağa git (12 km)", () => flyHome(viewer, { range: 12000, pitch: -30, duration: 1 }));

viewer.entities.add({
  name: "Bina",
  position: offset(0, 150, 150),
  box: { dimensions: new Cesium.Cartesian3(300, 40, 300), material: Cesium.Color.SLATEGRAY },
});

panel
  .section("Görünürlük", "Gri bina etiketin önünde. disableDepthTestDistance etiketin binanın arkasında kalınca da görünmesini sağlar.")
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "label"))
  .select("disableDepthTestDistance", DEPTH_TEST_DISTANCE, "Varsayılan (undefined)", panel.setter(g, "disableDepthTestDistance", "label"))
  .button("Binanın arkasından bak", () => flyHome(viewer, { range: 900, pitch: -5, heading: 180, duration: 1 }));

panel.log("Label oluşturuldu. text =", JSON.stringify(g.text.getValue()));
