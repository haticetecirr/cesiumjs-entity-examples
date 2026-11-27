[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.box` (BoxGraphics)

## Açıklama

`box`, entity'nin `position` değerini **merkez** alan dikdörtgenler prizması (kutu) çizer.
Boyutlar metre cinsindendir. Bina, hangar, konteyner gibi basit hacimleri ya da bir İHA'nın
yaklaşık sınır kutusunu göstermek için kullanılır. Kutunun yönü `Entity.orientation` ile
değiştirilebilir.

- **Kabul ettiği tür:** `BoxGraphics | BoxGraphics.ConstructorOptions`
- **Dokümantasyon:** [BoxGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/BoxGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82, 75),
  box: {
    dimensions: new Cesium.Cartesian3(400, 250, 150),
    material: Cesium.Color.DODGERBLUE,
    outline: true,
    outlineColor: Cesium.Color.BLACK,
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Kutuyu gösterir/gizler. |
| `dimensions` | Cartesian3 | – | x, y, z: 10 – 1000 m | Kutunun genişlik, derinlik ve yüksekliği. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | Konum yüksekliğinin neye göre yorumlanacağı. |
| `fill` | boolean | `true` | açık / kapalı | Yüzeylerin dolgulu çizilmesi. Kapatılıp `outline` açılırsa tel kafes görünür. |
| `material` | MaterialProperty \| Color | `Color.WHITE` | düz renk, yarı saydam, Stripe, Grid, Checkerboard, Image | Yüzey malzemesi. |
| `outline` | boolean | `false` | açık / kapalı | Kenar çizgilerini çizer. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Kenar çizgisi rengi. |
| `outlineWidth` | number | `1.0` | 1 – 10 | Kenar kalınlığı. WebGL kısıtı nedeniyle çoğu platformda 1'den büyük değer etkisizdir. |
| `shadows` | ShadowMode | `DISABLED` | DISABLED, ENABLED, CAST_ONLY, RECEIVE_ONLY | Gölge düşürme/alma. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/box
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![box ekran görüntüsü](docs/box.png)

*Ekran görüntüsü: `material = GridMaterialProperty`, `outline = true`, sarı `outlineColor`, `dimensions = (400, 250, 300)`.*

- `dimensions` değerleri metre olduğu için kutu yakınlaşınca büyür, uzaklaşınca küçülür (point/billboard'dan farklı olarak).
- `position` kutunun merkezi olduğundan, kutunun yere oturması için yükseklik `dimensions.z / 2` verilmelidir. `CLAMP_TO_GROUND` seçildiğinde merkez yere indiği için kutunun yarısı yerin altında kalır.
- `fill = false` ve `outline = true` birlikte kullanıldığında kutu tel kafes olarak görünür.
- `outlineWidth` artırıldığında tarayıcıların çoğunda görünür bir fark olmaz; bu Cesium'un dokümantasyonunda da belirtilen bir WebGL sınırlamasıdır.
- `shadows = ENABLED` ile kutu güneşin konumuna göre yere gölge düşürür (zaman çizelgesine göre değişir).
