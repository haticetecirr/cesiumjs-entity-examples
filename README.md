[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.cylinder` (CylinderGraphics)

## Açıklama

`cylinder`, entity'nin `position` değerini merkez alan bir **silindir, koni veya kesik koni**
çizer. Kule, depo gibi silindirik yapıları; `topRadius` veya `bottomRadius` 0 yapılarak bir
İHA kamerasının görüş konisini ya da sinyal kapsama alanını göstermek için kullanılabilir.

- **Kabul ettiği tür:** `CylinderGraphics | CylinderGraphics.ConstructorOptions`
- **Dokümantasyon:** [CylinderGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/CylinderGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82, 200),
  cylinder: { length: 400, topRadius: 0, bottomRadius: 150, material: Cesium.Color.ORANGE.withAlpha(0.6) },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `length` | number | – | 10 – 1000 m | Silindirin boyu. |
| `topRadius` | number | – | 0 – 400 m | Üst yüz yarıçapı. 0 → koni. |
| `bottomRadius` | number | – | 0 – 400 m | Alt yüz yarıçapı. 0 → ters koni. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | Yüksekliğin neye göre yorumlanacağı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzey dolgusu. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | 6 hazır materyal | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgileri. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı (çoğu platformda 1 ile sınırlı). |
| `numberOfVerticalLines` | number | `16` | 0 – 64 | Outline açıkken üst ve alt çemberi birleştiren dikey çizgi sayısı. |
| `slices` | number | `128` | 3 – 128 | Çevredeki kenar sayısı (çözünürlük). |
| `shadows` | ShadowMode | `DISABLED` | 4 değer | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/cylinder
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![cylinder ekran görüntüsü](docs/cylinder.png)

*Ekran görüntüsü: "Ters koni" düğmesi (`topRadius = 150`, `bottomRadius = 0`), `outline = true`, `numberOfVerticalLines = 8`, `slices = 8`.*

- `topRadius` ve `bottomRadius` farklı verildiğinde kesik koni, biri 0 olduğunda koni oluşur. Ters koni, yukarıdaki bir İHA'nın yerdeki görüş alanını göstermek için uygundur.
- `slices` küçük değerlerde silindiri prizmaya dönüştürür (3 → üçgen, 6 → altıgen prizma).
- `numberOfVerticalLines` yalnızca `outline` açıkken görünür; `slices` değerinden bağımsızdır.
- `position` silindirin merkezi olduğu için yere oturtmak için yükseklik `length / 2` verilmelidir.
