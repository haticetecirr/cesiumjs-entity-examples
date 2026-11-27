import * as Cesium from "cesium";
import { HOME } from "./viewer.js";

/**
 * Zamana bağlı örnekler (path, orientation, availability, trackingReferenceFrame,
 * viewFrom ...) için örnek bir İHA uçuşu üretir: HOME etrafında, yüksekliği
 * dalgalanan dairesel bir rota.
 *
 * Viewer saatini uçuş aralığına ayarlar ve döngüye alır.
 *
 * @param {Cesium.Viewer} viewer
 * @param {object} [options]
 * @param {number} [options.duration=120] Uçuş süresi (saniye)
 * @param {number} [options.radius=800] Daire yarıçapı (metre)
 * @param {number} [options.height=300] Ortalama irtifa (metre)
 * @param {number} [options.multiplier=10] Saat hız çarpanı
 * @returns {{ start: Cesium.JulianDate, stop: Cesium.JulianDate, position: Cesium.SampledPositionProperty }}
 */
export function createFlight(viewer, options = {}) {
  const { duration = 120, radius = 800, height = 300, multiplier = 10 } = options;

  const start = Cesium.JulianDate.fromIso8601("2026-01-01T09:00:00Z");
  const stop = Cesium.JulianDate.addSeconds(start, duration, new Cesium.JulianDate());

  const position = new Cesium.SampledPositionProperty();
  const metersPerDegLat = 111320;
  const metersPerDegLon = 111320 * Math.cos(Cesium.Math.toRadians(HOME.lat));

  for (let t = 0; t <= duration; t += 5) {
    const angle = (t / duration) * Cesium.Math.TWO_PI;
    const east = radius * Math.cos(angle);
    const north = radius * Math.sin(angle);
    const h = height + 80 * Math.sin(angle * 3);
    const time = Cesium.JulianDate.addSeconds(start, t, new Cesium.JulianDate());
    position.addSample(
      time,
      Cesium.Cartesian3.fromDegrees(
        HOME.lon + east / metersPerDegLon,
        HOME.lat + north / metersPerDegLat,
        h,
      ),
    );
  }
  // Örnekler arasında yumuşak geçiş.
  position.setInterpolationOptions({
    interpolationDegree: 3,
    interpolationAlgorithm: Cesium.LagrangePolynomialApproximation,
  });

  const clock = viewer.clock;
  clock.startTime = start.clone();
  clock.stopTime = stop.clone();
  clock.currentTime = start.clone();
  clock.clockRange = Cesium.ClockRange.LOOP_STOP;
  clock.multiplier = multiplier;
  clock.shouldAnimate = true;
  if (viewer.timeline) viewer.timeline.zoomTo(start, stop);

  return { start, stop, position };
}
