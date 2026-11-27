import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";

// Entity.name
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.name",
  description:
    "<code>name</code> (string): entity için insan tarafından okunabilir ad. Benzersiz olması gerekmez. " +
    "Haritada bir noktaya tıklayınca sağ üstteki InfoBox başlığında görünür.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

function addUav(east, north, name) {
  return viewer.entities.add({
    name,
    position: offset(east, north, 0),
    point: { pixelSize: 14, color: Cesium.Color.DEEPSKYBLUE, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
    // Etiket metni entity.name'den okunur; name değişince etiket de değişir.
    label: {
      text: new Cesium.CallbackProperty(() => entity(east, north)?.name ?? "(name yok)", false),
      font: "14px sans-serif",
      pixelOffset: new Cesium.Cartesian2(0, -22),
      showBackground: true,
    },
  });
}
const byKey = new Map();
const entity = (e, n) => byKey.get(`${e},${n}`);
for (const [e, n, name] of [
  [-600, 0, "Keşif İHA-1"],
  [0, 0, "Keşif İHA-2"],
  [600, 0, undefined],
  [0, -500, "Keşif İHA-1"],
]) {
  byKey.set(`${e},${n}`, addUav(e, n, name));
}

viewer.entities.values.forEach((e) => panel.log("id:", e.id.slice(0, 8) + "…", "| name:", e.name));
viewer.selectedEntity = byKey.get("0,0");
flyHome(viewer, { range: 2500, pitch: -60 });
