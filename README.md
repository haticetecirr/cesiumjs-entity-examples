[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.polyline` (PolylineGraphics)

## Açıklama

`polyline`, bir dizi konumu sırayla birleştiren **çizgi** çizer. İHA uçuş rotaları, sınır
hatları, yollar ve iki nokta arasındaki bağlantılar için kullanılır.

- **Kabul ettiği tür:** `PolylineGraphics | PolylineGraphics.ConstructorOptions`
- **Dokümantasyon:** [PolylineGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PolylineGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  name: "Uçuş rotası",
  polyline: {
    positions: Cesium.Cartesian3.fromDegreesArrayHeights([29.92, 40.81, 300, 29.96, 40.83, 300]),
    width: 5,
    material: Cesium.Color.ORANGE,
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Çizgiyi gösterir/gizler. |
| `positions` | Cartesian3[] | – | zikzak rota (300 m), yerde düz çizgi, kapalı kare (500 m) | Çizginin geçtiği noktalar. Son nokta ilk noktaya eşitse kapalı şekil oluşur. |
| `width` | number | `1.0` | 1 – 30 piksel | Çizgi kalınlığı (ekran pikseli, yakınlaştırınca değişmez). |
| `material` | MaterialProperty \| Color | `Color.WHITE` | düz renk, Glow, Outline, Dash, Arrow, Stripe | Çizginin dolgusu. `PolylineArrowMaterialProperty` son noktaya ok ucu ekler. |
| `depthFailMaterial` | MaterialProperty \| Color | `undefined` | undefined, kırmızı, kesikli sarı | Çizginin başka bir nesnenin (gri kutu) **arkasında** kalan kısmının nasıl çizileceği. `undefined` iken o kısım görünmez. |
| `arcType` | ArcType | `GEODESIC` | GEODESIC, RHUMB, NONE | Noktalar arasındaki eğri türü. GEODESIC en kısa yol (büyük daire), RHUMB sabit pusula açısı, NONE düz 3B çizgi (dünyanın içinden geçebilir). İstanbul → New York çizgisinde fark belirgindir. |
| `granularity` | number (radyan) | `π/180` | 0.001 – 0.5 | Eğri çizgilerde ara nokta sıklığı. Büyük değer daha köşeli bir eğri verir. |
| `clampToGround` | boolean | `false` | açık / kapalı | Çizgiyi araziye yapıştırır; nokta yükseklikleri yok sayılır. |
| `classificationType` | ClassificationType | `BOTH` | BOTH, TERRAIN, CESIUM_3D_TILE | Yere yapışık çizginin araziye mi, 3D Tiles'a mı, ikisine birden mi çizileceği. |
| `zIndex` | number | `0` | 0, 1, 2 | Üst üste binen yere yapışık çizgilerden hangisinin üstte görüneceği. Yeşilin değeri pembeden büyükse yeşil üstte kalır. |
| `shadows` | ShadowMode | `DISABLED` | DISABLED, ENABLED, CAST_ONLY, RECEIVE_ONLY | Çizginin gölge düşürüp düşürmeyeceği/alıp almayacağı. Örnekte `viewer.shadows` de birlikte açılır. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | her mesafe, 0–5 km, 0–2 km, 5 km'den uzak | Kameranın hangi uzaklık aralığında çizginin görüneceği. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/polyline
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![polyline ekran görüntüsü](docs/polyline.png)

*Ekran görüntüsü: `material = PolylineGlowMaterialProperty`, `width = 14`, `depthFailMaterial = kesikli sarı`, yeşil çizginin `zIndex = 0`.*

- `width` ekran pikseli cinsindendir; kamera yaklaşsa da uzaklaşsa da çizgi aynı kalınlıkta görünür.
- Gri kutunun arkasında kalan rota parçası `depthFailMaterial` tanımlı değilken kaybolur; kesikli sarı seçildiğinde kutunun içinden görünür hale gelir.
- Kısa mesafede (birkaç km) `GEODESIC` ve `RHUMB` neredeyse aynıdır. İstanbul → New York gibi uzun çizgilerde `GEODESIC` kuzeye doğru kavis yapar, `RHUMB` ise haritada daha düz bir yol izler. `NONE` ise dünyanın içinden geçen düz bir doğru çizer.
- `granularity` arttıkça uzun çizgi daha az ara noktayla, köşeli bir şekilde çizilir.
- `clampToGround` açıldığında 300 m yükseklikteki rota yere iner. Yere yapışık iki çizgi çakıştığında üstte görünen çizgiyi `zIndex` belirler.
- `distanceDisplayCondition = 0 - 2 km arası` seçilip uzaklaşıldığında çizgi kaybolur.
