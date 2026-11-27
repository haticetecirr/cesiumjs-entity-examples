import * as Cesium from "cesium";
import { createViewer, createPanel, createFlight, deg, HOME, flyHome } from "./common/index.js";

// Entity.position
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
const flight = createFlight(viewer, { duration: 120, multiplier: 5 });
viewer.clock.shouldAnimate = false;

const panel = createPanel({
  title: "Entity.position",
  description:
    "<code>position</code> (PositionProperty | Cartesian3 | CallbackPositionProperty): entity'nin dünyadaki konumu. " +
    "point, label, billboard, model, box, ellipse gibi graphics'ler bu konumda çizilir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const uav = viewer.entities.add({
  name: "İHA-1",
  position: deg(HOME.lon, HOME.lat, 300),
  point: { pixelSize: 14, color: Cesium.Color.RED, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: "İHA-1", font: "14px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -22), showBackground: true },
  path: { leadTime: 0, trailTime: 30, width: 2, material: Cesium.Color.YELLOW },
});

// Konumu boylam/enlem/yükseklik olarak yazdır.
function logPosition(prefix = "position") {
  const p = uav.position?.getValue(viewer.clock.currentTime);
  if (!p) return panel.log(prefix, "= undefined (bu zamanda konum yok)");
  const c = Cesium.Cartographic.fromCartesian(p);
  panel.log(
    `${prefix} →`,
    `boylam ${Cesium.Math.toDegrees(c.longitude).toFixed(5)}°,`,
    `enlem ${Cesium.Math.toDegrees(c.latitude).toFixed(5)}°,`,
    `yükseklik ${c.height.toFixed(1)} m`,
    `| tür: ${uav.position.constructor.name}`,
  );
}

panel
  .section(
    "Sabit konum (Cartesian3)",
    "Cartesian3 doğrudan verilir; Cesium onu ConstantPositionProperty'ye çevirir. fromDegrees(boylam, enlem, yükseklik).",
  )
  .slider("yükseklik", { min: 0, max: 1000, step: 10, value: 300, hint: "metre" }, (h) => {
    uav.position = deg(HOME.lon, HOME.lat, h);
    logPosition(`position = Cartesian3.fromDegrees(${HOME.lon}, ${HOME.lat}, ${h})`);
  })
  .slider("boylam kayması", { min: -0.02, max: 0.02, step: 0.001, value: 0, hint: "derece" }, (d) => {
    uav.position = deg(HOME.lon + d, HOME.lat, 300);
    logPosition("position (boylam kaydırıldı)");
  });

flyHome(viewer, { range: 3500, pitch: -40 });
logPosition();

const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
let clickToMove = false;
handler.setInputAction((click) => {
  if (!clickToMove) return;
  const ground = viewer.camera.pickEllipsoid(click.position, viewer.scene.globe.ellipsoid);
  if (!ground) return;
  const c = Cesium.Cartographic.fromCartesian(ground);
  uav.position = Cesium.Cartesian3.fromRadians(c.longitude, c.latitude, 300);
  logPosition("position (tıklanan nokta, 300 m)");
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

panel
  .section("Tıklayarak taşı", "Açıkken haritada tıklanan noktanın 300 m üzerine taşınır (pickEllipsoid).")
  .checkbox("tıklamayla taşı", false, (v) => {
    clickToMove = v;
    panel.log("Tıklamayla taşıma:", v ? "açık" : "kapalı");
  });

const ALGORITHMS = {
  "LagrangePolynomialApproximation (derece 3)": [Cesium.LagrangePolynomialApproximation, 3],
  "LinearApproximation (derece 1)": [Cesium.LinearApproximation, 1],
  "HermitePolynomialApproximation (derece 2)": [Cesium.HermitePolynomialApproximation, 2],
};

panel
  .section(
    "Zamana bağlı konum",
    "SampledPositionProperty: belirli zamanlardaki konum örneklerinden ara değerleri enterpole eder. " +
      "Örnekler 5 saniyede bir alındı; LinearApproximation köşeli, Lagrange yumuşak bir yol verir.",
  )
  .button("SampledPositionProperty (uçuş)", () => {
    uav.position = flight.position;
    viewer.clock.shouldAnimate = true;
    panel.log("position = SampledPositionProperty,", flight.position._property._times.length, "örnek");
  })
  .select("interpolationAlgorithm", ALGORITHMS, "LagrangePolynomialApproximation (derece 3)", ([alg, degree], k) => {
    flight.position.setInterpolationOptions({ interpolationAlgorithm: alg, interpolationDegree: degree });
    uav.position = flight.position;
    uav.path.trailTime = 120;
    viewer.clock.shouldAnimate = true;
    panel.log("setInterpolationOptions →", k);
  })
  .button("Şu anki konumu yazdır", () => logPosition(`position.getValue(${Cesium.JulianDate.toIso8601(viewer.clock.currentTime, 0)})`));

const center = deg(HOME.lon, HOME.lat, 0);
const enu = Cesium.Transforms.eastNorthUpToFixedFrame(center);
const callbackPosition = new Cesium.CallbackPositionProperty((time, result) => {
  // Saatten bağımsız, gerçek zamana göre 400 m yarıçaplı daire.
  const a = (Date.now() / 1000) * 0.5;
  const local = new Cesium.Cartesian3(400 * Math.cos(a), 400 * Math.sin(a), 200);
  return Cesium.Matrix4.multiplyByPoint(enu, local, result ?? new Cesium.Cartesian3());
}, false);

panel
  .section(
    "Hesaplanan konum",
    "CallbackPositionProperty: konum her karede bir fonksiyonla hesaplanır (ör. canlı telemetri, simülasyon).",
  )
  .button("CallbackPositionProperty (daire)", () => {
    uav.position = callbackPosition;
    panel.log("position = CallbackPositionProperty (400 m yarıçaplı daire, 200 m irtifa)");
  })
  .button("position = undefined", () => {
    uav.position = undefined;
    panel.log("position = undefined → konuma bağlı graphics (point, label) çizilmez");
  });
