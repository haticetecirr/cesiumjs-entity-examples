[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.parent`

## Açıklama

`parent`, bir entity'yi başka bir entity'nin **altına bağlar** ve aralarında ebeveyn-çocuk
ilişkisi kurar. Bu ilişkinin Cesium'daki etkisi **görünürlüktür**: ebeveyn gizlendiğinde
(`show = false`) çocuklarının `show` değeri `true` kalsa bile çizilmezler. Bu birleşik durum
`entity.isShowing` ile okunur. Graphics'i olmayan bir entity yalnızca "klasör/grup" olarak
kullanılabilir. İHA filolarını, görev gruplarını veya katmanları tek seferde aç/kapa yapmak
için kullanılır.

Ebeveynin `position`, `orientation` gibi değerleri çocuklara **uygulanmaz**; her çocuk kendi
konumunda kalır.

- **Kabul ettiği tür:** `Entity`
- **Varsayılan:** `undefined`
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
const filoA = viewer.entities.add({ id: "filo-a", name: "Filo A" });
viewer.entities.add({ id: "iha-a1", parent: filoA, position, point: { pixelSize: 12 } });
filoA.show = false; // iha-a1 de gizlenir (isShowing === false)
```

## Denenen değerler

| Durum | Değer | Sonuç |
|---|---|---|
| Filo A ve B altında 2'şer İHA, `iha-x` ebeveynsiz | `parent: filoA / filoB / undefined` | Etiketlerde her İHA'nın ebeveyni görünür. |
| `Filo A.show = false` | – | `iha-a1`, `iha-a2` gizlenir (`isShowing = false`), `show` değerleri `true` kalır. |
| `iha-a1.show = false` | – | Yalnızca o İHA gizlenir; ebeveyn etkilenmez. |
| `iha-x.parent` değiştirme | `undefined`, Filo A, Filo B | Çalışırken başka gruba taşınır, artık o grubun görünürlüğünü izler. |
| Çocukları listele | `entities.values.filter(e => e.parent === filo)` | Her filonun çocukları yazdırılır. |
| İç içe hiyerarşi | `filo-a.parent = filo-b.parent = komuta` | `Komuta.show = false` iki filonun tüm İHA'larını gizler. |
| Döngü | `komuta.parent = iha-a1` | Örnekteki kontrol döngüyü tespit eder ve atamayı yapmaz (aşağıdaki nota bakın). |
| Ebeveyne konum verme | `filo-a.position = ...` | Ebeveyn sarı nokta olarak görünür, çocukların konumu değişmez. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/parent
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![parent ekran görüntüsü](docs/parent.png)

*Ekran görüntüsü: `Filo A.show = false` ve `iha-x.parent = Filo A`. Filo A'nın üç İHA'sı gizli, Filo B görünür; çocuk listesi Çıktı kutusunda.*

- Ebeveyn gizlendiğinde çocukların kendi `show` değeri değişmez; yalnızca `isShowing` `false` olur. Ebeveyn tekrar gösterildiğinde çocuklar eski durumlarına döner.
- `parent` sonradan değiştirilebilir; bir İHA bir filodan diğerine taşınabilir.
- Hiyerarşi iç içe olabilir: en üstteki ebeveyn gizlendiğinde tüm alt seviyeler gizlenir.
- **Dikkat:** CesiumJS 1.147 `parent` atamasında döngü kontrolü yapmaz. `komuta.parent = iha-a1` gibi bir döngü oluşursa `isShowing` sonsuz özyinelemeye girer ve *"RangeError: Maximum call stack size exceeded"* hatasıyla çizim durur. Örnekteki `wouldCreateCycle` fonksiyonu atamadan önce bu durumu kontrol eder.
- `parent` konum/yönelim kalıtımı sağlamaz; göreli konum gerekiyorsa çocukların konumu `CallbackPositionProperty` veya `ReferenceProperty` ile hesaplanmalıdır.
