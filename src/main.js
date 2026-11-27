import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  DEPTH_TEST_DISTANCE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  HORIZONTAL_ORIGIN,
  NEAR_FAR,
  SPLIT_DIRECTION,
  VERTICAL_ORIGIN,
} from "./common/options.js";

// Entity.billboard → BillboardGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/BillboardGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.billboard",
  description:
    "<code>BillboardGraphics</code>: entity'nin <code>position</code> değerinde her zaman kameraya dönük bir resim (ikon) çizer. " +
    "Kırmızı nokta billboard'un bağlı olduğu konumu gösterir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/BillboardGraphics.html#.ConstructorOptions",
});

const IMAGES = {
  "İHA ikonu (SVG dosyası)": "images/uav.svg",
  "Sprite (iki ikon yan yana)": "images/sprite.svg",
  "Cesium pin (PinBuilder, canvas)": () => new Cesium.PinBuilder().fromText("İHA", Cesium.Color.ROYALBLUE, 64),
};

const uav = viewer.entities.add({
  name: "İHA-1",
  position: offset(0, 0, 200),
  point: { pixelSize: 6, color: Cesium.Color.RED, disableDepthTestDistance: Number.POSITIVE_INFINITY },
  billboard: {
    show: true,
    image: "images/uav.svg",
    scale: 1.0,
  },
});
const g = uav.billboard;

panel
  .section("Temel")
  .checkbox("show", true, panel.setter(g, "show", "billboard"))
  .select("image", IMAGES, "İHA ikonu (SVG dosyası)", panel.setter(g, "image", "billboard"), "URL, canvas veya resim")
  .slider("scale", { min: 0.1, max: 4, step: 0.1, value: 1 }, panel.setter(g, "scale", "billboard"));

flyHome(viewer, { range: 1500, pitch: -30 });

panel
  .section("Renk ve dönüş")
  .color("color", "#ffffff", panel.setter(g, "color", "billboard"), { hint: "resim rengiyle çarpılır" })
  .slider("color alpha", { min: 0, max: 1, step: 0.05, value: 1 }, (a) => {
    const c = g.color?.getValue() ?? Cesium.Color.WHITE;
    g.color = c.withAlpha(a);
    panel.log("billboard.color =", g.color.getValue());
  })
  .slider("rotation", { min: 0, max: 360, step: 5, value: 0, hint: "derece (Cesium radyan ister)" }, (d) => {
    g.rotation = Cesium.Math.toRadians(d);
    panel.log("billboard.rotation =", `${Cesium.Math.toRadians(d).toFixed(3)} rad (${d}°)`);
  })
  .select(
    "alignedAxis",
    {
      "Cartesian3.ZERO (ekrana göre)": Cesium.Cartesian3.ZERO,
      "Kuzey yönü (UNIT_Z)": Cesium.Cartesian3.UNIT_Z,
    },
    "Cartesian3.ZERO (ekrana göre)",
    panel.setter(g, "alignedAxis", "billboard"),
    "rotation hangi eksene göre",
  );

panel
  .section(
    "Boyut",
    "width/height verilmezse resmin kendi boyutu kullanılır. sizeInMeters açıkken bu değerler piksel değil metre olur.",
  )
  .checkbox("sizeInMeters", false, panel.setter(g, "sizeInMeters", "billboard"))
  .slider("width", { min: 0, max: 300, step: 4, value: 0, hint: "0 = undefined" }, (v) => {
    g.width = v || undefined;
    panel.log("billboard.width =", g.width?.getValue());
  })
  .slider("height", { min: 0, max: 300, step: 4, value: 0, hint: "0 = undefined" }, (v) => {
    g.height = v || undefined;
    panel.log("billboard.height =", g.height?.getValue());
  });

panel
  .section("Resmin bir bölgesi", "Sprite resmi seçiliyken resmin yalnızca bir parçası (piksel dikdörtgeni) gösterilir.")
  .select(
    "imageSubRegion",
    {
      "undefined (resmin tamamı)": undefined,
      "Sol yarı: BoundingRectangle(0, 0, 64, 64)": new Cesium.BoundingRectangle(0, 0, 64, 64),
      "Sağ yarı: BoundingRectangle(64, 0, 64, 64)": new Cesium.BoundingRectangle(64, 0, 64, 64),
    },
    "undefined (resmin tamamı)",
    (v, k) => {
      g.image = "images/sprite.svg";
      g.imageSubRegion = v;
      panel.log("billboard.image = images/sprite.svg | billboard.imageSubRegion =", k);
    },
  );

const pixelOffset = new Cesium.Cartesian2(0, 0);

panel
  .section("Konumlandırma", "Origin değerleri resmin hangi kenarının kırmızı noktaya hizalanacağını belirler.")
  .select("horizontalOrigin", HORIZONTAL_ORIGIN, "CENTER", panel.setter(g, "horizontalOrigin", "billboard"))
  .select("verticalOrigin", VERTICAL_ORIGIN, "CENTER", panel.setter(g, "verticalOrigin", "billboard"))
  .slider("pixelOffset x", { min: -150, max: 150, value: 0 }, (x) => {
    pixelOffset.x = x;
    g.pixelOffset = Cesium.Cartesian2.clone(pixelOffset);
    panel.log("billboard.pixelOffset =", pixelOffset);
  })
  .slider("pixelOffset y", { min: -150, max: 150, value: 0 }, (y) => {
    pixelOffset.y = y;
    g.pixelOffset = Cesium.Cartesian2.clone(pixelOffset);
    panel.log("billboard.pixelOffset =", pixelOffset);
  })
  .slider("eyeOffset z", { min: -500, max: 500, step: 10, value: 0, hint: "metre" }, (z) => {
    g.eyeOffset = new Cesium.Cartesian3(0, 0, z);
    panel.log("billboard.eyeOffset =", `(0, 0, ${z})`);
  });

panel
  .section("Yükseklik referansı")
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "billboard"));

panel
  .section("Mesafeye göre değişim", "Etkiyi görmek için yakınlaşıp uzaklaşın.")
  .select("scaleByDistance", NEAR_FAR, "Kapalı (undefined)", panel.setter(g, "scaleByDistance", "billboard"))
  .select("translucencyByDistance", NEAR_FAR, "Kapalı (undefined)", panel.setter(g, "translucencyByDistance", "billboard"))
  .select("pixelOffsetScaleByDistance", NEAR_FAR, "Kapalı (undefined)", panel.setter(g, "pixelOffsetScaleByDistance", "billboard"))
  .button("Yakına git (500 m)", () => flyHome(viewer, { range: 500, pitch: -30, duration: 1 }))
  .button("Uzağa git (12 km)", () => flyHome(viewer, { range: 12000, pitch: -30, duration: 1 }));

viewer.entities.add({
  name: "Bina",
  position: offset(0, 150, 150),
  box: { dimensions: new Cesium.Cartesian3(300, 40, 300), material: Cesium.Color.SLATEGRAY },
});

panel
  .section("Görünürlük", "Binanın arkasından bakıldığında billboard gizlenir; disableDepthTestDistance bunu engeller.")
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "billboard"))
  .select("disableDepthTestDistance", DEPTH_TEST_DISTANCE, "Varsayılan (undefined)", panel.setter(g, "disableDepthTestDistance", "billboard"))
  .button("Binanın arkasından bak", () => flyHome(viewer, { range: 900, pitch: -5, heading: 180, duration: 1 }));

viewer.scene.splitPosition = 0.5;
const splitBar = document.createElement("div");
splitBar.style.cssText =
  "position:absolute;top:0;bottom:0;left:50%;width:2px;background:#fdd663;pointer-events:none;display:none;z-index:5";
document.body.appendChild(splitBar);

panel
  .section("Ekran bölme", "scene.splitPosition = 0.5 (sarı çizgi).")
  .select("splitDirection", SPLIT_DIRECTION, "NONE", (v, k) => {
    g.splitDirection = v;
    splitBar.style.display = v === Cesium.SplitDirection.NONE ? "none" : "block";
    panel.log("billboard.splitDirection =", k);
  });

panel.log("Billboard oluşturuldu. image =", g.image.getValue());
