[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.properties`

## Açıklama

`properties`, entity'ye **kullanıcı tanımlı veriler** (öznitelikler) eklemek için kullanılan bir
`PropertyBag`'dir. Seri numarası, model, görev türü, batarya seviyesi gibi uygulamaya özel
bilgiler burada tutulur. Düz bir JavaScript nesnesi verilebilir; Cesium her alanı bir
`Property`'ye çevirir. Doğrudan görsel etkisi yoktur, ancak değerler sorgulama, filtreleme ve
stil kurallarında (ör. bataryaya göre renk) kullanılır. GeoJSON/KML/CZML'den yüklenen
verilerin öznitelikleri de buraya yerleşir.

- **Kabul ettiği tür:** `PropertyBag | Object.<string, *>`
- **Varsayılan:** `undefined`
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions), [PropertyBag](https://cesium.com/learn/cesiumjs/ref-doc/PropertyBag.html)

```js
const iha = viewer.entities.add({
  position,
  point: { pixelSize: 12 },
  properties: { seriNo: "KOU-001", gorev: "Keşif", batarya: 82 },
});
iha.properties.batarya.getValue(viewer.clock.currentTime); // 82
iha.properties.addProperty("irtifaLimiti", 120);
```

## Denenen değerler

| İşlem | Değer | Sonuç |
|---|---|---|
| Düz nesne ile oluşturma | `{ seriNo, model, gorev, batarya }` | `PropertyBag`'e çevrilir; `propertyNames` = seriNo, model, gorev, batarya. |
| Okuma | `properties.batarya.getValue(time)` | Her İHA'nın verisi JSON olarak Çıktı kutusuna yazılır. |
| Stil | `CallbackProperty` içinde `batarya` | <25 kırmızı, <50 turuncu, diğerleri yeşil nokta; etikette görev ve batarya. |
| Sorgu | `batarya < 50`, `gorev === "Keşif"` | Koşula uyan İHA'lar listelenir. |
| Değer değiştirme | `iha-2.properties.batarya = 0 – 100` | Nokta rengi ve etiket anında güncellenir. |
| `addProperty` / `hasProperty` / `removeProperty` | `"irtifaLimiti"`, `120` | Alan eklenir, kontrol edilir, silinir; `definitionChanged` olayı tetiklenir. |
| Zamana bağlı değer | `SampledProperty(Number)`: 100 → 10 | iha-1'in bataryası uçuş boyunca düşer, rengi yeşil → turuncu → kırmızı olur. |
| Seçim | haritada tıklama | Seçilen İHA'nın tüm properties değerleri yazdırılır. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/properties
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![properties ekran görüntüsü](docs/properties.png)

*Ekran görüntüsü: t = 80 s'de `SampledProperty` ile iha-1'in bataryası %40'a düştü (turuncu); `addProperty` ve `batarya < 50` sorgusu Çıktı kutusunda.*

- Düz nesne olarak verilen `properties`, Cesium tarafından `PropertyBag`'e çevrilir; her alan `ConstantProperty` olur ve `getValue(time)` ile okunur.
- `properties` görsel bir şey çizmez; ancak `CallbackProperty` ile graphics'lerin rengi, boyutu veya metni bu verilerden türetilebilir.
- Alanlar da `Property` olabildiği için zamanla değişen veriler (batarya, sinyal gücü) `SampledProperty` ile zaman çizelgesine bağlanabilir.
- `addProperty`, `removeProperty` ve bir alana yeni değer atanması `PropertyBag.definitionChanged` olayını tetikler; arayüz bu olayla güncel tutulabilir.
