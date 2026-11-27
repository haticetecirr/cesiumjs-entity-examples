import * as Cesium from "cesium";
import { createViewer, createPanel, createFlight, offset, flyHome } from "./common/index.js";

// Entity.availability
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
// 120 saniyelik ortak saat aralığı (09:00:00 – 09:02:00).
const { start } = createFlight(viewer, { duration: 120, multiplier: 5 });
const at = (s) => Cesium.JulianDate.addSeconds(start, s, new Cesium.JulianDate());
const interval = (a, b) => new Cesium.TimeInterval({ start: at(a), stop: at(b) });

const panel = createPanel({
  title: "Entity.availability",
  description:
    "<code>availability</code> (TimeIntervalCollection): entity'nin hangi zaman aralıklarında var olduğu. " +
    "Aralık dışındayken entity hiç çizilmez. Zaman çizelgesini oynatın veya sürükleyin.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

function addUav(name, east, color, availability) {
  return viewer.entities.add({
    name,
    availability,
    position: offset(east, 0, 0),
    point: { pixelSize: 16, color, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
    label: { text: name, font: "14px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -24), showBackground: true },
  });
}

const uavs = [
  addUav("A: undefined (her zaman)", -700, Cesium.Color.LIME, undefined),
  addUav("B: 20 s – 60 s", 0, Cesium.Color.ORANGE, new Cesium.TimeIntervalCollection([interval(20, 60)])),
  addUav("C: 0–30 s ve 60–90 s", 700, Cesium.Color.RED, new Cesium.TimeIntervalCollection([interval(0, 30), interval(60, 90)])),
];

flyHome(viewer, { range: 2500, pitch: -50 });

const seconds = () => Cesium.JulianDate.secondsDifference(viewer.clock.currentTime, start).toFixed(0);
const lastState = new Map();
viewer.clock.onTick.addEventListener((clock) => {
  for (const e of uavs) {
    const available = e.isAvailable(clock.currentTime);
    if (lastState.get(e) !== available) {
      lastState.set(e, available);
      panel.log(`t = ${seconds()} s → ${e.name}:`, available ? "VAR (çiziliyor)" : "YOK (çizilmiyor)");
    }
  }
});

panel
  .section("Durum", "Her entity'nin görünür olup olmadığı değiştiğinde Çıktı kutusuna yazılır.")
  .button("isAvailable(şu an)", () => {
    panel.log(
      `t = ${seconds()} s →`,
      uavs.map((e) => `${e.name.split(":")[0]}: ${e.isAvailable(viewer.clock.currentTime)}`).join(" | "),
    );
  })
  .button("availability aralıklarını yazdır", () => {
    for (const e of uavs) {
      const list = e.availability
        ? [...Array(e.availability.length).keys()]
            .map((i) => e.availability.get(i))
            .map((iv) => `[${Cesium.JulianDate.secondsDifference(iv.start, start)} s, ${Cesium.JulianDate.secondsDifference(iv.stop, start)} s]`)
            .join(", ")
        : "undefined";
      panel.log(`${e.name.split(":")[0]}.availability =`, list);
    }
  });

const PRESETS = {
  "20 s – 60 s": () => new Cesium.TimeIntervalCollection([interval(20, 60)]),
  "0 s – 10 s": () => new Cesium.TimeIntervalCollection([interval(0, 10)]),
  "Üç kısa aralık (0–10, 40–50, 80–90)": () =>
    new Cesium.TimeIntervalCollection([interval(0, 10), interval(40, 50), interval(80, 90)]),
  "ISO 8601 metninden (09:01:00/09:02:00)": () =>
    Cesium.TimeIntervalCollection.fromIso8601({ iso8601: "2026-01-01T09:01:00Z/2026-01-01T09:02:00Z" }),
  "undefined (her zaman)": () => undefined,
};

panel
  .section("B'nin availability değeri", "Turuncu İHA'nın (B) aralığını değiştirin ve zaman çizelgesini oynatın.")
  .select("availability", PRESETS, "20 s – 60 s", (v, k) => {
    uavs[1].availability = v;
    lastState.delete(uavs[1]);
    panel.log("B.availability =", k);
  })
  .button("Saati 0 s'ye al", () => {
    viewer.clock.currentTime = start.clone();
    lastState.clear();
  });
