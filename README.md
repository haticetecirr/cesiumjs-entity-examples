[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.position`

## Açıklama

`position`, entity'nin **dünyadaki konumudur** (Dünya merkezli, Dünya'ya sabit `Cartesian3`,
metre). `point`, `label`, `billboard`, `model`, `box`, `cylinder`, `ellipse`, `ellipsoid`,
`plane` gibi graphics'ler bu konumda çizilir; `path` bu konumun zaman içindeki değişimini
gösterir. `polyline`, `polygon`, `wall` gibi kendi konum listesi olan graphics'ler `position`
kullanmaz.

Konum sabit (`Cartesian3`), zamana bağlı örneklenmiş (`SampledPositionProperty`) veya her
karede hesaplanan (`CallbackPositionProperty`) olabilir. İHA takibinde telemetriden gelen
konumlar genellikle `SampledPositionProperty`'ye eklenir.

- **Kabul ettiği tür:** `PositionProperty | Cartesian3 | CallbackPositionProperty`
- **Varsayılan:** `undefined`
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
// Sabit konum
entity.position = Cesium.Cartesian3.fromDegrees(29.94, 40.82, 300);

// Zamana bağlı konum
const sampled = new Cesium.SampledPositionProperty();
sampled.addSample(Cesium.JulianDate.fromIso8601("2026-01-01T09:00:00Z"), Cesium.Cartesian3.fromDegrees(29.93, 40.82, 300));
sampled.addSample(Cesium.JulianDate.fromIso8601("2026-01-01T09:00:05Z"), Cesium.Cartesian3.fromDegrees(29.94, 40.83, 320));
entity.position = sampled;
```

## Denenen değerler

| Değer | Tür | Sonuç |
|---|---|---|
| `Cartesian3.fromDegrees(lon, lat, h)`, yükseklik 0 – 1000 m | `Cartesian3` → `ConstantPositionProperty` | Nokta yükselir/alçalır. |
| Boylam kayması ±0.02° | `Cartesian3` | Nokta doğu-batı yönünde taşınır. |
| Haritaya tıklanan nokta | `Cartesian3` (`pickEllipsoid`) | Nokta tıklanan yerin 300 m üzerine taşınır. |
| 120 s'lik uçuş, 5 s aralıklı örnekler | `SampledPositionProperty` | Zaman çizelgesiyle birlikte hareket eder. |
| `LagrangePolynomialApproximation`, `LinearApproximation`, `HermitePolynomialApproximation` | enterpolasyon | Örnekler arasındaki yolun yumuşaklığı değişir (sarı iz). |
| Fonksiyonla hesaplanan daire | `CallbackPositionProperty` | Konum her karede yeniden hesaplanır. |
| `undefined` | – | Konuma bağlı graphics'ler çizilmez. |

Her değişiklikte konum boylam/enlem/yükseklik ve property türü olarak Çıktı kutusuna yazılır.

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/position
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![position ekran görüntüsü](docs/position.png)

*Ekran görüntüsü: `SampledPositionProperty` + `LinearApproximation`; sarı izde 5 saniyelik örnekler arasındaki düz parçalar görülüyor.*

- `Cartesian3` doğrudan verildiğinde Cesium onu `ConstantPositionProperty`'ye sarar; `entity.position.getValue(time)` her zaman aynı konumu döndürür.
- `SampledPositionProperty` ile konum zaman çizelgesine bağlanır; ileri/geri sarıldığında İHA o zamandaki konuma gider. Örnek aralığının dışındaki zamanlarda `getValue` `undefined` döndürür.
- `LinearApproximation` örnekleri düz çizgilerle birleştirir (köşeli iz); `Lagrange` ve `Hermite` yumuşak eğri üretir.
- `CallbackPositionProperty` zaman çizelgesinden bağımsız, her karede çağrılan bir fonksiyonla konum üretir; WebSocket'ten gelen canlı veri gibi durumlar için uygundur.
