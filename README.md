[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.trackingReferenceFrame`

## Açıklama

`trackingReferenceFrame`, kamera bu entity'yi **takip ederken** (`viewer.trackedEntity = entity`
veya InfoBox'taki kamera simgesi) hangi **referans çerçevesine** göre konumlanacağını belirler.
Kameranın İHA döndükçe onunla birlikte dönüp dönmeyeceğini (kuzeye sabit harita görünümü mü,
arkadan takip "chase" kamerası mı) bu seçenek kontrol eder. Takip edilmeyen entity'lerde
görsel etkisi yoktur.

| Değer | Anlamı |
|---|---|
| `AUTODETECT` (0) | Cesium entity'nin hızına göre seçer: yere yakın ve yavaş nesnelerde ENU, uydular gibi hızlı nesnelerde VVLH. |
| `ENU` (1) | Entity'nin yerel doğu-kuzey-yukarı çerçevesi. Kamera kuzeye sabit kalır. |
| `INERTIAL` (2) | Entity'nin `orientation` değerine göre çerçeve. orientation yoksa AUTODETECT'e düşer. |
| `VELOCITY` (3) | Hız vektörüne göre yönlenen çerçeve. Kamera hareket yönüyle birlikte döner. |

- **Kabul ettiği tür:** `TrackingReferenceFrame`
- **Varsayılan:** `TrackingReferenceFrame.AUTODETECT`
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions), [TrackingReferenceFrame](https://cesium.com/learn/cesiumjs/ref-doc/global.html#TrackingReferenceFrame)

```js
const iha = viewer.entities.add({
  position: sampledPosition,
  orientation: new Cesium.VelocityOrientationProperty(sampledPosition),
  trackingReferenceFrame: Cesium.TrackingReferenceFrame.VELOCITY,
  model: { uri: "models/CesiumDrone.glb" },
});
viewer.trackedEntity = iha;
```

## Denenen değerler

İHA 120 saniyede dairesel bir rota uçar (saat 3x), kamera İHA'yı takip eder ve her 2 saniyede
kameranın heading/pitch açıları Çıktı kutusuna yazılır. Değer değiştirildiğinde takip yeniden
başlatılır.

| Değer | Ölçülen kamera heading (t ≈ 31 → 50 s) | Sonuç |
|---|---|---|
| `AUTODETECT` | 90° → 90° → 90° → 90° | Yavaş ve alçak uçan İHA için ENU seçildi; kamera dönmüyor. |
| `ENU` | 90° → 90° → 90° → 90° | Kamera kuzeye sabit; İHA ekranda daire çiziyor. |
| `INERTIAL` | 268° → 248° → 228° → 209° | Kamera İHA'nın orientation'ıyla (VelocityOrientationProperty) dönüyor. |
| `VELOCITY` | 267° → 247° → 227° → 208° | Kamera hareket yönüyle dönüyor; İHA hep aynı açıdan, arkadan görünüyor. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/tracking-reference-frame
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![tracking-reference-frame ekran görüntüsü](docs/tracking-reference-frame.png)

*Ekran görüntüsü: `trackingReferenceFrame = VELOCITY`; kamera İHA'yı hareket yönüne göre takip ediyor. Kamera açıları Çıktı kutusunda.*

- `ENU` ve `AUTODETECT` ile kameranın heading değeri sabit kalır: harita kuzey yukarı dururken İHA ekranda döner. Bu, yer istasyonu/harita odaklı izleme için uygundur.
- `VELOCITY` ile kamera İHA'nın gittiği yöne göre döner; pilot bakışına yakın bir "arkadan takip" görüntüsü elde edilir.
- `INERTIAL` entity'nin `orientation` değerini kullandığından, bu örnekte orientation hız yönünden hesaplandığı için VELOCITY ile hemen hemen aynı sonuç verir. Gerçek IMU verisiyle (yatış, yunuslama) kamera İHA'nın duruşunu da izler.
- Seçenek yalnızca takip başlarken okunur; çalışırken değiştirildiğinde etkisi için takip yeniden başlatılmalıdır (örnekte otomatik yapılır).
- Takip başlarken kameranın ilk ofseti `viewFrom` ile belirlenir (bu örnekte İHA'nın 60 m arkası, 25 m üstü).
