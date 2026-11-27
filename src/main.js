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

// Nokta rengi ve etiket, properties.batarya değerinden her karede hesaplanır.
for (const e of fleet) {
  e.point.color = new Cesium.CallbackProperty((time) => {
    const b = e.properties.batarya.getValue(time);
    return b < 25 ? Cesium.Color.RED : b < 50 ? Cesium.Color.ORANGE : Cesium.Color.LIME;
  }, false);
  e.label.text = new Cesium.CallbackProperty(
    (time) => `${e.id} | ${e.properties.gorev.getValue(time)} | %${Math.round(e.properties.batarya.getValue(time))}`,
    false,
  );
}

panel
  .section("Veriye göre stil ve sorgu", "Nokta rengi properties.batarya değerinden hesaplanır: <25 kırmızı, <50 turuncu, diğerleri yeşil.")
  .button("batarya < 50 olanları bul", () => {
    const low = fleet.filter((e) => e.properties.batarya.getValue(now()) < 50);
    panel.log("batarya < 50:", low.map((e) => `${e.id} (%${Math.round(e.properties.batarya.getValue(now()))})`).join(", "));
  })
  .button('gorev === "Keşif" olanları bul', () => {
    const found = fleet.filter((e) => e.properties.gorev.getValue(now()) === "Keşif");
    panel.log('gorev === "Keşif":', found.map((e) => e.id).join(", "));
  })
  .slider("iha-2 batarya", { min: 0, max: 100, value: 45, hint: "properties.batarya" }, (v) => {
    fleet[1].properties.batarya = v;
    panel.log("iha-2.properties.batarya =", v);
  });

panel
  .section("PropertyBag işlemleri")
  .button('addProperty("irtifaLimiti", 120)', () => {
    const bag = fleet[0].properties;
    if (bag.hasProperty("irtifaLimiti")) return panel.log("iha-1 zaten irtifaLimiti'ne sahip.");
    bag.addProperty("irtifaLimiti", 120);
    panel.log("iha-1.properties.addProperty('irtifaLimiti', 120) → propertyNames:", bag.propertyNames.join(", "));
  })
  .button('hasProperty("irtifaLimiti")', () => {
    panel.log("iha-1.properties.hasProperty('irtifaLimiti') →", fleet[0].properties.hasProperty("irtifaLimiti"));
  })
  .button('removeProperty("irtifaLimiti")', () => {
    const bag = fleet[0].properties;
    if (!bag.hasProperty("irtifaLimiti")) return panel.log("Silinecek irtifaLimiti yok.");
    bag.removeProperty("irtifaLimiti");
    panel.log("removeProperty sonrası propertyNames:", bag.propertyNames.join(", "));
  })
  .button("Tümünü yazdır", () => fleet.forEach(dump));

fleet[0].properties.definitionChanged.addEventListener(() => panel.log("iha-1.properties.definitionChanged tetiklendi"));

panel
  .section(
    "Zamana bağlı değer",
    "properties içindeki bir değer de Property olabilir. SampledProperty ile iha-1'in bataryası uçuş boyunca %100'den %10'a düşer.",
  )
  .button("iha-1.batarya = SampledProperty", () => {
    const battery = new Cesium.SampledProperty(Number);
    battery.addSample(start, 100);
    battery.addSample(stop, 10);
    fleet[0].properties.batarya = battery;
    viewer.clock.shouldAnimate = true;
    panel.log("iha-1.properties.batarya = SampledProperty(100 → 10). Zaman ilerledikçe renk yeşil → turuncu → kırmızı.");
  })
  .button("Şu anki bataryayı yazdır", () => {
    panel.log(
      `t = ${Cesium.JulianDate.secondsDifference(now(), start).toFixed(0)} s → iha-1 batarya:`,
      fleet[0].properties.batarya.getValue(now()).toFixed(1),
    );
  });

viewer.selectedEntityChanged.addEventListener((e) => e?.properties && dump(e));
