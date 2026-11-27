import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";

// Entity.description
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.description",
  description:
    "<code>description</code> (string | Property): entity seçildiğinde sağ üstteki InfoBox'ta gösterilen HTML içerik. " +
    "Haritadaki noktaya tıklayın veya aşağıdan bir içerik seçin.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const uav = viewer.entities.add({
  name: "İHA-1",
  position: offset(0, 0, 0),
  point: { pixelSize: 16, color: Cesium.Color.ORANGE, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: "İHA-1 (tıklayın)", font: "14px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -22), showBackground: true },
  description: "Keşif görevindeki İHA. Bu açıklama düz metindir.",
});

viewer.selectedEntity = uav;
flyHome(viewer, { range: 2000, pitch: -60 });
