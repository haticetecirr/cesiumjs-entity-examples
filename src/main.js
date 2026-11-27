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
