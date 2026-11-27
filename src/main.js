import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import { DISTANCE_DISPLAY, SHADOW_MODE } from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.wall → WallGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/WallGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.wall",
  description:
    "<code>WallGraphics</code>: bir hat boyunca yerden yukarı doğru dikey bir duvar çizer. " +
    "Varsayılan olarak duvarın üstü noktaların yüksekliği, altı yer seviyesidir. Örnek: geofence (sanal çit).",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/WallGraphics.html#.ConstructorOptions",
});

const PATHS = {
  "Kapalı geofence (300 m)": [
    offset(-1000, -800, 300),
    offset(1000, -800, 300),
    offset(1000, 800, 300),
    offset(-1000, 800, 300),
    offset(-1000, -800, 300),
  ],
  "Açık hat, değişken yükseklik": [
    offset(-1500, 0, 100),
    offset(-500, 400, 400),
    offset(500, -400, 200),
    offset(1500, 0, 600),
  ],
};

const fence = viewer.entities.add({
  name: "Geofence",
  wall: {
    show: true,
    positions: PATHS["Kapalı geofence (300 m)"],
    material: Cesium.Color.RED.withAlpha(0.4),
  },
});
const g = fence.wall;

panel
  .section("Temel", "positions yüksekliği duvarın üst kenarını belirler.")
  .checkbox("show", true, panel.setter(g, "show", "wall"))
  .select("positions", PATHS, "Kapalı geofence (300 m)", (v, k) => {
    g.positions = v;
    // Nokta sayısı değiştiği için yükseklik dizileri sıfırlanır.
    g.minimumHeights = undefined;
    g.maximumHeights = undefined;
    panel.log("wall.positions =", k, `(${v.length} nokta) | min/maximumHeights = undefined`);
  });

flyHome(viewer, { range: 4000, pitch: -30 });
