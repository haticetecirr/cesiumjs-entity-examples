import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import { DISTANCE_DISPLAY, HEIGHT_REFERENCE, SHADOW_MODE } from "./common/options.js";
import { surfaceMaterials } from "./common/materials.js";

// Entity.box → BoxGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/BoxGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.box",
  description:
    "<code>BoxGraphics</code>: entity'nin <code>position</code> değerini merkez alan bir kutu çizer. " +
    "Boyutlar metre cinsindendir. Örnekte bir hangar binası canlandırılıyor.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/BoxGraphics.html#.ConstructorOptions",
});

const size = { x: 400, y: 250, z: 150 };
const hangar = viewer.entities.add({
  name: "Hangar",
  position: offset(0, 0, 75),
  box: {
    show: true,
    dimensions: new Cesium.Cartesian3(size.x, size.y, size.z),
    material: Cesium.Color.DODGERBLUE,
  },
});
const g = hangar.box;

function updateDimensions() {
  g.dimensions = new Cesium.Cartesian3(size.x, size.y, size.z);
  panel.log("box.dimensions =", `Cartesian3(${size.x}, ${size.y}, ${size.z})`);
}

panel
  .section("Temel", "dimensions: Cartesian3(x = doğu-batı, y = kuzey-güney, z = yükseklik) metre.")
  .checkbox("show", true, panel.setter(g, "show", "box"))
  .slider("dimensions.x", { min: 10, max: 1000, step: 10, value: size.x, hint: "metre" }, (v) => {
    size.x = v;
    updateDimensions();
  })
  .slider("dimensions.y", { min: 10, max: 1000, step: 10, value: size.y, hint: "metre" }, (v) => {
    size.y = v;
    updateDimensions();
  })
  .slider("dimensions.z", { min: 10, max: 1000, step: 10, value: size.z, hint: "metre" }, (v) => {
    size.z = v;
    updateDimensions();
  });

flyHome(viewer, { range: 2000, pitch: -35, heading: 30 });

panel
  .section(
    "Yükseklik referansı",
    "Kutunun merkezi 75 m yükseklikte. CLAMP_TO_GROUND kutunun merkezini yere indirir (yarısı yerin altında kalır), " +
      "RELATIVE_TO_GROUND 75 m'yi zeminden itibaren ölçer.",
  )
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "box"));

panel
  .section("Dolgu")
  .checkbox("fill", true, panel.setter(g, "fill", "box"))
  .select("material", surfaceMaterials(Cesium.Color.DODGERBLUE), "Color (düz renk)", panel.setter(g, "material", "box"));

panel
  .section(
    "Kenar çizgisi",
    "Not: WebGL kısıtı nedeniyle çoğu tarayıcıda outlineWidth 1'den büyük çizilmez.",
  )
  .checkbox("outline", false, panel.setter(g, "outline", "box"))
  .color("outlineColor", "#000000", panel.setter(g, "outlineColor", "box"))
  .slider("outlineWidth", { min: 1, max: 10, value: 1 }, panel.setter(g, "outlineWidth", "box"));

panel
  .section("Gölge ve görünürlük", "shadows seçildiğinde sahnede gölgeler (viewer.shadows) de açılır.")
  .select("shadows", SHADOW_MODE, "DISABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("box.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "box"));

panel.log("Box oluşturuldu. dimensions =", g.dimensions.getValue());
