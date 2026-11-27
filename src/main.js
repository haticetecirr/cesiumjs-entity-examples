import * as Cesium from "cesium";
import { createViewer, createPanel, createFlight, offset, flyHome } from "./common/index.js";

// Entity.properties
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
const { start, stop } = createFlight(viewer, { duration: 120, multiplier: 5 });

const panel = createPanel({
  title: "Entity.properties",
  description:
    "<code>properties</code> (PropertyBag | Object): entity'ye eklenen kullanıcı tanımlı veriler (seri no, batarya, görev ...). " +
    "Doğrudan görsel etkisi yoktur; değerler Çıktı kutusunda ve stil kurallarında kullanılır.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const fleet = [
  { id: "iha-1", seriNo: "KOU-001", model: "Quad-X", gorev: "Keşif", batarya: 82, east: -300 },
  { id: "iha-2", seriNo: "KOU-002", model: "Quad-X", gorev: "Haritalama", batarya: 45, east: 400 },
  { id: "iha-3", seriNo: "KOU-003", model: "Hexa-H", gorev: "Keşif", batarya: 18, east: 1100 },
].map((d) =>
  viewer.entities.add({
    id: d.id,
    name: d.id,
    position: offset(d.east, 0, 0),
    // Düz nesne verilir; Cesium onu PropertyBag'e çevirir.
    properties: { seriNo: d.seriNo, model: d.model, gorev: d.gorev, batarya: d.batarya },
    point: { pixelSize: 16, color: Cesium.Color.WHITE, outlineColor: Cesium.Color.BLACK, outlineWidth: 2 },
    label: {
      text: d.id,
      font: "13px sans-serif",
      pixelOffset: new Cesium.Cartesian2(0, -24),
      showBackground: true,
    },
  }),
);

const now = () => viewer.clock.currentTime;
function dump(entity) {
  const bag = entity.properties;
  const obj = Object.fromEntries(bag.propertyNames.map((n) => [n, bag[n].getValue(now())]));
  panel.log(`${entity.id}.properties →`, JSON.stringify(obj));
}

fleet.forEach(dump);
panel.log("iha-1.properties türü:", fleet[0].properties.constructor.name, "| propertyNames:", fleet[0].properties.propertyNames.join(", "));
flyHome(viewer, { range: 2500, pitch: -55 });
