import * as Cesium from "cesium";
import { createViewer, createPanel, createFlight, offset } from "./common/index.js";

// Entity.viewFrom
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
const flight = createFlight(viewer, { duration: 120, multiplier: 3 });
viewer.clock.shouldAnimate = false;

const panel = createPanel({
  title: "Entity.viewFrom",
  description:
    "<code>viewFrom</code> (Property | Cartesian3): entity takip edilmeye başlandığında (<code>viewer.trackedEntity</code>) " +
    "kameranın entity'ye göre önerilen başlangıç konumu. Metre cinsinden (doğu, kuzey, yukarı) ofset.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const position = offset(0, 0, 100);
const uav = viewer.entities.add({
  name: "İHA-1",
  position,
  orientation: Cesium.Transforms.headingPitchRollQuaternion(position, new Cesium.HeadingPitchRoll(0, 0, 0)),
  model: { uri: "models/CesiumDrone.glb", minimumPixelSize: 64 },
  viewFrom: new Cesium.Cartesian3(-60, -60, 40),
  trackingReferenceFrame: Cesium.TrackingReferenceFrame.ENU,
});

// Yön işaretleri: kameranın hangi taraftan baktığını görmek için.
for (const [text, e, n] of [["KUZEY", 0, 250], ["GÜNEY", 0, -250], ["DOĞU", 250, 0], ["BATI", -250, 0]]) {
  viewer.entities.add({
    position: offset(e, n, 0),
    label: { text, font: "bold 22px sans-serif", fillColor: Cesium.Color.WHITE, outlineWidth: 4, style: Cesium.LabelStyle.FILL_AND_OUTLINE },
  });
}

function logCamera() {
  const p = uav.position.getValue(viewer.clock.currentTime);
  const enu = Cesium.Transforms.eastNorthUpToFixedFrame(p);
  const inv = Cesium.Matrix4.inverse(enu, new Cesium.Matrix4());
  const local = Cesium.Matrix4.multiplyByPoint(inv, viewer.camera.positionWC, new Cesium.Cartesian3());
  panel.log(
    "Kamera İHA'ya göre (doğu, kuzey, yukarı):",
    `(${local.x.toFixed(0)}, ${local.y.toFixed(0)}, ${local.z.toFixed(0)}) m`,
    `| uzaklık ${Cesium.Cartesian3.magnitude(local).toFixed(0)} m`,
  );
}

function track() {
  viewer.trackedEntity = undefined;
  viewer.trackedEntity = uav;
  // Kamera takibe yerleştikten sonra konumunu yazdır.
  setTimeout(logCamera, 1500);
}

const OFFSETS = {
  "(-60, -60, 40) güneybatıdan": new Cesium.Cartesian3(-60, -60, 40),
  "(0, -80, 20) güneyden, alçak": new Cesium.Cartesian3(0, -80, 20),
  "(120, 0, 30) doğudan": new Cesium.Cartesian3(120, 0, 30),
  "(0, -1, 300) tepeden": new Cesium.Cartesian3(0, -1, 300),
  "(-1500, -1500, 1000) çok uzaktan": new Cesium.Cartesian3(-1500, -1500, 1000),
  "undefined (Cesium varsayılanı)": undefined,
};

panel
  .section(
    "viewFrom değeri",
    "Seçim yapıldığında takip yeniden başlatılır; kamera bu ofsete yerleşir. Sonra fareyle serbestçe döndürülebilir.",
  )
  .select("viewFrom", OFFSETS, "(-60, -60, 40) güneybatıdan", (v, k) => {
    uav.viewFrom = v;
    panel.log("viewFrom =", k);
    track();
  })
  .button("Takip et", track)
  .button("Takibi bırak", () => (viewer.trackedEntity = undefined));

track();

panel
  .section(
    "Hareket halinde",
    "Uçan İHA'da viewFrom yine başlangıç ofsetidir; trackingReferenceFrame VELOCITY olursa ofset İHA'nın gidiş yönüne göre uygulanır.",
  )
  .button("Uçuşu başlat (ENU)", () => {
    uav.position = flight.position;
    uav.orientation = new Cesium.VelocityOrientationProperty(flight.position);
    uav.trackingReferenceFrame = Cesium.TrackingReferenceFrame.ENU;
    viewer.clock.shouldAnimate = true;
    track();
    panel.log("Uçuş + ENU: ofset doğu/kuzey eksenlerine göre, kamera kuzeye sabit.");
  })
  .button("Uçuşu başlat (VELOCITY)", () => {
    uav.position = flight.position;
    uav.orientation = new Cesium.VelocityOrientationProperty(flight.position);
    uav.trackingReferenceFrame = Cesium.TrackingReferenceFrame.VELOCITY;
    viewer.clock.shouldAnimate = true;
    track();
    panel.log("Uçuş + VELOCITY: ofset İHA'nın gidiş yönüne göre (x ekseni = ileri).");
  })
  .button("Kamera konumunu yazdır", logCamera);
