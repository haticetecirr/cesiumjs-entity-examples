[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.tileset` (Cesium3DTilesetGraphics)

## Açıklama

`tileset`, bir **3D Tiles** veri setini (şehir modelleri, fotogrametri, nokta bulutu vb.)
entity olarak sahneye ekler. 3D Tiles, büyük 3B verileri kameraya olan uzaklığa göre farklı
detay seviyelerinde (LOD) parça parça yükleyen açık bir standarttır. İHA ile üretilen
fotogrametri modellerini veya bina verilerini haritada göstermek için kullanılır.

- **Kabul ettiği tür:** `Cesium3DTilesetGraphics | Cesium3DTilesetGraphics.ConstructorOptions`
- **Dokümantasyon:** [Cesium3DTilesetGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Cesium3DTilesetGraphics.html#.ConstructorOptions)
- Örnek veri: CesiumJS test verisindeki küçük bina tileset'i (`Specs/Data/Cesium3DTiles/Tilesets/Tileset`, Apache-2.0), `public/tilesets/sample/` altına kopyalandı. 1 ana tile ve 4 alt tile içerir.

```js
viewer.entities.add({
  tileset: {
    uri: "tilesets/sample/tileset.json",
    maximumScreenSpaceError: 16,
  },
});
```

## Denenen seçenekler

| Seçenek | Tür | Varsayılan | Örnekte denenen değerler | Etkisi |
|---|---|---|---|---|
| `show` | boolean | `true` | açık / kapalı | Tileset'i gösterir/gizler. |
| `uri` | string \| Resource | – | yerel örnek, aynı örneğin GitHub URL'i, (token varsa) Cesium OSM Buildings | `tileset.json` adresi. |
| `maximumScreenSpaceError` | number | `16` | 1 – 256 | Detay seviyesi eşiği. Küçük değer daha fazla ve daha detaylı tile yükler. |

Ek olarak (Entity seçeneği olmayan) `debugShowBoundingVolume` onay kutusu ve tile sayısını
yazdıran düğme, LOD davranışını görünür kılmak için eklenmiştir. Yüklenen her tile'ın adı
`tileLoad` olayıyla Çıktı kutusuna yazılır.

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/tileset
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


> Cesium OSM Buildings seçeneği yalnızca `.env` dosyasında `VITE_CESIUM_ION_TOKEN` tanımlıysa listede görünür.

## Sonuç

![tileset ekran görüntüsü](docs/tileset.png)

*Ekran görüntüsü: varsayılan `maximumScreenSpaceError = 16`, `debugShowBoundingVolume = true` (beyaz kutular tile sınırları), çizilen tile sayısı Çıktı kutusunda. Bu tileset'te `refine: "ADD"` kullanıldığı için alt tile'lar ana tile'ın yerine geçmez, ona eklenir.*

- Varsayılan `maximumScreenSpaceError = 16` ile bu mesafede ana tile ve 4 alt tile (`ll`, `lr`, `ul`, `ur`) birlikte çizilir: çizilen tile sayısı **5**.
- Değer 256'ya çıkarıldığında Cesium kaba ana tile'ı (`parent.b3dm`) yeterli bulur ve alt tile'ları çizmez: çizilen tile sayısı **1**. 64 değerinde bu mesafede hâlâ 5 tile çizilir; kamera uzaklaştıkça eşik daha erken aşılır.
- `debugShowBoundingVolume` açıkken her tile'ın sınır kutusu çizilir; hangi seviyenin çizildiği bu şekilde görülebilir.
- `uri` değiştirildiğinde eski tileset kaldırılır ve yenisi yüklenir. Uzak URL'den yükleme için sunucunun CORS izni vermesi gerekir (GitHub raw verir).
