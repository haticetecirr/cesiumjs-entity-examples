[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.ellipsoid` (EllipsoidGraphics)

## Açıklama

`ellipsoid`, entity'nin `position` değerini merkez alan bir **elipsoit / küre** çizer.
Kesme açıları (`minimumClock`, `maximumClock`, `minimumCone`, `maximumCone`) ve `innerRadii`
ile kubbe, dilim veya kabuk şekilleri oluşturulabilir. Radar/sensör kapsama alanı, İHA'nın
haberleşme menzili veya güvenlik bölgesi göstermek için kullanılır.

- **Kabul ettiği tür:** `EllipsoidGraphics | EllipsoidGraphics.ConstructorOptions`
- **Dokümantasyon:** [EllipsoidGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/EllipsoidGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82, 0),
  ellipsoid: {
    radii: new Cesium.Cartesian3(300, 300, 300),
    maximumCone: Cesium.Math.PI_OVER_TWO, // yarım küre (kubbe)
    material: Cesium.Color.CYAN.withAlpha(0.5),
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `radii` | Cartesian3 | – | x, y, z: 20 – 800 m | Üç eksendeki yarıçaplar. |
| `innerRadii` | Cartesian3 | `radii` | undefined, 10 – 280 m | İç yarıçap; elipsoidi içi boş kabuğa çevirir. |
| `minimumClock` | number (radyan) | `0` | 0° – 360° | Yatay düzlemde başlangıç açısı. |
| `maximumClock` | number (radyan) | `2π` | 0° – 360° | Yatay düzlemde bitiş açısı. |
| `minimumCone` | number (radyan) | `0` | 0° – 180° | Dikey eksenden (yukarıdan) başlangıç açısı. |
| `maximumCone` | number (radyan) | `π` | 0° – 180° | Dikey eksenden bitiş açısı. 90° = yarım küre. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | Yüksekliğin neye göre yorumlanacağı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Enlem/boylam kenar çizgileri. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `stackPartitions` | number | `64` | 3 – 64 (2 ve altı render hatası verir) | Enlem yönündeki bölüm sayısı. |
| `slicePartitions` | number | `64` | 3 – 64 | Boylam yönündeki bölüm sayısı. |
| `subdivisions` | number | `128` | 1 – 128 | Outline halkalarındaki nokta sayısı. |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/ellipsoid
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![ellipsoid ekran görüntüsü](docs/ellipsoid.png)

*Ekran görüntüsü: "Radar dilimi" düğmesi (clock -30°…30°, cone 45°…90°, `innerRadii = 50`), `outline = true`, sarı kenar.*

- `maximumCone = 90°` ile küre yere oturan bir kubbeye dönüşür; yer istasyonu haberleşme menzili için uygundur.
- Clock ve cone açıları birlikte kullanıldığında radar/sensör dilimleri elde edilir. Açılar Cesium'da **radyan** cinsindendir; örnekte `Cesium.Math.toRadians` ile dönüştürülmüştür.
- `innerRadii` tek başına dışarıdan fark edilmez; kesme açılarıyla birlikte kabuğun iç yüzü görünür hale gelir.
- `stackPartitions` 3'ün altına indirildiğinde Cesium "An error occurred while rendering" hatası verip çizimi durdurur; bu yüzden kaydırıcı 3'ten başlar.
- `stackPartitions` ve `slicePartitions` düşürüldükçe küre çokyüzlüye dönüşür; çok sayıda elipsoit çizilirken performans için düşürülebilir.
