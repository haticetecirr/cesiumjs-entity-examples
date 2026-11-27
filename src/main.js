import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";

// Entity.parent
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.parent",
  description:
    "<code>parent</code> (Entity): entity'yi başka bir entity'nin altına bağlar. Çocuk, ebeveyni gizlenince gizlenir " +
    "(<code>isShowing</code>). Konum ve diğer özellikler kalıtılmaz.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

// Graphics'i olmayan, yalnızca grup görevi gören ebeveynler.
const fleetA = viewer.entities.add({ id: "filo-a", name: "Filo A" });
const fleetB = viewer.entities.add({ id: "filo-b", name: "Filo B" });

function addUav(id, east, north, parent, color) {
  return viewer.entities.add({
    id,
    name: id,
    parent,
    position: offset(east, north, 0),
    point: { pixelSize: 14, color, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
    label: {
      text: new Cesium.CallbackProperty(() => `${id} (parent: ${uavParent(id)})`, false),
      font: "13px sans-serif",
      pixelOffset: new Cesium.Cartesian2(0, -22),
      showBackground: true,
    },
  });
}
const uavParent = (id) => viewer.entities.getById(id)?.parent?.name ?? "yok";

const a1 = addUav("iha-a1", -700, 300, fleetA, Cesium.Color.DEEPSKYBLUE);
const a2 = addUav("iha-a2", -700, -300, fleetA, Cesium.Color.DEEPSKYBLUE);
const b1 = addUav("iha-b1", 700, 300, fleetB, Cesium.Color.ORANGE);
const b2 = addUav("iha-b2", 700, -300, fleetB, Cesium.Color.ORANGE);
const loner = addUav("iha-x", 0, 0, undefined, Cesium.Color.LIGHTGRAY);
const uavs = [a1, a2, b1, b2, loner];

const logState = () =>
  panel.log(uavs.map((e) => `${e.id}: ${e.isShowing ? "görünür" : "gizli"}`).join(" | "));

panel.log("iha-a1.parent =", a1.parent.name, "| iha-x.parent =", loner.parent);
flyHome(viewer, { range: 3000, pitch: -60 });

panel
  .section("Görünürlük kalıtımı", "Ebeveyn gizlenince çocuklarının show değeri true kalsa bile isShowing false olur.")
  .checkbox("Filo A.show", true, (v) => {
    fleetA.show = v;
    panel.log("filo-a.show =", v);
    logState();
  })
  .checkbox("Filo B.show", true, (v) => {
    fleetB.show = v;
    panel.log("filo-b.show =", v);
    logState();
  })
  .checkbox("iha-a1.show", true, (v) => {
    a1.show = v;
    panel.log("iha-a1.show =", v, "(yalnızca kendisi)");
    logState();
  });

panel
  .section("Ebeveyn değiştirme", "parent çalışırken değiştirilebilir. iha-x'i bir filoya bağlayın ve filoyu gizleyin.")
  .select(
    "iha-x.parent",
    { "undefined (ebeveyn yok)": undefined, "Filo A": fleetA, "Filo B": fleetB },
    "undefined (ebeveyn yok)",
    (v, k) => {
      loner.parent = v;
      panel.log("iha-x.parent =", k);
      logState();
    },
  )
  .button("Çocukları listele", () => {
    for (const fleet of [fleetA, fleetB]) {
      const children = viewer.entities.values.filter((e) => e.parent === fleet).map((e) => e.id);
      panel.log(`${fleet.name} çocukları:`, children.join(", ") || "(yok)");
    }
  });
