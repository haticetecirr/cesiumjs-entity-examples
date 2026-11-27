[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.description`

## Açıklama

`description`, entity seçildiğinde (haritada tıklandığında) Viewer'ın sağ üstündeki
**InfoBox** penceresinde gösterilen **HTML içeriktir**. Düz metin, tablo, resim ve bağlantı
içerebilir. `Property` olarak verildiğinde zamana veya uygulama durumuna göre değişebilir
(ör. canlı telemetri). Haritada görünen geometriyi etkilemez.

- **Kabul ettiği tür:** `Property | string`
- **Varsayılan:** `undefined`
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
viewer.entities.add({
  name: "İHA-1",
  position,
  point: { pixelSize: 12 },
  description: `<table class="cesium-infoBox-defaultTable"><tr><th>İrtifa</th><td>300 m</td></tr></table>`,
});
```

## Denenen değerler

| Değer | Tür | Sonuç |
|---|---|---|
| Düz metin | string | InfoBox'ta paragraf olarak görünür. |
| HTML tablo | string | Cesium'un `cesium-infoBox-defaultTable` stiliyle telemetri tablosu. |
| Resim + bağlantı | string | `<img>` ve `<a>` etiketleri çalışır; bağlantı yeni sekmede açılır. |
| `<script>` içeren HTML | string | Script **çalışmaz**: InfoBox içeriği sandbox'lı bir iframe'de gösterilir (sayfa başlığı değişmez). |
| `undefined` | – | InfoBox yalnızca başlıkla açılır. |
| Canlı telemetri | `CallbackProperty` | İçerik her karede yeniden üretilir; saat, irtifa ve batarya InfoBox'ta canlı değişir. |
| `getValue(time)` | – | Property'nin o anki HTML değeri Çıktı kutusuna yazılır. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/description
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![description ekran görüntüsü](docs/description.png)

*Ekran görüntüsü: `CallbackProperty` ile canlı telemetri tablosu InfoBox'ta.*

- string verilen açıklama Cesium tarafından `ConstantProperty`'ye çevrilir; `entity.description.getValue()` ile okunabilir.
- InfoBox iframe'i sandbox içinde çalıştığından açıklamadaki `<script>` etiketleri çalıştırılmaz. Kullanıcıdan gelen verilerle açıklama üretirken yine de HTML kaçışı yapılması önerilir.
- `CallbackProperty` ile açıklama her karede yeniden hesaplandığı için İHA telemetrisi gibi değişen veriler ek kod olmadan InfoBox'ta güncel kalır.
- Açıklama değiştirildiğinde açık olan InfoBox'ın yenilenmesi için örnekte entity seçimi kaldırılıp tekrar seçilir.
