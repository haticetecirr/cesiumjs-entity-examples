[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.polygon` (PolygonGraphics)

## Açıklama

`polygon`, köşe noktalarıyla tanımlanan bir **çokgen** çizer. İçinde delik(ler) bulunan
çokgenler `PolygonHierarchy` ile tanımlanır. `extrudedHeight` ile bina gibi hacimler
oluşturulabilir. Görev alanı, uçuşa yasak bölge, parsel, bina tabanı gibi alanlar için
kullanılır.

- **Kabul ettiği tür:** `PolygonGraphics | PolygonGraphics.ConstructorOptions`
- **Dokümantasyon:** [PolygonGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PolygonGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  polygon: {
    hierarchy: new Cesium.PolygonHierarchy(disKoseler, [new Cesium.PolygonHierarchy(delikKoseleri)]),
    extrudedHeight: 400,
    material: Cesium.Color.MEDIUMPURPLE.withAlpha(0.6),
    outline: true,
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `hierarchy` | PolygonHierarchy \| Cartesian3[] | – | beşgen, delikli beşgen, üçgen | Dış sınır ve iç delikler. |
| `height` | number | `0` | 0 – 1000 m | Çokgenin yüksekliği. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | `height` referansı. |
| `extrudedHeight` | number | `undefined` | 0 (undefined) – 1000 m | Hacim için uzatma yüksekliği. |
| `extrudedHeightReference` | HeightReference | `NONE` | 7 değerin tümü | `extrudedHeight` referansı. |
| `stRotation` | number (radyan) | `0` | 0° – 180° | Dokuyu döndürür. |
| `granularity` | number (radyan) | `π/180` | 0.001 – 0.1 | Kenarlar boyunca nokta aralığı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgisi. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `perPositionHeight` | boolean | `false` | açık / kapalı | Her köşenin kendi yüksekliğini kullanır (100–500 m eğimli yüzey). |
| `closeTop` | boolean | `true` | açık / kapalı | Uzatılmış hacmin üst kapağı. |
| `closeBottom` | boolean | `true` | açık / kapalı | Uzatılmış hacmin alt kapağı. |
| `arcType` | ArcType | `GEODESIC` | GEODESIC, RHUMB | Kenar çizgilerinin eğri türü. |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `classificationType` | ClassificationType | `BOTH` | 3 değer | Yere çizilen çokgenin araziye/3D Tiles'a uygulanması. |
| `zIndex` | number | `0` | 0 – 2 | Çakışan yer çokgenlerinin sıralaması. |
| `textureCoordinates` | PolygonHierarchy (Cartesian2) | `undefined` | otomatik, özel | Her köşeye elle doku koordinatı (s, t) atar. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/polygon
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![polygon ekran görüntüsü](docs/polygon.png)

*Ekran görüntüsü: `hierarchy = delikli beşgen`, `extrudedHeight = 400`, `outline = true`, `closeTop = false`.*

- Delikli hiyerarşide ortadaki kare alan çokgenden çıkarılır; uzatıldığında deliğin iç duvarları da çizilir.
- `closeTop = false` ile hacmin üstü açık kalır ve içi görünür.
- `perPositionHeight` açıldığında çokgen köşelerin 100–500 m arasındaki yüksekliklerini izleyen eğimli bir yüzeye dönüşür. Bu durumda `height` yok sayılır ve Cesium konsola *"Entity polygons cannot have both height and perPositionHeight"* uyarısı yazar.
- `extrudedHeightReference`, `extrudedHeight` tanımlı değilken verilirse Cesium bunu yok sayıp konsola uyarı yazar.
- `textureCoordinates` özel değerlerle verildiğinde Image materyali köşelere göre gerilerek yerleşir; `stRotation` ise dokuyu bütün olarak döndürür.
- `arcType = NONE` yalnızca `perPositionHeight` açıkken desteklendiği için örnekte GEODESIC ve RHUMB denenmiştir.
