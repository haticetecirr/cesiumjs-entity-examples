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

const command = viewer.entities.add({ id: "komuta", name: "Komuta" });

/** child.parent = parent ataması bir döngü oluşturur mu? */
function wouldCreateCycle(child, parent) {
  for (let p = parent; p; p = p.parent) {
    if (p === child) return true;
  }
  return false;
}
panel
  .section(
    "İç içe hiyerarşi",
    "Filo A ve B'yi 'Komuta' altına bağlayınca Komuta gizlendiğinde iki filonun tüm İHA'ları gizlenir.",
  )
  .button("Filoları Komuta altına bağla", () => {
    fleetA.parent = command;
    fleetB.parent = command;
    panel.log("filo-a.parent = filo-b.parent = komuta");
  })
  .checkbox("Komuta.show", true, (v) => {
    command.show = v;
    panel.log("komuta.show =", v);
    logState();
  })
  .button("Döngü kontrolü: komuta.parent = iha-a1", () => {
    // Cesium parent döngüsünü engellemez; döngü oluşursa isShowing sonsuz özyinelemeye
    // girer ve "Maximum call stack size exceeded" ile render durur. Bu yüzden önce kontrol edilir.
    if (wouldCreateCycle(command, a1)) {
      panel.log("UYARI: komuta.parent = iha-a1 döngü oluşturur (iha-a1 → filo-a → komuta → iha-a1). Atama yapılmadı.");
    } else {
      command.parent = a1;
      panel.log("komuta.parent = iha-a1");
    }
  })
  .note(
    "Not: parent yalnızca görünürlüğü etkiler. Ebeveynin position/orientation değeri çocuklara uygulanmaz; " +
      "aşağıdaki düğme Filo A'ya konum verir ama çocuklar yerinde kalır.",
  )
  .button("Filo A'ya position ver", () => {
    fleetA.position = offset(0, 900, 0);
    fleetA.point = { pixelSize: 20, color: Cesium.Color.YELLOW };
    panel.log("filo-a.position verildi → iha-a1 konumu değişmedi:", a1.position.getValue(viewer.clock.currentTime));
  });
