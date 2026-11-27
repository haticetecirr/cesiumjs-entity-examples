[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.point` (PointGraphics)

## Açıklama

`point`, entity'nin `position` değerinde ekrana dönük, **piksel boyutlu bir nokta** çizer.
Boyutu kameraya olan uzaklıktan etkilenmez. İHA, yer istasyonu, hedef gibi konumları basitçe
işaretlemek için en hafif görselleştirmedir. Noktanın yeri `Entity.position` ile verilir.

- **Kabul ettiği tür:** `PointGraphics | PointGraphics.ConstructorOptions`
- **Dokümantasyon:** [PointGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PointGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82, 200),
  point: { pixelSize: 16, color: Cesium.Color.RED, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Noktayı gösterir/gizler. |
| `pixelSize` | number | `1` | 1 – 60 piksel | Noktanın çapı (piksel). |
| `color` | Color | `Color.WHITE` | renk seçici + alfa 0 – 1 | Dolgu rengi ve saydamlık. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar çizgisi rengi. |
| `outlineWidth` | number | `0` | 0 – 15 piksel | Kenar çizgisi kalınlığı. 0 iken kenar yoktur. |
| `heightReference` | HeightReference | `NONE` | NONE, CLAMP_TO_GROUND, RELATIVE_TO_GROUND, CLAMP_TO_TERRAIN, RELATIVE_TO_TERRAIN, CLAMP_TO_3D_TILE, RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. CLAMP seçenekleri noktayı yere indirir. |
| `scaleByDistance` | NearFarScalar | `undefined` | kapalı, 1 km'de 1.0 → 10 km'de 0.2, 500 m'de 2.0 → 5 km'de 0.5, 1 km'de 1.0 → 8 km'de 0.0 | Kamera uzaklığına göre boyutun çarpanı. |
| `translucencyByDistance` | NearFarScalar | `undefined` | yukarıdakiyle aynı | Kamera uzaklığına göre opaklık çarpanı (0 = görünmez). |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | her mesafe, 0–5 km, 0–2 km, 5 km'den uzak | Noktanın hangi uzaklık aralığında çizileceği. |
| `disableDepthTestDistance` | number | `undefined` | undefined, 0, 5000, Infinity | Bu mesafeden yakındayken derinlik testi kapatılır; nokta binanın arkasında kalsa bile görünür. |
| `splitDirection` | SplitDirection | `NONE` | NONE, LEFT, RIGHT | `scene.splitPosition` ile bölünmüş ekranda noktanın hangi tarafta çizileceği. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/point
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![point ekran görüntüsü](docs/point.png)

*Ekran görüntüsü: kamera binanın arkasında, `outlineWidth = 4`, `disableDepthTestDistance = Infinity`. Nokta binanın arkasında kaldığı halde görünüyor.*

- `pixelSize` ekran pikseli olduğundan nokta yakınlaşınca büyümez. Gerçek boyutlu bir işaret gerekiyorsa `ellipsoid` veya `billboard.sizeInMeters` kullanılmalıdır.
- `scaleByDistance = 1 km'de 1.0 → 10 km'de 0.2` seçilip "Uzağa git" düğmesine basıldığında nokta belirgin şekilde küçülür; `translucencyByDistance` ile aynı şekilde soluklaşır.
- `disableDepthTestDistance` tanımsızken kamera binanın arkasına geçince nokta kaybolur. `Infinity` verildiğinde nokta her zaman en önde çizilir (etiket/ikonların gizlenmemesi için sık kullanılır).
- Düz elipsoit arazide `CLAMP_TO_GROUND` noktayı 0 m'ye indirir, `RELATIVE_TO_GROUND` ise 200 m'yi zeminden itibaren ölçtüğü için görüntü değişmez. Gerçek arazi (Cesium World Terrain) ile fark belirginleşir.
- `splitDirection = LEFT` seçildiğinde nokta ekranın yalnızca sol yarısında görünür; iki veri setini yan yana karşılaştırmak için kullanılır.
