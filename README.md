[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.show`

## Açıklama

`show`, entity'nin **ve içindeki tüm graphics'lerin** (point, label, polygon, model ...)
görünürlüğünü tek seferde kontrol eder. Entity silinmez; yalnızca çizilmez ve sonradan tekrar
gösterilebilir. Katman aç/kapa, filtreleme, uyarı için yanıp sönme gibi durumlarda kullanılır.

Her graphics'in de kendi `show` seçeneği vardır. Bir graphics ancak **entity.show,
graphics.show ve (varsa) parent entity'nin show değeri** birlikte `true` olduğunda görünür.
Bu birleşik durum `entity.isShowing` ile okunabilir.

- **Kabul ettiği tür:** `boolean`
- **Varsayılan:** `true`
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
const iha = viewer.entities.add({ show: true, position, point: {...}, label: {...}, ellipse: {...} });
iha.show = false; // point, label ve ellipse birlikte gizlenir
```

## Denenen değerler

| Kontrol | Değerler | Sonuç |
|---|---|---|
| `entity.show` | true / false | Nokta, etiket, menzil elipsi ve çizgi birlikte gizlenir/gösterilir. |
| Yanıp sönme | 300 ms aralıkla true/false | Uyarı efekti; entity silinip eklenmeden görünürlük değişir. |
| `point.show`, `label.show`, `ellipse.show`, `polyline.show` | true / false | Yalnızca ilgili graphics etkilenir. `entity.show = false` iken etkisizdir. |
| `viewer.entities.show` | true / false | Koleksiyondaki tüm entity'ler gizlenir; `isShowing` false olur. |
| `isShowing` | salt okunur | Entity'nin gerçekten görünüp görünmediğini (entity + parent + koleksiyon) verir. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/show
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![show ekran görüntüsü](docs/show.png)

*Ekran görüntüsü: `entity.show = false` iken `point.show` tekrar açıldı; İHA hâlâ görünmüyor, yer istasyonu görünüyor. Durumlar Çıktı kutusunda.*

- `entity.show = false` yapıldığında dört graphics'in hepsi birlikte kaybolur; graphics'lerin kendi `show` değerleri `true` kalır.
- Entity gizliyken bir graphics'in `show` değerini açmak onu göstermez: entity seviyesi graphics seviyesini ezer.
- Entity tekrar gösterildiğinde yalnızca kendi `show` değeri `true` olan graphics'ler görünür.
- `viewer.entities.show = false` sonrasında İHA'nın `isShowing` değeri `false` olur, ancak `entity.show` `true` kalır.
