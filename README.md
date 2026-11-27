[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.plane` (PlaneGraphics)

## Açıklama

`plane`, entity'nin `position` noktasında **sonlu bir düzlem** (dikdörtgen levha) çizer.
Düzlem `Cesium.Plane(normal, distance)` ile tanımlanır: `normal` düzlemin baktığı yön (yerel
doğu-kuzey-yukarı eksenlerinde), `distance` ise `position` noktasından normal yönünde kayma
miktarıdır. Boyut `dimensions` (metre) ile verilir. Pano, kesit düzlemi, ekran veya kapı gibi
ince yüzeyler için kullanılır. Düzlemin yönü `Entity.orientation` ile de döndürülebilir.

- **Kabul ettiği tür:** `PlaneGraphics | PlaneGraphics.ConstructorOptions`
- **Dokümantasyon:** [PlaneGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PlaneGraphics.html#.ConstructorOptions)

```js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(29.94, 40.82, 250),
  plane: {
    plane: new Cesium.Plane(Cesium.Cartesian3.UNIT_Y, 0),
    dimensions: new Cesium.Cartesian2(600, 400),
    material: Cesium.Color.LIGHTSKYBLUE.withAlpha(0.8),
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `plane` | Plane | – | UNIT_X, UNIT_Y, UNIT_Z normalleri; -200 m kaydırılmış; eğik (1, 0, 1) | Düzlemin yönü ve konumdan kayması. |
| `dimensions` | Cartesian2 | – | x, y: 50 – 1500 m | Düzlemin genişliği ve yüksekliği. |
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
git checkout cesium/hatice/plane
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![plane ekran görüntüsü](docs/plane.png)

*Ekran görüntüsü: `plane = eğik (1, 0, 1)`, `material = ImageMaterialProperty`, `outline = true`, kamera doğudan bakıyor.*

- `normal = UNIT_Z` yere paralel yatay bir levha, `UNIT_X`/`UNIT_Y` ise dikey levhalar verir. Eğik normal ile düzlem 45° yatırılır.
- `distance` değeri sıfırdan farklıyken düzlem kırmızı noktadan (position) normal doğrultusunda kayar; örnekte -200 m ile düzlem doğuya taşınır.
- `dimensions` metre olduğu için levha gerçek boyutludur ve yakınlaşınca büyür.
- `ImageMaterialProperty` ile düzleme resim/doku yerleştirilebilir; bu bir bilgi panosu oluşturmak için kullanışlıdır.
