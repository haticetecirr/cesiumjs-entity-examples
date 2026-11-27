import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";

// Entity.id
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.id",
  description:
    "<code>id</code> (string): entity'nin koleksiyon içindeki benzersiz kimliği. Verilmezse Cesium otomatik bir GUID üretir. " +
    "Görsel bir etkisi yoktur; sonuçlar Çıktı kutusunda ve konsolda gösterilir.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

let slot = 0;
function addPoint(options) {
  const east = (slot % 5) * 300 - 600;
  const north = Math.floor(slot / 5) * -300 + 300;
  slot++;
  const entity = viewer.entities.add({
    ...options,
    position: offset(east, north, 0),
    point: { pixelSize: 14, color: Cesium.Color.ORANGE, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
    label: {
      text: options.id ?? "(otomatik id)",
      font: "13px monospace",
      pixelOffset: new Cesium.Cartesian2(0, -22),
      showBackground: true,
    },
  });
  // Etiketi otomatik üretilen id ile güncelle.
  entity.label.text = entity.id;
  return entity;
}

// 1) id verilmeden: Cesium GUID üretir.
const auto = addPoint({ name: "Otomatik id" });
panel.log("id verilmedi → otomatik GUID:", auto.id);

// 2) Özel id ile: sistemde anlamlı bir anahtar (ör. İHA seri numarası).
const custom = addPoint({ id: "iha-001", name: "İHA 001" });
panel.log('id: "iha-001" → entity.id =', custom.id);

flyHome(viewer, { range: 2500, pitch: -60 });

let inputId = "iha-001";
panel
  .section("Koleksiyon işlemleri", "id, entity'yi koleksiyonda bulmak ve silmek için anahtardır.")
  .text("id", inputId, (v) => (inputId = v.trim()), "aranacak / eklenecek id")
  .button("getById", () => {
    const e = viewer.entities.getById(inputId);
    panel.log(`entities.getById("${inputId}") →`, e ? `bulundu (name: ${e.name})` : "undefined");
    if (e) viewer.selectedEntity = e;
  })
  .button("removeById", () => {
    const removed = viewer.entities.removeById(inputId);
    panel.log(`entities.removeById("${inputId}") →`, removed);
  })
  .button("Bu id ile yeni entity ekle", () => {
    try {
      const e = addPoint({ id: inputId || undefined, name: `Yeni (${inputId || "otomatik"})` });
      panel.log("Eklendi, entity.id =", e.id);
    } catch (err) {
      // Aynı id'den ikinci kez eklenirse Cesium RuntimeError fırlatır.
      panel.log("HATA:", err.name, "-", err.message);
    }
  })
  .button("Tüm id'leri listele", () => {
    panel.log("Koleksiyondaki id'ler:", viewer.entities.values.map((e) => e.id).join(", "));
  });

panel
  .section("id salt okunurdur", "Entity oluşturulduktan sonra id değiştirilemez.")
  .button('custom.id = "yeni-id" dene', () => {
    try {
      custom.id = "yeni-id";
      panel.log("Atama sonrası entity.id =", custom.id, "(değişmedi)");
    } catch (err) {
      panel.log("HATA:", err.name, "-", err.message, "| entity.id hâlâ", custom.id);
    }
  });

panel
  .section("Seçim", "Haritada bir noktaya tıklayın: seçilen entity'nin id'si yazdırılır.")
  .note("Örnek kullanım: bir İHA listesinde tıklanan satırın id'si ile <code>getById</code> çağrılıp kamera o İHA'ya yöneltilebilir.");

viewer.selectedEntityChanged.addEventListener((e) => {
  if (e) panel.log("Seçilen entity → id:", e.id, "| name:", e.name);
});
