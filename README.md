[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.orientation`

## Açıklama

`orientation`, entity'nin **yönelimini** (dönüşünü) bir `Quaternion` ile tanımlar. Dönüş,
entity'nin konumundaki Dünya'ya sabit çerçevede verilir; pratikte
`Cesium.Transforms.headingPitchRollQuaternion(konum, HeadingPitchRoll)` ile yerel
doğu-kuzey-yukarı eksenlerine göre **heading (yön), pitch (yunuslama), roll (yatış)**
açılarından üretilir. İHA'nın IMU/telemetri verisindeki duruş açılarını 3B modele uygulamak
için kullanılır.

`model`, `box`, `cylinder`, `ellipsoid` ve `plane` graphics'lerini etkiler. `point`, `label`
ve `billboard` her zaman ekrana döndüğü için etkilenmez.

- **Kabul ettiği tür:** `Property | Quaternion`
- **Varsayılan:** `undefined` (yerel doğu-kuzey-yukarı eksenleri, yani heading = pitch = roll = 0)
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
const position = Cesium.Cartesian3.fromDegrees(29.94, 40.82, 40);
const hpr = new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(45), Cesium.Math.toRadians(20), Cesium.Math.toRadians(-30));
viewer.entities.add({
  position,
  orientation: Cesium.Transforms.headingPitchRollQuaternion(position, hpr),
  model: { uri: "models/CesiumDrone.glb" },
});
```

## Denenen değerler

| Değer | Tür | Sonuç |
|---|---|---|
| heading 0° – 360°, pitch -90° – 90°, roll -90° – 90° | `Quaternion` (`headingPitchRollQuaternion`) | İHA modeli ve turuncu kutu birlikte döner; Quaternion bileşenleri Çıktı kutusuna yazılır. |
| `undefined` | – | Model varsayılan yönelime (heading 0) döner. |
| `VelocityOrientationProperty(position)` | `Property` | Uçuşta İHA'nın burnu hareket yönüne döner; kamera İHA'yı takip eder. |
| Uçuşta `undefined` | – | İHA hareket etse de hep aynı yöne bakar (yan yan kayar). |
| Zamanla artan heading | `CallbackProperty` | İHA yerinde sürekli döner. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/orientation
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![orientation ekran görüntüsü](docs/orientation.png)

*Ekran görüntüsü: heading = 45°, pitch = 20°, roll = -30°. İHA ve kutu aynı Quaternion ile döndürülmüş, değerler Çıktı kutusunda.*

- Açılar Cesium'da **radyan** cinsindendir; örnekte `Cesium.Math.toRadians` ile dereceden çevrilir.
- Aynı HPR değeri farklı konumlarda farklı Quaternion verir, çünkü yerel doğu-kuzey-yukarı eksenleri Dünya üzerindeki konuma göre değişir. Bu yüzden `headingPitchRollQuaternion` konumu da parametre olarak alır.
- `VelocityOrientationProperty` ek hesaplama gerektirmeden hareket eden İHA'nın doğru yöne bakmasını sağlar. `orientation` verilmezse model hareket yönünden bağımsız olarak hep kuzey-doğu eksenlerine göre durur.
- Yönelim, kutu gibi basit geometrilere de uygulanır; nokta ve etiketlerde görünür bir etkisi yoktur.
