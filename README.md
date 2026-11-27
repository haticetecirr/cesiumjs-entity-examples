[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.label` (LabelGraphics)

## Açıklama

`label`, entity'nin `position` değerinde ekrana dönük bir **metin** çizer. İHA adı, irtifa,
hız gibi bilgileri haritada nesnenin yanında göstermek için kullanılır. Çok satırlı metin
için `\n` kullanılabilir.

- **Kabul ettiği tür:** `LabelGraphics | LabelGraphics.ConstructorOptions`
- **Dokümantasyon:** [LabelGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/LabelGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82, 200),
  label: {
    text: "İHA-1\nİrtifa: 200 m",
    font: "24px sans-serif",
    style: Cesium.LabelStyle.FILL_AND_OUTLINE,
    outlineWidth: 3,
    verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
    pixelOffset: new Cesium.Cartesian2(0, -20),
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Etiketi gösterir/gizler. |
| `text` | string | – | serbest metin (`\|` → yeni satır) | Gösterilen metin. |
| `font` | string | `"30px sans-serif"` | 24px sans-serif, bold 32px serif, italic 20px monospace, 16px Arial, 48px Impact | CSS font tanımı. |
| `style` | LabelStyle | `FILL` | FILL, OUTLINE, FILL_AND_OUTLINE | Metnin dolgulu, yalnız kenarlı veya ikisi birden çizilmesi. |
| `scale` | number | `1.0` | 0.2 – 3 | Boyut çarpanı. |
| `showBackground` | boolean | `false` | açık / kapalı | Metnin arkasına kutu çizer. |
| `backgroundColor` | Color | `(0.165, 0.165, 0.165, 0.8)` | renk seçici (alfa 0.8) | Arka plan kutusunun rengi. |
| `backgroundPadding` | Cartesian2 | `(7, 5)` | x: 0 – 30, y: 0 – 30 | Metin ile arka plan kenarı arasındaki boşluk (piksel). |
| `pixelOffset` | Cartesian2 | `Cartesian2.ZERO` | x, y: -150 – 150 | Ekran pikseli cinsinden kaydırma. y pozitifse aşağı kayar. |
| `eyeOffset` | Cartesian3 | `Cartesian3.ZERO` | z: -500 – 500 m | Göz (kamera) koordinatında metre cinsinden kaydırma. Negatif z etiketi kameraya yaklaştırır ve önündeki nesnelerin üstüne çıkarabilir. |
| `horizontalOrigin` | HorizontalOrigin | `CENTER` | CENTER, LEFT, RIGHT | Metnin yatayda hangi kenarının konuma hizalanacağı. |
| `verticalOrigin` | VerticalOrigin | `CENTER` | CENTER, BOTTOM, BASELINE, TOP | Metnin dikeyde hangi kenarının konuma hizalanacağı. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | Yüksekliğin neye göre yorumlanacağı. |
| `fillColor` | Color | `Color.WHITE` | renk seçici | Metin dolgu rengi. |
| `outlineColor` | Color | `Color.BLACK` | renk seçici | Metin kenar rengi. |
| `outlineWidth` | number | `1.0` | 0 – 10 | Kenar kalınlığı (`style` OUTLINE içeriyorsa görünür). |
| `translucencyByDistance` | NearFarScalar | `undefined` | 3 hazır değer | Uzaklığa göre opaklık. |
| `pixelOffsetScaleByDistance` | NearFarScalar | `undefined` | 3 hazır değer | Uzaklığa göre `pixelOffset` çarpanı. |
| `scaleByDistance` | NearFarScalar | `undefined` | 3 hazır değer | Uzaklığa göre boyut çarpanı. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `disableDepthTestDistance` | number | `undefined` | undefined, 0, 5000, Infinity | Bu mesafeden yakında derinlik testi kapatılır; etiket binanın arkasında kalsa bile çizilir. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/label
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![label ekran görüntüsü](docs/label.png)

*Ekran görüntüsü: `style = FILL_AND_OUTLINE`, `outlineWidth = 4`, `showBackground = true`, sarı `fillColor`, `pixelOffset.y = -60`, `verticalOrigin = BOTTOM`.*

- `FILL` dışındaki stillerde `outlineWidth` artırıldıkça metnin kenarı kalınlaşır; açık renkli altlıkta okunabilirliği ciddi şekilde artırır.
- `showBackground` ile `backgroundPadding`, harita üzerinde bilgi kutusu görünümü verir.
- `verticalOrigin = BOTTOM` ve negatif `pixelOffset.y` birlikte kullanıldığında etiket kırmızı noktanın üstünde durur ve noktayı kapatmaz.
- `pixelOffsetScaleByDistance` yalnızca `pixelOffset` sıfırdan farklıyken etkilidir; uzaklaştıkça etiket noktaya yaklaşır.
- Kamera binanın arkasına geçtiğinde etiket gizlenir; `disableDepthTestDistance = Infinity` ile her zaman görünür kalır.
