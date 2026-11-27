[← Tüm özellikler (main branch)](https://github.com/haticetecirr/cesiumjs-entity-examples/tree/main)

# `Entity.availability`

## Açıklama

`availability`, entity'nin **hangi zaman aralıklarında var olduğunu** belirleyen bir
`TimeIntervalCollection`'dır. Sahne saati (`viewer.clock.currentTime`) bu aralıkların
dışındayken entity hiç çizilmez ve seçilemez; `entity.isAvailable(time)` `false` döner.
Tanımlanmazsa entity her zaman vardır. İHA görevlerinde bir aracın yalnızca uçuş süresince
görünmesi, geçici uyarı bölgeleri veya CZML/telemetri kayıtlarının oynatılması gibi zaman
tabanlı senaryolarda kullanılır.

- **Kabul ettiği tür:** `TimeIntervalCollection`
- **Varsayılan:** `undefined` (her zaman var)
- **Dokümantasyon:** [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

```js
viewer.entities.add({
  availability: new Cesium.TimeIntervalCollection([
    new Cesium.TimeInterval({
      start: Cesium.JulianDate.fromIso8601("2026-01-01T09:00:20Z"),
      stop: Cesium.JulianDate.fromIso8601("2026-01-01T09:01:00Z"),
    }),
  ]),
  position,
  point: { pixelSize: 16 },
});
```

## Denenen değerler

Saat 09:00:00 – 09:02:00 arasında, 5x hızda ve döngüde çalışır (t = 0 – 120 s).

| Entity | availability | Sonuç |
|---|---|---|
| A (yeşil) | `undefined` | Her zaman görünür. |
| B (turuncu) | `[20 s, 60 s]` | Yalnızca 20–60 s arasında görünür. |
| C (kırmızı) | `[0, 30 s]` ve `[60 s, 90 s]` | İki ayrı aralıkta görünür, aradaki 30 saniyede kaybolur. |
| B, panelden | `[0, 10 s]`, üç kısa aralık, ISO 8601 metninden `09:01:00/09:02:00`, `undefined` | Görünme zamanları seçilen aralığa göre değişir. |

Her entity'nin görünürlüğü değiştiğinde `t = .. s → ...: VAR/YOK` satırı Çıktı kutusuna
yazılır. `isAvailable(şu an)` ve aralık listesi düğmelerle sorgulanabilir.

## Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri. Cesium ion token'ı **gerekmez**.

```bash
git clone https://github.com/haticetecirr/cesiumjs-entity-examples.git
cd cesiumjs-entity-examples
git checkout cesium/hatice/availability
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sol üstteki panelden seçeneklerin değerlerini
değiştirin; her değişiklik sağ alttaki **Çıktı** kutusuna ve tarayıcı konsoluna (F12) yazılır.

> İnternet yoksa veya OpenStreetMap karoları yüklenmezse `http://localhost:5173/?offline`
> adresini kullanın. Ekran görüntüleri bu modda alınmıştır.


## Sonuç

![availability ekran görüntüsü](docs/availability.png)

*Ekran görüntüsü: t = 45 s. A ve B görünür, C (0–30 ve 60–90 s) bu anda yok. Görünürlük değişimleri Çıktı kutusunda.*

- `availability` dışındaki zamanlarda entity'nin hiçbir graphics'i çizilmez; `show = true` olsa bile görünmez. Bu, `show`'dan farklı olarak zamana bağlı bir görünürlüktür.
- Aralıklar `TimeIntervalCollection` içinde birden fazla olabilir (C örneği), böylece entity belirli zamanlarda kaybolup tekrar görünebilir.
- `TimeIntervalCollection.fromIso8601` ile `"başlangıç/bitiş"` biçimindeki ISO 8601 metinlerinden aralık üretilebilir; CZML dosyalarındaki `availability` alanı da bu biçimdedir.
- `entity.isAvailable(time)` istenen herhangi bir zaman için entity'nin var olup olmadığını döndürür; zaman çizelgesi sürüklendiğinde değişimler anında Çıktı kutusuna düşer.
