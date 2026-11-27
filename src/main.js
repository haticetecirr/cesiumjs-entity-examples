import * as Cesium from "cesium";
import { createViewer, createPanel, createFlight } from "./common/index.js";

// Entity.trackingReferenceFrame
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
const flight = createFlight(viewer, { duration: 120, multiplier: 3 });

const panel = createPanel({
  title: "Entity.trackingReferenceFrame",
  description:
    "<code>trackingReferenceFrame</code> (TrackingReferenceFrame): kamera bu entity'yi takip ederken " +
    "(<code>viewer.trackedEntity</code>) hangi referans çerçevesinin kullanılacağı. Kameranın İHA ile birlikte dönüp dönmeyeceğini belirler.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const uav = viewer.entities.add({
  name: "İHA-1",
  position: flight.position,
  orientation: new Cesium.VelocityOrientationProperty(flight.position),
  trackingReferenceFrame: Cesium.TrackingReferenceFrame.AUTODETECT,
  model: { uri: "models/CesiumDrone.glb", minimumPixelSize: 64 },
  path: { leadTime: 0, trailTime: 40, width: 3, material: Cesium.Color.YELLOW },
  // Takip başladığında kamera İHA'nın 60 m arkasında ve 25 m yukarısında olsun.
  viewFrom: new Cesium.Cartesian3(-60, 0, 25),
});

// Yerde referans için yön işaretleri.
for (const [text, lon, lat] of [["K", 0, 0.012], ["G", 0, -0.012], ["D", 0.016, 0], ["B", -0.016, 0]]) {
  viewer.entities.add({
    position: Cesium.Cartesian3.fromDegrees(29.9406 + lon, 40.8222 + lat, 0),
    label: { text, font: "bold 28px sans-serif", fillColor: Cesium.Color.WHITE, outlineWidth: 4, style: Cesium.LabelStyle.FILL_AND_OUTLINE },
  });
}

function track() {
  // Çerçeve değişikliğinin uygulanması için takip yeniden başlatılır.
  viewer.trackedEntity = undefined;
  viewer.trackedEntity = uav;
}
track();

const FRAMES = {
  AUTODETECT: Cesium.TrackingReferenceFrame.AUTODETECT,
  ENU: Cesium.TrackingReferenceFrame.ENU,
  INERTIAL: Cesium.TrackingReferenceFrame.INERTIAL,
  VELOCITY: Cesium.TrackingReferenceFrame.VELOCITY,
};

panel
  .section(
    "Referans çerçevesi",
    "ENU: kamera kuzeye sabit kalır, İHA dönerken kamera dönmez. VELOCITY: kamera hız vektörüyle döner (arkadan takip). " +
      "INERTIAL: entity'nin orientation değerini kullanır (burada VelocityOrientationProperty). AUTODETECT: Cesium hıza göre seçer.",
  )
  .select("trackingReferenceFrame", FRAMES, "AUTODETECT", (v, k) => {
    uav.trackingReferenceFrame = v;
    track();
    panel.log("trackingReferenceFrame =", k, "| takip yeniden başlatıldı");
  })
  .button("Takip et", track)
  .button("Takibi bırak", () => {
    viewer.trackedEntity = undefined;
    panel.log("viewer.trackedEntity = undefined");
  });

let lastLog = 0;
viewer.scene.postRender.addEventListener(() => {
  if (!viewer.trackedEntity || performance.now() - lastLog < 2000) return;
  lastLog = performance.now();
  const frame = Object.keys(FRAMES).find((k) => FRAMES[k] === uav.trackingReferenceFrame);
  const t = Cesium.JulianDate.secondsDifference(viewer.clock.currentTime, flight.start).toFixed(0);
  panel.log(
    `[${frame}] t=${t}s kamera heading: ${Cesium.Math.toDegrees(viewer.camera.heading).toFixed(0)}°,`,
    `pitch: ${Cesium.Math.toDegrees(viewer.camera.pitch).toFixed(0)}°`,
  );
});

panel
  .section(
    "Gözlem",
    "Çıktı kutusuna her 2 saniyede kameranın heading açısı yazılır. ENU'da sabit kalırken VELOCITY/INERTIAL'da İHA ile birlikte değişir.",
  )
  .button("Çıktıyı temizle", () => panel.clearLog());
