[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.model` (ModelGraphics)

## Açıklama

`model`, entity'nin `position` ve `orientation` değerlerine göre bir **glTF 3B model**
(`.glb` / `.gltf`) çizer. İHA, uçak, araç, bina gibi gerçekçi nesneleri göstermek için
kullanılır. Animasyon oynatma, renklendirme, siluet, ışıklandırma, düğüm dönüşümleri, kesme
düzlemleri ve özel shader gibi pek çok ayarı vardır.

- **Kabul ettiği tür:** `ModelGraphics | ModelGraphics.ConstructorOptions`
- **Dokümantasyon:** [ModelGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/ModelGraphics.html#.ConstructorOptions)
- Modeller: `CesiumDrone.glb` (main'de ortak) ve bu branch'te eklenen `CesiumMilkTruck.glb`. Lisanslar: [public/models/README.md](public/models/README.md).

```js
const position = Cesium.Cartesian3.fromDegrees(29.94, 40.82, 30);
viewer.entities.add({
  position,
  orientation: Cesium.Transforms.headingPitchRollQuaternion(position, new Cesium.HeadingPitchRoll(0, 0, 0)),
  model: { uri: "models/CesiumDrone.glb", minimumPixelSize: 64, silhouetteColor: Cesium.Color.RED, silhouetteSize: 2 },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Gösterir/gizler. |
| `uri` | string \| Resource | – | CesiumDrone.glb, CesiumMilkTruck.glb | Model dosyasının adresi. |
| `scale` | number | `1.0` | 0.1 – 10 | Model ölçeği. |
| `enableVerticalExaggeration` | boolean | `true` | açık / kapalı (+ `scene.verticalExaggeration` 1 – 5) | Sahnenin dikey abartması modelin yüksekliğine uygulansın mı. |
| `minimumPixelSize` | number | `0.0` | 0 – 256 | Model uzaktayken ekranda en az bu kadar piksel görünür. |
| `maximumScale` | number | `undefined` | undefined, 500 – 20000 | `minimumPixelSize` nedeniyle yapılan büyütmenin üst sınırı. |
| `incrementallyLoadTextures` | boolean | `true` | açık / kapalı (model yeniden yüklenir) | Dokular model gösterildikten sonra mı yüklensin. |
| `runAnimations` | boolean | `true` | açık / kapalı | glTF animasyonlarını (pervane dönüşü) oynatır. |
| `clampAnimations` | boolean | `true` | açık / kapalı | Animasyon kareleri arasında olmayan zamanlarda son kareyi tutar. |
| `shadows` | ShadowMode | `ENABLED` | 4 değer | Gölge düşürme/alma. |
| `heightReference` | HeightReference | `NONE` | 7 değerin tümü | Yüksekliğin neye göre yorumlanacağı. |
| `silhouetteColor` | Color | `Color.RED` | renk seçici | Siluet (dış hat) rengi. |
| `silhouetteSize` | number | `0.0` | 0 – 10 piksel | Siluet kalınlığı. |
| `color` | Color | `Color.WHITE` | renk seçici + alfa | Modelle karıştırılan renk. Alfa ile model saydamlaşır. |
| `colorBlendMode` | ColorBlendMode | `HIGHLIGHT` | HIGHLIGHT, REPLACE, MIX | Rengin modele nasıl uygulanacağı. |
| `colorBlendAmount` | number | `0.5` | 0 – 1 | MIX modunda rengin ağırlığı. |
| `imageBasedLightingFactor` | Cartesian2 | `(1.0, 1.0)` | diffuse 0 – 1, specular 0 – 1 | Ortam ışığının (IBL) katkısı. |
| `environmentMapOptions` | DynamicEnvironmentMapManager.ConstructorOptions | `undefined` | `{enabled:false}`, `{brightness:3}`, `{saturation:0}` | Dinamik ortam haritası ayarları. |
| `lightColor` | Color | `undefined` | sahne ışığı, turuncu, mavi, karanlık | Modeli aydınlatan ışığın rengi. |
| `distanceDisplayCondition` | DistanceDisplayCondition | `undefined` | 4 hazır değer | Görünür olduğu mesafe aralığı. |
| `nodeTransformations` | PropertyBag \| Object | `undefined` | anten ×3, lens ×4, gövde +0.3 m | Adlandırılmış düğümlere çeviri/dönüş/ölçek uygular. |
| `articulations` | PropertyBag \| Object | `undefined` | `{ "Gimbal Pitch": -30 }` | `AGI_articulations` uzantılı modellerde eklem değerleri. |
| `clippingPlanes` | ClippingPlaneCollection | `undefined` | üst yarı, sağ yarı | Modelin bir kısmını keser; kesik kenara renkli çizgi çizilebilir. |
| `customShader` | CustomShader | `undefined` | yüksekliğe göre renk, siyah-beyaz | GLSL ile modelin malzemesini değiştirir. |

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/model
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![model ekran görüntüsü](docs/model.png)

*Ekran görüntüsü: `silhouetteSize = 3`, `nodeTransformations = kamera lensi 4 kat büyük`, "Düğüm adlarını yazdır" çıktısı.*

- `minimumPixelSize = 64` verilip "Uzağa git" düğmesine basıldığında 1 m'lik İHA 3 km'den de seçilebilir büyüklükte kalır; `maximumScale` bu büyütmeyi sınırlar.
- `runAnimations` kapatıldığında pervaneler durur; `viewer.clock.shouldAnimate = false` de aynı etkiyi verir çünkü animasyonlar sahne saatine bağlıdır.
- `colorBlendMode = REPLACE` modeli tek renge boyar, `MIX` ile `colorBlendAmount` dokuyla renk arasında geçiş yapar. Seçim vurgusu için `silhouetteColor` / `silhouetteSize` kullanışlıdır.
- `nodeTransformations` için düğüm adları gerekir; "Düğüm adlarını yazdır" düğmesi modeldeki 12 düğümü Çıktı kutusuna yazar.
- `clippingPlanes` normal yönünün tersinde kalan kısmı keser ve kesik kenarı `edgeColor` ile çizer.
- `customShader` ile model yüksekliğe göre maviden kırmızıya boyanabilir veya siyah-beyaz yapılabilir.
- **Not:** `ModelGraphics.lightColor` türü `Color`'dır (alt seviyedeki `Model.lightColor` ise `Cartesian3`). Entity'ye `Cartesian3` verildiğinde CesiumJS 1.147 *"Invalid vec3 value for uniform model_lightColorHdr"* hatasıyla çizimi durdurur.
- **Not:** CesiumDrone modelinde `AGI_articulations` uzantısı olmadığı için `articulations` ayarı görsel bir değişiklik yapmaz; seçenek yalnızca kullanım biçimini göstermek için eklenmiştir.
