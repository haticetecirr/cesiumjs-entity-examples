[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.wall` (WallGraphics)

## Açıklama

`wall`, bir hat (`positions`) boyunca **dikey bir duvar** çizer. Varsayılan olarak duvarın
üst kenarı noktaların yüksekliği, alt kenarı yer seviyesidir. `minimumHeights` ve
`maximumHeights` dizileriyle her noktada alt/üst kenar ayrı ayrı belirlenebilir. İHA'lar için
geofence (sanal çit), sınır duvarı, hava sahası sınırı veya yükseklik profili göstermek için
kullanılır.

- **Kabul ettiği tür:** `WallGraphics | WallGraphics.ConstructorOptions`
- **Dokümantasyon:** [WallGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/WallGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  wall: {
    positions: Cesium.Cartesian3.fromDegreesArrayHeights([29.93, 40.815, 300, 29.95, 40.815, 300, 29.95, 40.83, 300]),
    minimumHeights: [100, 100, 100],
    material: Cesium.Color.RED.withAlpha(0.4),
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `positions` | Cartesian3[] | – | kapalı geofence (300 m), açık hat (100–600 m) | Duvarın izlediği hat; yükseklikler üst kenarı verir. |
| `minimumHeights` | number[] | `undefined` | undefined, 10 – 500 m | Her noktada duvarın alt kenarı. |
| `maximumHeights` | number[] | `undefined` | undefined, 10 – 1000 m, testere dişi (200/600) | Her noktada duvarın üst kenarı (positions yüksekliğinin yerine geçer). |
| `granularity` | number (radyan) | `π/180` | 0.001 – 0.5 | Noktalar arası ara nokta aralığı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgisi. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/wall
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![wall ekran görüntüsü](docs/wall.png)

*Ekran görüntüsü: `minimumHeights = 100` (tüm noktalar), "Testere dişi" `maximumHeights` (200/600 m), `material = StripeMaterialProperty`, `outline = true`.*

- `minimumHeights` verildiğinde duvar yerden kopar ve havada asılı bir şerit olur; bu bir hava koridorunun alt/üst sınırını göstermek için uygundur.
- `maximumHeights` her nokta için ayrı değer alabildiği için testere dişi gibi değişken profiller çizilebilir.
- Dizilerin uzunluğu `positions` ile aynı olmalıdır. Örnekte `positions` değiştirildiğinde diziler bu yüzden sıfırlanır.
- Geofence'in kapalı olması için son nokta ilk noktayla aynı verilmiştir.
