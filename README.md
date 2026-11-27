[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.billboard` (BillboardGraphics)

## Açıklama

`billboard`, entity'nin `position` değerinde **her zaman kameraya dönük bir resim** (ikon)
çizer. İHA, araç, hedef gibi nesneleri ikonla göstermek için kullanılır. Resim bir URL,
`HTMLCanvasElement` veya `HTMLImageElement` olabilir.

- **Kabul ettiği tür:** `BillboardGraphics | BillboardGraphics.ConstructorOptions`
- **Dokümantasyon:** [BillboardGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/BillboardGraphics.html#.ConstructorOptions)
- Bu branch `public/images/` altına örnek için çizilmiş iki SVG ekler (`uav.svg`, `sprite.svg`).

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82, 200),
  billboard: {
    image: "images/uav.svg",
    scale: 1.5,
    verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `image` | string \| HTMLCanvasElement \| HTMLImageElement | – | SVG dosyası, sprite SVG, `PinBuilder` canvas | Çizilecek resim. |
| `scale` | number | `1.0` | 0.1 – 4 | Boyut çarpanı. |
| `pixelOffset` | Cartesian2 | `ZERO` | x, y: -150 – 150 | Ekran pikseli cinsinden kaydırma. |
| `eyeOffset` | Cartesian3 | `ZERO` | z: -500 – 500 m | Kamera koordinatında metre cinsinden kaydırma. |
| `horizontalOrigin` | HorizontalOrigin | `CENTER` | CENTER, LEFT, RIGHT | Resmin yatayda konuma hizalanan kenarı. |
| `verticalOrigin` | VerticalOrigin | `CENTER` | CENTER, BOTTOM, BASELINE, TOP | Resmin dikeyde konuma hizalanan kenarı. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | Yüksekliğin neye göre yorumlanacağı. |
| `color` | Color | `WHITE` | renk seçici + alfa | Resim pikselleriyle çarpılan renk (renklendirme/saydamlık). |
| `rotation` | number (radyan) | `0` | 0° – 360° | Resmi saat yönünün tersine döndürür. |
| `alignedAxis` | Cartesian3 | `ZERO` | ZERO, UNIT_Z | `ZERO` iken dönüş ekrana göredir; bir eksen verilirse dönüş o dünya eksenine göre yapılır (ör. kuzeye göre yön). |
| `sizeInMeters` | boolean | `false` | açık / kapalı | `width`/`height` değerlerini metre olarak yorumlar; ikon yakınlaşınca büyür. |
| `width` | number | resim genişliği | 0 (undefined) – 300 | Genişlik (piksel veya metre). |
| `height` | number | resim yüksekliği | 0 (undefined) – 300 | Yükseklik (piksel veya metre). |
| `scaleByDistance` | NearFarScalar | `undefined` | 3 hazır değer | Uzaklığa göre boyut çarpanı. |
| `translucencyByDistance` | NearFarScalar | `undefined` | 3 hazır değer | Uzaklığa göre opaklık. |
| `pixelOffsetScaleByDistance` | NearFarScalar | `undefined` | 3 hazır değer | Uzaklığa göre `pixelOffset` çarpanı. |
| `imageSubRegion` | BoundingRectangle | `undefined` | tamamı, sol yarı, sağ yarı | Resmin yalnızca bir piksel dikdörtgenini kullanır (sprite/atlas). |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `disableDepthTestDistance` | number | `undefined` | undefined, 0, 5000, Infinity | Bu mesafeden yakında derinlik testi kapatılır. |
| `splitDirection` | SplitDirection | `NONE` | NONE, LEFT, RIGHT | Bölünmüş ekranda hangi tarafta çizileceği. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/billboard
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![billboard ekran görüntüsü](docs/billboard.png)

*Ekran görüntüsü: `scale = 2`, `rotation = 45°`, `verticalOrigin = BOTTOM`, turuncu `color`.*

- `verticalOrigin = BOTTOM` seçildiğinde ikonun alt kenarı kırmızı noktaya oturur; ikon konumun üstünde durur.
- `color` resmin renkleriyle çarpıldığı için beyaz resim tamamen renklenir, renkli resim ise tonlanır. Alfa 0'a indikçe ikon saydamlaşır.
- `sizeInMeters` kapalıyken ikon her uzaklıkta aynı boyuttadır. Açıp `width = height = 200` verildiğinde ikon 200 m'lik gerçek bir boyuta sahip olur ve uzaklaştıkça küçülür.
- Sprite resminde `imageSubRegion` ile aynı dosyadan farklı ikonlar seçilebilir; bu, çok sayıda ikonun tek resimden çizilmesini sağlar.
- `alignedAxis = UNIT_Z` ile `rotation` birlikte kullanıldığında ikon kamera dönse de dünyaya göre aynı yönü gösterir (ör. İHA başlığı).
