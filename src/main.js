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

// Doğuya doğru düz giden bir araç: yolu bu araca göre çizmek için.
const truckPosition = new Cesium.SampledPositionProperty();
truckPosition.addSample(flight.start, offset(-1500, -1200, 0));
truckPosition.addSample(flight.stop, offset(1500, -1200, 0));
viewer.entities.add({
  id: "arac-1",
  name: "Yer aracı",
  position: truckPosition,
  point: { pixelSize: 12, color: Cesium.Color.LIME, outlineColor: Cesium.Color.BLACK, outlineWidth: 2 },
  label: { text: "Yer aracı (arac-1)", font: "14px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -20) },
});

panel
  .section(
    "Referans çerçevesi",
    'relativeTo: yolun hangi çerçevede çizileceği. "FIXED" dünyaya sabit, "INERTIAL" uzaya sabit (dünya dönüşünden bağımsız), ' +
      "bir entity id'si verilirse yol o entity'ye göre (onunla birlikte hareket ederek) çizilir.",
  )
  .select(
    "relativeTo",
    {
      "undefined (FIXED)": undefined,
      '"FIXED"': "FIXED",
      '"INERTIAL"': "INERTIAL",
      '"arac-1" (yeşil araca göre)': "arac-1",
    },
    "undefined (FIXED)",
    (v, k) => {
      g.relativeTo = v;
      g.leadTime = 120;
      g.trailTime = 120;
      panel.log("path.relativeTo =", k, "| leadTime = trailTime = 120 (tüm yol)");
    },
  );

// Uçuş evrelerine göre renk değiştiren zaman aralıklı materyal.
function phaseMaterial() {
  const t = (s) => Cesium.JulianDate.addSeconds(flight.start, s, new Cesium.JulianDate());
  const intervals = new Cesium.TimeIntervalCollection([
    new Cesium.TimeInterval({ start: t(0), stop: t(40), data: new Cesium.ColorMaterialProperty(Cesium.Color.LIME) }),
    new Cesium.TimeInterval({ start: t(40), stop: t(80), isStartIncluded: false, data: new Cesium.ColorMaterialProperty(Cesium.Color.ORANGE) }),
    new Cesium.TimeInterval({ start: t(80), stop: t(120), isStartIncluded: false, data: new Cesium.ColorMaterialProperty(Cesium.Color.RED) }),
  ]);
  const material = new Cesium.CompositeMaterialProperty();
  material.intervals.addInterval(intervals.get(0));
  material.intervals.addInterval(intervals.get(1));
  material.intervals.addInterval(intervals.get(2));
  return material;
}

panel
  .section(
    "Materyal modu",
    "Zamana göre değişen bir materyal (0–40 s yeşil, 40–80 s turuncu, 80–120 s kırmızı) seçilir. " +
      "WHOLE: yolun tamamı o anki renkte çizilir. PORTIONS: her parça kendi zamanındaki renkte çizilir.",
  )
  .select(
    "materialMode",
    { "undefined (WHOLE)": undefined, WHOLE: Cesium.PathMode.WHOLE, PORTIONS: Cesium.PathMode.PORTIONS },
    "undefined (WHOLE)",
    (v, k) => {
      g.material = phaseMaterial();
      g.materialMode = v;
      g.leadTime = 120;
      g.trailTime = 120;
      panel.log("path.materialMode =", k, "| material = CompositeMaterialProperty (3 evre)");
    },
  );

panel.log("Path oluşturuldu. Uçuş:", flight.start, "→", flight.stop);
