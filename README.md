[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.corridor` (CorridorGraphics)

## Açıklama

`corridor`, bir merkez hattı (`positions`) boyunca **metre cinsinden genişliği olan** bir şerit
çizer. `polyline`'dan farkı genişliğin ekran pikseli değil gerçek mesafe olmasıdır; bu yüzden
yakınlaşınca genişler. Yol, nehir, boru hattı güzergâhı veya İHA uçuş koridoru göstermek için
kullanılır. `extrudedHeight` ile hacme dönüştürülebilir.

- **Kabul ettiği tür:** `CorridorGraphics | CorridorGraphics.ConstructorOptions`
- **Dokümantasyon:** [CorridorGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/CorridorGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  corridor: {
    positions: Cesium.Cartesian3.fromDegreesArray([29.92, 40.816, 29.94, 40.827, 29.96, 40.816]),
    width: 200,
    cornerType: Cesium.CornerType.MITERED,
    material: Cesium.Color.TEAL.withAlpha(0.7),
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `positions` | Cartesian3[] | – | zikzak hat, L şeklinde hat | Koridorun merkez hattı. |
| `width` | number | – | 10 – 800 m | Koridorun kenarları arasındaki mesafe. |
| `height` | number | `0` | 0 – 1000 m | Koridorun yüksekliği. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | `height` referansı. |
| `extrudedHeight` | number | `undefined` | 0 (undefined) – 1000 m | Hacim için uzatma yüksekliği. |
| `extrudedHeightReference` | HeightReference | `NONE` | 7 değerin tümü | `extrudedHeight` referansı. |
| `cornerType` | CornerType | `ROUNDED` | ROUNDED, MITERED, BEVELED | Dönüş noktalarında köşe biçimi: yuvarlak, sivri, kesik. |
| `granularity` | number (radyan) | `π/180` | 0.001 – 0.5 | Yuvarlak köşelerde ve kenarlarda nokta aralığı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgisi. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `classificationType` | ClassificationType | `BOTH` | 3 değer | Yere çizilen koridorun araziye/3D Tiles'a uygulanması. |
| `zIndex` | number | `0` | 0 – 2 | Çakışan yer koridorlarının sıralaması. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/corridor
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![corridor ekran görüntüsü](docs/corridor.png)

*Ekran görüntüsü: `width = 400`, `cornerType = MITERED`, `extrudedHeight = 150`, `outline = true`.*

- `width` metre olduğu için koridor yakınlaşınca genişler; `polyline.width` ise her zaman aynı piksel kalınlığındadır.
- `cornerType = ROUNDED` dönüşlerde yay, `MITERED` sivri köşe, `BEVELED` kesik (pahlı) köşe üretir. Fark `width` büyükken belirgindir.
- `extrudedHeight` verildiğinde koridor duvarlı bir hacme dönüşür; bir hava koridorunu (ör. 0–150 m) göstermek için uygundur.
- Yerdeki iki koridor kesiştiğinde `zIndex` değeri büyük olan üstte görünür.
