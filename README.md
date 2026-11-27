[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.polylineVolume` (PolylineVolumeGraphics)

## Açıklama

`polylineVolume`, 2B bir **kesit şeklini** (`shape`) bir **hat** (`positions`) boyunca
süpürerek bir hacim oluşturur. Daire kesitle boru, kare kesitle kiriş/kanal, özel şekillerle
tünel veya profil çizilebilir. Kesit koordinatları metre cinsindendir ve hattın her noktasında
hatta dik olarak yerleştirilir.

- **Kabul ettiği tür:** `PolylineVolumeGraphics | PolylineVolumeGraphics.ConstructorOptions`
- **Dokümantasyon:** [PolylineVolumeGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PolylineVolumeGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  polylineVolume: {
    positions: Cesium.Cartesian3.fromDegreesArrayHeights([29.92, 40.82, 200, 29.96, 40.82, 200]),
    shape: [new Cesium.Cartesian2(-60, -60), new Cesium.Cartesian2(60, -60), new Cesium.Cartesian2(60, 60), new Cesium.Cartesian2(-60, 60)],
    material: Cesium.Color.STEELBLUE,
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `positions` | Cartesian3[] | – | kıvrımlı hat, düz hat | Kesitin süpürüleceği hat. |
| `shape` | Cartesian2[] | – | daire, kare, yıldız, üçgen | Hatta dik 2B kesit (metre). |
| `cornerType` | CornerType | `ROUNDED` | ROUNDED, MITERED, BEVELED | Hattın kırıldığı noktalarda köşe biçimi. |
| `granularity` | number (radyan) | `π/180` | 0.001 – 0.5 | Hat ve yuvarlak köşeler boyunca nokta aralığı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgileri. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/polyline-volume
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![polyline-volume ekran görüntüsü](docs/polyline-volume.png)

*Ekran görüntüsü: `shape = yıldız`, `cornerType = BEVELED`, `material = StripeMaterialProperty`, `outline = true`.*

- Aynı hat farklı `shape` değerleriyle boru (daire), kiriş (kare) veya yıldız profilli bir hacme dönüşür.
- `cornerType = ROUNDED` kırılma noktalarında kesiti yay boyunca döndürür; `MITERED` sivri, `BEVELED` kesik köşe üretir.
- `granularity` büyüdükçe yuvarlak köşeler köşeli hale gelir.
- Kesit metre cinsinden olduğu için hacim yakınlaşınca büyür (polyline'ın aksine).
