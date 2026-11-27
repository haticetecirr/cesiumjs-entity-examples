import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";

// Entity.show
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.show",
  description:
    "<code>show</code> (boolean, varsayılan true): entity'nin ve içindeki <b>tüm</b> graphics'lerin görünürlüğü. " +
    "Her graphics'in kendi <code>show</code> değeri de vardır; bir graphics yalnızca ikisi de true iken görünür.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

// Tek entity içinde dört graphics: nokta, etiket, menzil elipsi ve yere inen çizgi.
const uav = viewer.entities.add({
  name: "İHA-1",
  show: true,
  position: offset(0, 0, 300),
  point: { pixelSize: 16, color: Cesium.Color.RED, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: "İHA-1", font: "16px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -24), showBackground: true },
  ellipse: { semiMajorAxis: 600, semiMinorAxis: 600, material: Cesium.Color.RED.withAlpha(0.25), height: 0 },
  polyline: { positions: [offset(0, 0, 0), offset(0, 0, 300)], width: 2, material: Cesium.Color.WHITE },
});

// Karşılaştırma için her zaman görünen ikinci bir entity.
viewer.entities.add({
  name: "Yer istasyonu",
  position: offset(-900, -400, 0),
  point: { pixelSize: 12, color: Cesium.Color.LIME },
  label: { text: "Yer istasyonu", font: "14px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -20) },
});

const logState = () =>
  panel.log(
    "entity.show =",
    uav.show,
    "| isShowing =",
    uav.isShowing,
    "| point/label/ellipse/polyline.show =",
    ["point", "label", "ellipse", "polyline"]
      .map((k) => Cesium.Property.getValueOrDefault(uav[k].show, viewer.clock.currentTime, true))
      .join("/"),
  );

panel
  .section("Entity seviyesi")
  .checkbox("show", true, (v) => {
    uav.show = v;
    logState();
  })
  .button("Yanıp sönme (5 kez)", () => {
    let n = 0;
    const timer = setInterval(() => {
      uav.show = !uav.show;
      if (++n === 10) clearInterval(timer);
    }, 300);
    panel.log("entity.show 300 ms aralıkla değiştiriliyor (uyarı/alarm efekti).");
  });

flyHome(viewer, { range: 3000, pitch: -40 });
logState();

panel.section(
  "Graphics seviyesi",
  "Entity.show false iken bu kutuları açmak hiçbir şeyi göstermez: entity.show tüm graphics'leri ezer.",
);
for (const key of ["point", "label", "ellipse", "polyline"]) {
  panel.checkbox(`${key}.show`, true, (v) => {
    uav[key].show = v;
    logState();
  });
}

panel
  .section("Koleksiyon seviyesi", "viewer.entities.show false olursa koleksiyondaki tüm entity'ler gizlenir.")
  .checkbox("viewer.entities.show", true, (v) => {
    viewer.entities.show = v;
    panel.log("viewer.entities.show =", v, "| İHA isShowing =", uav.isShowing);
  })
  .button("Görünen entity'leri say", () => {
    const visible = viewer.entities.values.filter((e) => e.isShowing);
    panel.log(`isShowing === true olan ${visible.length}/${viewer.entities.values.length} entity:`, visible.map((e) => e.name).join(", "));
  });
