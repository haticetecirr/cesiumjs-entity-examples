import * as Cesium from "cesium";
import { createViewer, createPanel, createFlight, flyHome, offset } from "./common/index.js";
import { DISTANCE_DISPLAY } from "./common/options.js";
import { lineMaterials } from "./common/materials.js";

// Entity.path → PathGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/PathGraphics.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
const flight = createFlight(viewer, { duration: 120, multiplier: 5 });

const panel = createPanel({
  title: "Entity.path",
  description:
    "<code>PathGraphics</code>: zamana bağlı <code>position</code> değeri olan bir entity'nin geçtiği (ve geçeceği) yolu çizer. " +
    "Animasyon çalışırken İHA'nın izi görünür. Saat 5x hızda ve döngüde.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/PathGraphics.html#.ConstructorOptions",
});

const uav = viewer.entities.add({
  id: "iha-1",
  name: "İHA-1",
  position: flight.position,
  orientation: new Cesium.VelocityOrientationProperty(flight.position),
  model: { uri: "models/CesiumDrone.glb", minimumPixelSize: 48 },
  path: {
    show: true,
    leadTime: 0,
    trailTime: 60,
    width: 4,
    material: Cesium.Color.YELLOW,
  },
});
const g = uav.path;

panel
  .section("Temel", "leadTime: İHA'nın önündeki (gelecek) kaç saniyelik yol, trailTime: arkasındaki (geçmiş) kaç saniyelik yol çizilsin.")
  .checkbox("show", true, panel.setter(g, "show", "path"))
  .slider("leadTime", { min: 0, max: 120, step: 5, value: 0, hint: "saniye" }, panel.setter(g, "leadTime", "path"))
  .slider("trailTime", { min: 0, max: 120, step: 5, value: 60, hint: "saniye" }, panel.setter(g, "trailTime", "path"));

flyHome(viewer, { range: 3500, pitch: -45 });

panel
  .section(
    "Görünüm",
    "resolution: yolu çizerken konumdan örnek alma aralığı (saniye). Büyük değerde yol köşeli, kaba çizilir.",
  )
  .slider("width", { min: 1, max: 20, value: 4, hint: "piksel" }, panel.setter(g, "width", "path"))
  .slider("resolution", { min: 1, max: 60, value: 60, hint: "saniye" }, panel.setter(g, "resolution", "path"))
  .select("material", lineMaterials(Cesium.Color.YELLOW), "Color (düz renk)", panel.setter(g, "material", "path"));

panel
  .section("Görünürlük")
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "path"));
