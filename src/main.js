import * as Cesium from "cesium";
import { createViewer, createPanel, HOME, deg, flyHome } from "./common/index.js";

// Ortak başlangıç (main) branch'i: diğer tüm branch'ler buradan türetilir.
// Her özellik branch'i yalnızca bu dosyayı ve README.md'yi değiştirir.

const viewer = createViewer();

const panel = createPanel({
  title: "CesiumJS Entity Örnekleri",
  description:
    "Bu, ortak başlangıç branch'idir. Her Entity özelliği için ayrı bir " +
    "<code>cesium/hatice/&lt;ozellik&gt;</code> branch'i vardır. Listeyi README.md dosyasında bulabilirsiniz.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const entity = viewer.entities.add({
  name: "Başlangıç noktası",
  position: deg(HOME.lon, HOME.lat, 0),
  point: { pixelSize: 14, color: Cesium.Color.RED, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: {
    text: "Kocaeli Üniversitesi",
    font: "16px sans-serif",
    pixelOffset: new Cesium.Cartesian2(0, -24),
    fillColor: Cesium.Color.WHITE,
    outlineColor: Cesium.Color.BLACK,
    outlineWidth: 3,
    style: Cesium.LabelStyle.FILL_AND_OUTLINE,
  },
});

panel
  .section("Kurulum kontrolü")
  .note("Haritada kırmızı bir nokta görüyorsanız Cesium kurulumu doğru çalışıyor demektir.")
  .button("Noktaya uç", () => flyHome(viewer, { range: 2500, duration: 1.5 }));

panel.log("Cesium sürümü:", Cesium.VERSION);
panel.log("Eklenen entity id:", entity.id);
flyHome(viewer, { range: 2500 });
