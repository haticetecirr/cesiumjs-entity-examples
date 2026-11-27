# CesiumJS Entity Örnekleri

[CesiumJS `Entity` ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)
içindeki **her özellik** için ayrı bir branch'te çalışan bir örnek bulunur. Her branch, bu
ortak başlangıç branch'inden (`main`) oluşturulmuştur ve `cesium/<kullanici-adi>/<ozellik-adi>`
şeklinde adlandırılmıştır.

- **CesiumJS sürümü:** 1.147.0
- **Araçlar:** [Vite](https://vite.dev/) + [cesium](https://www.npmjs.com/package/cesium) npm paketi
- **Cesium ion token'ı gerekmez.** Altlık olarak OpenStreetMap, arazi olarak düz elipsoit kullanılır.

## Branch listesi

| # | Özellik | Kabul ettiği tür | Ne işe yarar | Nasıl gösteriliyor | Branch |
|---|---|---|---|---|---|
| 1 | `id` | `string` | Entity'nin benzersiz kimliği | Konsol/arayüz | [`cesium/hatice/id`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/id) |
| 2 | `name` | `string` | İnsan tarafından okunabilir ad | InfoBox + konsol | [`cesium/hatice/name`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/name) |
| 3 | `availability` | `TimeIntervalCollection` | Entity'nin hangi zaman aralıklarında var olduğu | Zaman çizelgesi + konsol | [`cesium/hatice/availability`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/availability) |
| 4 | `show` | `boolean` | Entity'nin ve tüm graphics'lerinin görünürlüğü | Görsel | [`cesium/hatice/show`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/show) |
| 5 | `trackingReferenceFrame` | `TrackingReferenceFrame` | Kamera entity'yi takip ederken kullanılan referans çerçevesi | Görsel (kamera) | [`cesium/hatice/tracking-reference-frame`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/tracking-reference-frame) |
| 6 | `description` | `Property | string` | InfoBox'ta gösterilen HTML açıklama | InfoBox | [`cesium/hatice/description`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/description) |
| 7 | `position` | `PositionProperty | Cartesian3 | CallbackPositionProperty` | Entity'nin konumu | Görsel | [`cesium/hatice/position`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/position) |
| 8 | `orientation` | `Property | Quaternion` | Entity'nin yönelimi | Görsel | [`cesium/hatice/orientation`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/orientation) |
| 9 | `viewFrom` | `Property | Cartesian3` | Takip edilirken kameranın önerilen ofseti | Görsel (kamera) | [`cesium/hatice/view-from`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/view-from) |
| 10 | `parent` | `Entity` | Ebeveyn entity (görünürlük kalıtımı) | Görsel + konsol | [`cesium/hatice/parent`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/parent) |
| 11 | `billboard` | `BillboardGraphics` | Ekrana dönük resim (ikon) | Görsel | [`cesium/hatice/billboard`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/billboard) |
| 12 | `box` | `BoxGraphics` | Kutu | Görsel | [`cesium/hatice/box`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/box) |
| 13 | `corridor` | `CorridorGraphics` | Belirli genişlikte koridor | Görsel | [`cesium/hatice/corridor`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/corridor) |
| 14 | `cylinder` | `CylinderGraphics` | Silindir / koni | Görsel | [`cesium/hatice/cylinder`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/cylinder) |
| 15 | `ellipse` | `EllipseGraphics` | Elips / daire | Görsel | [`cesium/hatice/ellipse`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/ellipse) |
| 16 | `ellipsoid` | `EllipsoidGraphics` | Elipsoit / küre / kubbe | Görsel | [`cesium/hatice/ellipsoid`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/ellipsoid) |
| 17 | `label` | `LabelGraphics` | Metin etiketi | Görsel | [`cesium/hatice/label`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/label) |
| 18 | `model` | `ModelGraphics` | glTF 3B model | Görsel | [`cesium/hatice/model`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/model) |
| 19 | `tileset` | `Cesium3DTilesetGraphics` | 3D Tiles veri seti | Görsel | [`cesium/hatice/tileset`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/tileset) |
| 20 | `path` | `PathGraphics` | Hareket eden entity'nin iz çizgisi | Görsel | [`cesium/hatice/path`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/path) |
| 21 | `plane` | `PlaneGraphics` | Düzlem | Görsel | [`cesium/hatice/plane`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/plane) |
| 22 | `point` | `PointGraphics` | Nokta | Görsel | [`cesium/hatice/point`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/point) |
| 23 | `polygon` | `PolygonGraphics` | Çokgen | Görsel | [`cesium/hatice/polygon`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/polygon) |
| 24 | `polyline` | `PolylineGraphics` | Çoklu çizgi | Görsel | [`cesium/hatice/polyline`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/polyline) |
| 25 | `properties` | `PropertyBag | Object` | Kullanıcı tanımlı özel veriler | Arayüz + konsol | [`cesium/hatice/properties`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/properties) |
| 26 | `polylineVolume` | `PolylineVolumeGraphics` | Bir şeklin çizgi boyunca süpürülmesiyle oluşan hacim | Görsel | [`cesium/hatice/polyline-volume`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/polyline-volume) |
| 27 | `rectangle` | `RectangleGraphics` | Coğrafi dikdörtgen | Görsel | [`cesium/hatice/rectangle`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/rectangle) |
| 28 | `wall` | `WallGraphics` | Duvar | Görsel | [`cesium/hatice/wall`](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/cesium/hatice/wall) |

Graphics türü branch'lerinde (ör. `polyline`) o türün `ConstructorOptions` bölümündeki
**bütün seçenekler** kontrol panelinden farklı değerlerle denenebilir.

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/polyline   # incelemek istediğiniz branch
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresi açılır. Branch değiştirdikten sonra `npm install`
tekrar gerekmez; `npm run dev` yeterlidir.

- İnternet yoksa veya OpenStreetMap karoları yüklenmiyorsa adrese `?offline` ekleyin
  (`http://localhost:5173/?offline`). Bu durumda Cesium ile gelen düşük çözünürlüklü
  Natural Earth II altlığı kullanılır.
- Üretim derlemesi için `npm run build`, derlemeyi önizlemek için `npm run preview`.

### İsteğe bağlı: Cesium ion token'ı

Token olmadan tüm örnekler çalışır. Cesium ion uydu görüntüsü ve adres arama (geocoder)
istenirse:

1. <https://ion.cesium.com/tokens> adresinden ücretsiz bir token alın.
2. `.env.example` dosyasını `.env` olarak kopyalayın.
3. `VITE_CESIUM_ION_TOKEN=` satırına token'ı yazın ve `npm run dev` komutunu yeniden başlatın.

## Kullanılan veriler

- Altlık harita: © [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıcıları.
- İHA modeli: `public/models/CesiumDrone.glb`, CesiumGS örnek verisi, CC-BY 4.0 (Analytical Graphics, Inc., Ed Mackey).
  Ayrıntılar: [public/models/README.md](public/models/README.md).

## Proje yapısı

```
├── index.html                # CESIUM_BASE_URL ayarı
├── vite.config.js
├── scripts/copy-cesium.mjs   # Cesium Workers/Assets dosyalarını public/cesium'a kopyalar
└── src/
    ├── main.js               # Her branch'te değişen örnek kodu
    └── common/
        ├── viewer.js         # Ortak Viewer kurulumu (token'sız), konum yardımcıları
        ├── ui.js             # Kontrol paneli ve ekrandaki "Çıktı" kutusu
        ├── options.js        # HeightReference, ShadowMode gibi enum seçenekleri
        └── materials.js      # Hazır MaterialProperty seçenekleri
```

Her özellik branch'i yalnızca `src/main.js` ve `README.md` dosyalarını değiştirir (gerekirse
`public/` altına örnek veri ekler). Böylece `main` ile karşılaştırıldığında yalnızca o
özelliğe ait kod görünür.

## Kontrol paneli

Sol üstteki panelde her seçenek, Cesium'daki adıyla (`width`, `material` ...) listelenir. Değer
değiştirildiğinde entity anında güncellenir. Görsel etkisi olmayan değerler sağ alttaki
**Çıktı** kutusuna ve tarayıcı konsoluna yazılır.
