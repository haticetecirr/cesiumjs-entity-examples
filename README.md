[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.viewFrom`

## Açıklama

`viewFrom`, kamera entity'yi **takip etmeye başladığında** (`viewer.trackedEntity = entity` veya
InfoBox'taki kamera simgesi) kameranın entity'ye göre yerleşeceği **önerilen başlangıç
ofsetidir**. Metre cinsinden bir `Cartesian3` olarak verilir ve entity'nin takip çerçevesinde
(`trackingReferenceFrame`; ENU'da x = doğu, y = kuzey, z = yukarı) yorumlanır. Takip
başladıktan sonra kullanıcı kamerayı serbestçe döndürebilir. Takip edilmeyen entity'lerde
görsel etkisi yoktur. İHA takibinde "arkadan ve biraz yukarıdan" gibi sabit bir başlangıç
görüntüsü vermek için kullanılır.

- **Kabul ettiği tür:** `Property | Cartesian3`
- **Varsayılan:** `undefined` (Cesium entity'nin sınır küresine göre bir ofset hesaplar)
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
const iha = viewer.entities.add({
  position,
  model: { uri: "models/CesiumDrone.glb" },
  viewFrom: new Cesium.Cartesian3(-60, -60, 40), // 60 m batı, 60 m güney, 40 m yukarı
});
viewer.trackedEntity = iha;
```

## Denenen değerler

Her seçimde takip yeniden başlatıldı ve 1.5 saniye sonra kameranın İHA'ya göre konumu
(doğu, kuzey, yukarı) ölçülerek Çıktı kutusuna yazıldı. Takip çerçevesi `ENU`.

| viewFrom | Ölçülen kamera ofseti (D, K, Y) | Uzaklık |
|---|---|---|
| `(-60, -60, 40)` güneybatıdan | (-60, -60, 40) m | 94 m |
| `(0, -80, 20)` güneyden, alçak | (0, -80, 20) m | 82 m |
| `(120, 0, 30)` doğudan | (120, 0, 30) m | 124 m |
| `(0, -1, 300)` tepeden | (0, -1, 300) m | 300 m |
| `(-1500, -1500, 1000)` çok uzaktan | (-1500, -1500, 1000) m | 2345 m |
| `undefined` | (0, -7, 8) m | 11 m (modelin boyutuna göre Cesium hesapladı) |

Uçan İHA ile ayrıca iki durum denenir: `trackingReferenceFrame = ENU` (ofset doğu/kuzey
eksenlerine göre, kamera kuzeye sabit) ve `VELOCITY` (ofset İHA'nın gidiş yönüne göre).

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/view-from
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![view-from ekran görüntüsü](docs/view-from.png)

*Ekran görüntüsü: `viewFrom = (120, 0, 30)`; kamera İHA'nın 120 m doğusunda ve 30 m üstünde, batıya bakıyor (arkada "BATI" işareti).*

- Kamera tam olarak verilen ofsete yerleşir; ölçülen değerler `viewFrom` ile birebir aynıdır.
- `viewFrom` yalnızca takibin **başlangıcında** kullanılır. Değer değiştirildiğinde etkisini görmek için takip yeniden başlatılmalıdır (örnekte otomatik yapılır).
- Tanımlanmadığında Cesium entity'nin sınır küresine göre yakın bir ofset seçer; küçük bir İHA modelinde bu yaklaşık 11 m'dir.
- `(0, -1, 300)` gibi neredeyse dik bir ofset tepeden (harita benzeri) görünüm verir. Tam dikey `(0, 0, 300)` yerine küçük bir y değeri verilmesi kameranın yön belirsizliğini önler.
- Ofsetin eksenleri `trackingReferenceFrame`'e bağlıdır: `VELOCITY` ile uçan İHA'da negatif x değeri kamerayı İHA'nın arkasına yerleştirir.
