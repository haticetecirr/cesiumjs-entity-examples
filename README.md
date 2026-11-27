[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.name`

## Açıklama

`name`, entity'ye verilen **insan tarafından okunabilir addır**. `id`'den farklı olarak benzersiz
olması gerekmez ve sonradan değiştirilebilir. Haritada bir entity seçildiğinde InfoBox
penceresinin başlığında gösterilir (name yoksa başlıkta id görünür). Arayüzlerde listeleme,
arama ve etiket metni olarak kullanılır.

- **Kabul ettiği tür:** `string`
- **Varsayılan:** `undefined`
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
const e = viewer.entities.add({ name: "Keşif İHA-1", position, point: { pixelSize: 10 } });
e.name = "Gözetleme İHA"; // çalışırken değiştirilebilir
```

## Denenen değerler

| Durum | Değer | Sonuç |
|---|---|---|
| Ad verildi | `"Keşif İHA-1"`, `"Keşif İHA-2"` | InfoBox başlığında ve etikette görünür. |
| Ad verilmedi | `undefined` | InfoBox başlığında id gösterilir, etikette "name: undefined". |
| Aynı ad iki entity'de | `"Keşif İHA-1"` × 2 | Hata yok; id'leri farklı iki entity oluşur. |
| Çalışırken değiştirme | metin kutusundaki değer | InfoBox başlığı ve etiket anında güncellenir, `definitionChanged` olayı tetiklenir. |
| `name = undefined` | – | Başlık id'ye döner. |
| Arama | "içerir" ve "tam eşleşme" | Ada göre filtrelenen entity listesi yazdırılır. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/name
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![name ekran görüntüsü](docs/name.png)

*Ekran görüntüsü: seçili entity'nin adı "Gözetleme İHA" yapıldı; InfoBox başlığı ve etiket güncellendi, `definitionChanged` olayı ve arama sonuçları Çıktı kutusunda.*

- `name` benzersiz olmadığından iki entity aynı adı taşıyabilir; entity'yi kesin olarak bulmak için `id` kullanılmalıdır.
- Ad değiştirildiğinde `Entity.definitionChanged` olayı `"name"` özelliği için tetiklenir; arayüz listeleri bu olayla senkron tutulabilir.
- Etiket metni `CallbackProperty` ile `entity.name`'den okunduğu için ad değişince etiket de otomatik değişir.
