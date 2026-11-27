[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.id`

## Açıklama

`id`, bir entity'nin **koleksiyon içindeki benzersiz kimliğidir**. Verilmezse Cesium otomatik
olarak bir GUID (ör. `3f2b9c1e-...`) üretir. Aynı `EntityCollection` içinde iki entity aynı
id'ye sahip olamaz. Görsel bir etkisi yoktur; entity'yi bulmak (`getById`), silmek
(`removeById`), seçilen nesneyi tanımak ve harici sistemlerdeki kayıtlarla (ör. İHA seri
numarası, telemetri anahtarı) eşleştirmek için kullanılır.

- **Kabul ettiği tür:** `string`
- **Varsayılan:** otomatik üretilen GUID
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
const iha = viewer.entities.add({ id: "iha-001", name: "İHA 001", position, point: { pixelSize: 10 } });
viewer.entities.getById("iha-001"); // → iha
viewer.entities.removeById("iha-001"); // → true
```

## Denenen değerler

| Durum | Değer | Sonuç |
|---|---|---|
| id verilmedi | `undefined` | Otomatik GUID üretilir (etiketlerde ve Çıktı kutusunda görünür). |
| Özel id | `"iha-001"` | `entity.id === "iha-001"`. |
| `getById` | var olan / olmayan id | Entity veya `undefined` döner. Bulunan entity seçilir. |
| `removeById` | var olan / olmayan id | `true` / `false` döner. |
| Aynı id ile ikinci ekleme | `"iha-001"` | `DeveloperError: An entity with id iha-001 already exists in this collection.` |
| Sonradan değiştirme | `entity.id = "yeni-id"` | `TypeError: Cannot set property id of #<Entity> which has only a getter`; id değişmez. |
| Haritada tıklama | – | `selectedEntityChanged` ile seçilen entity'nin id'si yazdırılır. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/id
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![id ekran görüntüsü](docs/id.png)

*Ekran görüntüsü: otomatik GUID ve `iha-001` ile oluşturulan entity'ler; `getById`, aynı id ile tekrar ekleme denemesi ve id listesi Çıktı kutusunda.*

- id verilmezse etiketlerde görülen uzun GUID'ler oluşur; bunlar her çalıştırmada değişir. Kalıcı bir anahtar gerekiyorsa id mutlaka elle verilmelidir.
- Aynı id ile ikinci bir entity eklemek `DeveloperError` fırlatır; dışarıdan gelen veriler (ör. telemetri) eklenirken önce `getById` ile var olup olmadığı kontrol edilmelidir.
- `removeById` sonrasında aynı id tekrar kullanılabilir.
- id yalnızca getter'a sahip olduğu için oluşturulduktan sonra değiştirilemez (ES modüllerinde katı mod nedeniyle `TypeError` alınır); farklı bir id gerekiyorsa entity silinip yeniden eklenmelidir.
