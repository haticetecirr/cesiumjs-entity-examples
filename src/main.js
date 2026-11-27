import * as Cesium from "cesium";
import { createViewer, createPanel, createFlight, offset } from "./common/index.js";

// Entity.orientation
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
const flight = createFlight(viewer, { duration: 120, multiplier: 5 });
viewer.clock.shouldAnimate = false;

const panel = createPanel({
  title: "Entity.orientation",
  description:
    "<code>orientation</code> (Property | Quaternion): entity'nin yerel doğu-kuzey-yukarı eksenlerine göre dönüşü. " +
    "model, box, cylinder, ellipsoid ve plane graphics'lerini etkiler; point/label/billboard ekrana dönük olduğu için etkilenmez.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const position = offset(0, 0, 40);
const hpr = { heading: 0, pitch: 0, roll: 0 };
const quaternionFromHpr = () =>
  Cesium.Transforms.headingPitchRollQuaternion(
    position,
    new Cesium.HeadingPitchRoll(
      Cesium.Math.toRadians(hpr.heading),
      Cesium.Math.toRadians(hpr.pitch),
      Cesium.Math.toRadians(hpr.roll),
    ),
  );

const uav = viewer.entities.add({
  name: "İHA-1",
  position,
  orientation: quaternionFromHpr(),
  model: { uri: "models/CesiumDrone.glb", minimumPixelSize: 64 },
});

// Aynı yönelimi paylaşan bir kutu: orientation'ın model dışındaki etkisini göstermek için.
const boxPosition = offset(12, 0, 40);
viewer.entities.add({
  name: "Kutu",
  position: boxPosition,
  orientation: new Cesium.CallbackProperty(() => uav.orientation?.getValue(viewer.clock.currentTime), false),
  box: { dimensions: new Cesium.Cartesian3(6, 3, 1), material: Cesium.Color.ORANGE.withAlpha(0.8), outline: true },
});

function lookAt(range = 30) {
  viewer.camera.lookAt(offset(6, 0, 40), new Cesium.HeadingPitchRange(Cesium.Math.toRadians(30), Cesium.Math.toRadians(-20), range));
  viewer.camera.lookAtTransform(Cesium.Matrix4.IDENTITY);
}
lookAt();

function applyHpr() {
  uav.position = position;
  uav.orientation = quaternionFromHpr();
  const q = uav.orientation.getValue(viewer.clock.currentTime);
  panel.log(
    `HPR(${hpr.heading}°, ${hpr.pitch}°, ${hpr.roll}°) → Quaternion(`,
    [q.x, q.y, q.z, q.w].map((v) => v.toFixed(3)).join(", "),
    ")",
  );
}

panel
  .section(
    "Heading / Pitch / Roll",
    "Transforms.headingPitchRollQuaternion(konum, HeadingPitchRoll) ile Quaternion üretilir. Turuncu kutu aynı yönelimi kullanır.",
  )
  .slider("heading", { min: 0, max: 360, step: 5, value: 0, hint: "derece (yatay dönüş)" }, (v) => { hpr.heading = v; applyHpr(); })
  .slider("pitch", { min: -90, max: 90, step: 5, value: 0, hint: "derece (burun yukarı/aşağı)" }, (v) => { hpr.pitch = v; applyHpr(); })
  .slider("roll", { min: -90, max: 90, step: 5, value: 0, hint: "derece (yatış)" }, (v) => { hpr.roll = v; applyHpr(); });

panel
  .section("Varsayılan", "orientation verilmezse model, konumdaki yerel doğu-kuzey-yukarı eksenlerine göre (heading 0) çizilir.")
  .button("orientation = undefined", () => {
    uav.position = position;
    uav.orientation = undefined;
    panel.log("orientation = undefined → varsayılan yönelim; kutu da varsayılana döner");
  });

panel
  .section(
    "Hareket yönüne bak",
    "VelocityOrientationProperty, zamana bağlı konumun hızından yönelim hesaplar: İHA burnunu gittiği yöne çevirir.",
  )
  .button("Uçuş + VelocityOrientationProperty", () => {
    uav.position = flight.position;
    uav.orientation = new Cesium.VelocityOrientationProperty(flight.position);
    uav.path = { leadTime: 0, trailTime: 30, width: 3, material: Cesium.Color.YELLOW };
    viewer.clock.shouldAnimate = true;
    viewer.trackedEntity = uav;
    panel.log("position = SampledPositionProperty, orientation = VelocityOrientationProperty, kamera İHA'yı takip ediyor");
  })
  .button("Uçuş, orientation = undefined", () => {
    uav.position = flight.position;
    uav.orientation = undefined;
    viewer.clock.shouldAnimate = true;
    viewer.trackedEntity = uav;
    panel.log("orientation = undefined → İHA hareket etse de hep aynı yöne bakar");
  })
  .button("Takibi bırak", () => {
    viewer.trackedEntity = undefined;
    uav.position = position;
    viewer.clock.shouldAnimate = false;
    lookAt();
  });

panel
  .section("Hesaplanan yönelim", "CallbackProperty ile her karede yeni bir Quaternion üretilir (yerinde dönen İHA).")
  .button("Yerinde dön (CallbackProperty)", () => {
    viewer.trackedEntity = undefined;
    uav.position = position;
    uav.orientation = new Cesium.CallbackProperty(() => {
      const heading = (Date.now() / 1000) % Cesium.Math.TWO_PI;
      return Cesium.Transforms.headingPitchRollQuaternion(position, new Cesium.HeadingPitchRoll(heading, 0, 0));
    }, false);
    lookAt();
    panel.log("orientation = CallbackProperty (heading saniyede 1 radyan artıyor)");
  });
