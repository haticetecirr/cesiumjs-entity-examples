import * as Cesium from "cesium";
import { createViewer, createPanel, offset, flyHome } from "./common/index.js";

// Entity.description
// https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions

const viewer = createViewer();
const panel = createPanel({
  title: "Entity.description",
  description:
    "<code>description</code> (string | Property): entity seçildiğinde sağ üstteki InfoBox'ta gösterilen HTML içerik. " +
    "Haritadaki noktaya tıklayın veya aşağıdan bir içerik seçin.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions",
});

const uav = viewer.entities.add({
  name: "İHA-1",
  position: offset(0, 0, 0),
  point: { pixelSize: 16, color: Cesium.Color.ORANGE, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: "İHA-1 (tıklayın)", font: "14px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -22), showBackground: true },
  description: "Keşif görevindeki İHA. Bu açıklama düz metindir.",
});

viewer.selectedEntity = uav;
flyHome(viewer, { range: 2000, pitch: -60 });

const telemetryTable = `
  <table class="cesium-infoBox-defaultTable">
    <tr><th>Seri no</th><td>KOU-İHA-001</td></tr>
    <tr><th>Görev</th><td>Alan tarama</td></tr>
    <tr><th>İrtifa</th><td>300 m</td></tr>
    <tr><th>Batarya</th><td><span style="color:#81c995">%82</span></td></tr>
  </table>`;

const DESCRIPTIONS = {
  "Düz metin": "Keşif görevindeki İHA. Bu açıklama düz metindir.",
  "HTML tablo (telemetri)": telemetryTable,
  "HTML: resim + bağlantı": `
    <p><img src="${new URL("cesium/Assets/Images/cesium_credit.png", document.baseURI).href}" style="height:32px"></p>
    <p>Ayrıntılı bilgi için <a href="https://cesium.com/learn/cesiumjs/ref-doc/Entity.html" target="_blank">Entity dokümantasyonu</a>.</p>`,
  "<script> içeren HTML": `<p>Aşağıdaki script çalışmaz:</p><script>parent.document.title = "HACKED"<\/script><p>InfoBox iframe'i sandbox içindedir.</p>`,
  "undefined (açıklama yok)": undefined,
};

panel
  .section("Statik içerik", "string doğrudan verilir; Cesium onu ConstantProperty'ye çevirir.")
  .select("description", DESCRIPTIONS, "Düz metin", (v, k) => {
    uav.description = v;
    viewer.selectedEntity = undefined;
    viewer.selectedEntity = uav;
    panel.log("entity.description =", k, "| sayfa başlığı:", document.title);
  });

let altitude = 300;
let battery = 82;
const liveDescription = new Cesium.CallbackProperty(
  () => `
  <table class="cesium-infoBox-defaultTable">
    <tr><th>Saat</th><td>${new Date().toLocaleTimeString("tr-TR")}</td></tr>
    <tr><th>İrtifa</th><td>${altitude.toFixed(1)} m</td></tr>
    <tr><th>Batarya</th><td>%${battery.toFixed(1)}</td></tr>
  </table>`,
  false,
);
setInterval(() => {
  altitude = 300 + 20 * Math.sin(Date.now() / 2000);
  battery = Math.max(0, battery - 0.05);
}, 250);

panel
  .section("Dinamik içerik", "CallbackProperty her karede yeniden hesaplanır; InfoBox canlı telemetri gibi güncellenir.")
  .button("Canlı telemetri (CallbackProperty)", () => {
    uav.description = liveDescription;
    viewer.selectedEntity = undefined;
    viewer.selectedEntity = uav;
    panel.log("entity.description = CallbackProperty (saat, irtifa, batarya her saniye değişir)");
  })
  .button("Değeri oku (getValue)", () => {
    const html = uav.description?.getValue(viewer.clock.currentTime);
    panel.log("description.getValue() →", html ? html.replace(/\s+/g, " ").trim().slice(0, 160) + "…" : "undefined");
  });

viewer.selectedEntityChanged.addEventListener((e) => {
  if (e) panel.log("InfoBox açıldı → başlık:", e.name);
});
