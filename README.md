[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.rectangle` (RectangleGraphics)

## Açıklama

`rectangle`, **batı, güney, doğu, kuzey** sınırlarıyla tanımlanan coğrafi bir dikdörtgen
(kartografik dikdörtgen) çizer. Kenarları enlem/boylam çizgilerini takip eder. Görev alanı,
tarama bölgesi veya harita kapsamı göstermek için kullanılır. `Entity.position` gerekmez.

- **Kabul ettiği tür:** `RectangleGraphics | RectangleGraphics.ConstructorOptions`
- **Dokümantasyon:** [RectangleGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/RectangleGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  rectangle: {
    coordinates: Cesium.Rectangle.fromDegrees(29.93, 40.816, 29.95, 40.828),
    material: Cesium.Color.GREEN.withAlpha(0.5),
    extrudedHeight: 200,
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `coordinates` | Rectangle | – | genişlik 0.002° – 0.05°, yükseklik 0.002° – 0.05° | Dikdörtgenin sınırları (radyan; `fromDegrees` ile dereceden üretilir). |
| `height` | number | `0` | 0 – 1000 m | Yüzeyin yüksekliği. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | `height` referansı. |
| `extrudedHeight` | number | `undefined` | 0 (undefined) – 1000 m | Hacim için uzatma yüksekliği. |
| `extrudedHeightReference` | HeightReference | `NONE` | 7 değerin tümü | `extrudedHeight` referansı. |
| `rotation` | number (radyan) | `0` | 0° – 90° | Dikdörtgeni merkezi etrafında döndürür. |
| `stRotation` | number (radyan) | `0` | 0° – 180° | Yalnızca dokuyu döndürür. |
| `granularity` | number (radyan) | `π/180` | 0.0005 – 0.05 | Kenarlar boyunca nokta aralığı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgisi. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `classificationType` | ClassificationType | `BOTH` | 3 değer | Yere çizilen dikdörtgenin araziye/3D Tiles'a uygulanması. |
| `zIndex` | number | `0` | 0 – 2 | Çakışan yer dikdörtgenlerinin sıralaması. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/rectangle
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![rectangle ekran görüntüsü](docs/rectangle.png)

*Ekran görüntüsü: `extrudedHeight = 300`, `material = CheckerboardMaterialProperty`, `rotation = 30°`, `outline = true`.*

- `coordinates` derece değil radyan tutar; `Cesium.Rectangle.fromDegrees` ile kolayca üretilir. Çıktı kutusunda sınırlar dereceye çevrilerek yazdırılır.
- Kenarlar enlem/boylam çizgilerini takip ettiği için çok büyük dikdörtgenler ekvatordan uzaklaştıkça yamuk gibi görünür.
- `extrudedHeight` ile dikdörtgen bir bina/blok hacmine dönüşür. `rotation` şekli döndürür; `stRotation` yalnızca dama desenini döndürür.
- Yer dikdörtgenleri çakıştığında üstte görünen `zIndex` değeri büyük olandır.
