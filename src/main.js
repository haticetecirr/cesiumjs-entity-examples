import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";
import {
  DEPTH_TEST_DISTANCE,
  DISTANCE_DISPLAY,
  HEIGHT_REFERENCE,
  HORIZONTAL_ORIGIN,
  NEAR_FAR,
  SPLIT_DIRECTION,
  VERTICAL_ORIGIN,
} from "./common/options.js";

// Entity.billboard → BillboardGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/BillboardGraphics.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.billboard",
  description:
    "<code>BillboardGraphics</code>: entity'nin <code>position</code> değerinde her zaman kameraya dönük bir resim (ikon) çizer. " +
    "Kırmızı nokta billboard'un bağlı olduğu konumu gösterir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/BillboardGraphics.html#.ConstructorOptions",
});

const IMAGES = {
  "İHA ikonu (SVG dosyası)": "images/uav.svg",
  "Sprite (iki ikon yan yana)": "images/sprite.svg",
  "Cesium pin (PinBuilder, canvas)": () => new Cesium.PinBuilder().fromText("İHA", Cesium.Color.ROYALBLUE, 64),
};

const uav = viewer.entities.add({
  name: "İHA-1",
  position: offset(0, 0, 200),
  point: { pixelSize: 6, color: Cesium.Color.RED, disableDepthTestDistance: Number.POSITIVE_INFINITY },
  billboard: {
    show: true,
    image: "images/uav.svg",
    scale: 1.0,
  },
});
const g = uav.billboard;

panel
  .section("Temel")
  .checkbox("show", true, panel.setter(g, "show", "billboard"))
  .select("image", IMAGES, "İHA ikonu (SVG dosyası)", panel.setter(g, "image", "billboard"), "URL, canvas veya resim")
  .slider("scale", { min: 0.1, max: 4, step: 0.1, value: 1 }, panel.setter(g, "scale", "billboard"));

flyHome(viewer, { range: 1500, pitch: -30 });
