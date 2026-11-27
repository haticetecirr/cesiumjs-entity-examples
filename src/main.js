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
      text: new Cesium.CallbackProperty(() => entity(east, north)?.name ?? "name: undefined", false),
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

let newName = "Gözetleme İHA";
panel
  .section("Adı değiştir", "Önce haritada bir noktaya tıklayın. name çalışırken değiştirilebilir; InfoBox başlığı ve etiket güncellenir.")
  .text("name", newName, (v) => (newName = v))
  .button("Seçili entity'ye uygula", () => {
    const e = viewer.selectedEntity;
    if (!e) return panel.log("Önce bir entity seçin.");
    const old = e.name;
    e.name = newName;
    panel.log(`entity.name: "${old}" → "${e.name}"`);
  })
  .button("name = undefined", () => {
    const e = viewer.selectedEntity;
    if (!e) return panel.log("Önce bir entity seçin.");
    e.name = undefined;
    panel.log("entity.name = undefined → InfoBox başlığında id gösterilir:", e.id);
  });

let query = "Keşif";
panel
  .section("Ada göre arama", "name benzersiz olmadığı için aynı adı taşıyan birden çok entity bulunabilir.")
  .text("aranan", query, (v) => (query = v))
  .button("İçerenleri bul", () => {
    const found = viewer.entities.values.filter((e) => e.name?.includes(query));
    panel.log(`name içinde "${query}" geçen ${found.length} entity:`, found.map((e) => e.name).join(", "));
  })
  .button('Tam eşleşme: "Keşif İHA-1"', () => {
    const found = viewer.entities.values.filter((e) => e.name === "Keşif İHA-1");
    panel.log('name === "Keşif İHA-1" →', found.length, "entity (id'leri farklı):", found.map((e) => e.id.slice(0, 8)).join(", "));
  });

// name değiştiğinde Entity.definitionChanged olayı tetiklenir.
viewer.entities.values.forEach((e) =>
  e.definitionChanged.addEventListener((ent, prop, value, old) => {
    if (prop === "name") panel.log(`definitionChanged → "${prop}": "${old}" → "${value}"`);
  }),
);

viewer.selectedEntityChanged.addEventListener((e) => {
  if (e) panel.log("Seçildi → name:", e.name, "| InfoBox başlığı:", e.name ?? e.id);
});
