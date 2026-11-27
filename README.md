[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.path` (PathGraphics)

## Açıklama

`path`, konumu zamana bağlı olan (ör. `SampledPositionProperty`) bir entity'nin **geçtiği ve
geçeceği yolu** çizgi olarak gösterir. İHA'nın uçuş izini (iz kuyruğu), planlanan rotanın
kalan kısmını veya bir uydunun yörüngesini göstermek için kullanılır. Path'in çalışması için
entity'nin `position` değeri zamana göre değişmelidir.

- **Kabul ettiği tür:** `PathGraphics | PathGraphics.ConstructorOptions`
- **Dokümantasyon:** [PathGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PathGraphics.html#.ConstructorOptions)
- Örnekte `src/common/flight.js` içindeki 120 saniyelik dairesel uçuş ve CesiumDrone modeli kullanılır.

```js
viewer.entities.add({
  position: sampledPosition, // SampledPositionProperty
  model: { uri: "models/CesiumDrone.glb", minimumPixelSize: 48 },
  path: { leadTime: 0, trailTime: 60, width: 4, material: Cesium.Color.YELLOW },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Yolu gösterir/gizler. |
| `leadTime` | number (saniye) | `undefined` | 0 – 120 | Entity'nin önünde (gelecekte) çizilecek süre. |
| `trailTime` | number (saniye) | `undefined` | 0 – 120 | Entity'nin arkasında (geçmişte) çizilecek süre. |
| `width` | number | `1.0` | 1 – 20 piksel | Çizgi kalınlığı. |
| `resolution` | number (saniye) | `60` | 1 – 60 | Konumdan örnek alma adımının üst sınırı. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | düz renk, Glow, Outline, Dash, Arrow, Stripe | Çizgi malzemesi. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `relativeTo` | string | `undefined` | undefined, `"FIXED"`, `"INERTIAL"`, `"arac-1"` | Yolun çizileceği referans çerçevesi; bir entity id'si verilirse yol o entity'ye göre çizilir. |
| `materialMode` | PathMode | `WHOLE` | undefined, WHOLE, PORTIONS | Zamana göre değişen materyalin yolun tamamına mı, parçalarına mı uygulanacağı. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/path
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![path ekran görüntüsü](docs/path.png)

*Ekran görüntüsü: `materialMode = PORTIONS` (0–40 s yeşil, 40–80 s turuncu, 80–120 s kırmızı), `width = 8`, tüm yol görünüyor.*

- `trailTime = 60`, `leadTime = 0` ile İHA'nın arkasında son 60 saniyelik iz kuyruğu oluşur ve İHA ilerledikçe kuyruk da taşınır.
- `leadTime` artırıldığında İHA'nın henüz gitmediği rota da önceden çizilir; ikisi 120 olduğunda tüm rota görünür.
- `materialMode = WHOLE` iken yolun tamamı o anki zamana karşılık gelen renge boyanır ve renk zamanla değişir. `PORTIONS` seçildiğinde her parça kendi zaman aralığının renginde çizilir; uçuş evreleri (kalkış, görev, dönüş) haritada ayırt edilebilir.
- `relativeTo = "arac-1"` seçildiğinde İHA'nın yolu yeşil yer aracına göre çizilir: araç doğuya ilerledikçe yol da araçla birlikte kayar ve daire şekli bozulur. `"INERTIAL"` ile yol dünyanın dönüşünden bağımsız (uzaya sabit) çerçevede çizilir; birkaç dakikalık bu uçuşta fark çok küçüktür, uydu yörüngelerinde belirgindir.
- `resolution` büyüdükçe yol daha az noktayla çizilir; bu örnekte konum örnekleri 5 saniye aralıklı olduğundan küçük değerlerde fark azdır.
