[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.ellipse` (EllipseGraphics)

## Açıklama

`ellipse`, entity'nin `position` değerini merkez alan, dünya yüzeyine paralel bir **elips
veya daire** çizer. `extrudedHeight` ile yukarı doğru uzatılarak silindirik bir hacme
dönüşür. Uçuş yasak bölgesi, bekleme (loiter) alanı, menzil dairesi gibi alanları göstermek
için kullanılır.

- **Kabul ettiği tür:** `EllipseGraphics | EllipseGraphics.ConstructorOptions`
- **Dokümantasyon:** [EllipseGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/EllipseGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82),
  ellipse: {
    semiMajorAxis: 800,
    semiMinorAxis: 500,
    extrudedHeight: 300,
    material: Cesium.Color.RED.withAlpha(0.5),
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `semiMajorAxis` | number | – | 50 – 1500 m | Büyük yarı eksen. |
| `semiMinorAxis` | number | – | 50 – 1500 m | Küçük yarı eksen (büyük eksenden büyük olamaz). |
| `height` | number | `0` | 0 – 1000 m | Elipsin yüksekliği. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | `height` değerinin referansı. |
| `extrudedHeight` | number | `undefined` | 0 (undefined) – 1000 m | Elipsi bu yüksekliğe kadar uzatarak hacim oluşturur. |
| `extrudedHeightReference` | HeightReference | `NONE` | 7 değerin tümü | `extrudedHeight` değerinin referansı. |
| `rotation` | number (radyan) | `0` | 0° – 180° | Elipsi kuzeyden itibaren döndürür. |
| `stRotation` | number (radyan) | `0` | 0° – 180° | Yalnızca dokuyu (materyali) döndürür. |
| `granularity` | number (radyan) | `π/180` | 0.005 – 0.5 | Kenar noktaları arasındaki açı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgisi. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `numberOfVerticalLines` | number | `16` | 0 – 64 | Uzatılmış elipste dikey kenar çizgisi sayısı. |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `classificationType` | ClassificationType | `BOTH` | BOTH, TERRAIN, CESIUM_3D_TILE | Yere çizilen elipsin araziye mi, 3D Tiles'a mı uygulanacağı. |
| `zIndex` | number | `0` | 0 – 2 | Çakışan yer elipslerinden hangisinin üstte görüneceği. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/ellipse
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![ellipse ekran görüntüsü](docs/ellipse.png)

*Ekran görüntüsü: `extrudedHeight = 400`, `rotation = 45°`, `material = StripeMaterialProperty`, `stRotation = 90°`, `outline = true`.*

- `extrudedHeight` verildiğinde düz elips silindirik bir hacme dönüşür; `height` ile alt yüzey de yerden kaldırılabilir (ör. 200–400 m arası hava sahası).
- `rotation` elipsin şeklini döndürürken `stRotation` yalnızca çizgili dokuyu döndürür; şekil aynı kalır.
- `granularity` büyüdükçe elips önce köşeli bir çokgene, sonra birkaç kenarlı bir şekle dönüşür.
- Yere çizilen iki elips çakıştığında kırmızının `zIndex` değeri sarınınkinden (1) büyük olursa kırmızı üstte görünür. `height` veya `extrudedHeight` verilmişse `zIndex` etkisizdir.
