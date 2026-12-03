# Ders 6 · 3D ve Story Map

> Hafta 3 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 6](../videolar/README.md) · Sunum: [ders-6.html](../sunumlar/ders-6.html)

---

## 🎯 Çıkış kriteri

**3D arazi, Moda'nın binaları ve kaydırdıkça ilerleyen bir hikâye.**

Hikâye story.json dosyasında durur; kod değişmeden düzenlenebilir.

## 🧰 Hazırlık

Starter deposunda `public/data/moda_buildings.geojson` (Overture'dan küçük bir kutu) ve örnek `story.json` hazırdır ([şablon](../../sablonlar/proje/story.json)).

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–05 dk | Slayt | Bitmiş bir Story Map |
| 05–15 dk | Slayt | Paket 6 özeti |
| 15–30 dk | Canlı | 3D arazi |
| 30–45 dk | Canlı | Binalar |
| 45–75 dk | Canlı | Story Map |
| 75–85 dk | Canlı | Zaman + hikâye |
| 85–90 dk | Slayt | Hafta 3 ödevi |

## 💡 Videolardan dört fikir (özet slaytı)

- **Kamera** — Pitch eğim, bearing yön; flyTo uçar, easeTo kayar.
- **Terrarium kodlaması** — encoding: 'terrarium' unutulursa dağlar bozulur.
- **Boş yükseklik** — coalesce: height, kat × 3 m, sonra varsayılan.
- **Hikâye veride** — story.json değişir, kod değişmez.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | 3D arazi | AWS Terrarium karoları, setTerrain, hillshade | 15–30 dk |
| 2 | Binalar | fill-extrusion, coalesce, zoom 15+ | 30–45 dk |
| 3 | Story Map | story.json + IntersectionObserver + flyTo | 45–75 dk |
| 4 | Zaman + hikâye | timeRange olan adımda animasyon oynar | 75–85 dk |

## 🧾 Ana prompt · Prompt 7

```text
/story adresinde scroll tabanlı bir Story Map oluştur:
- Solda hikâye bölümleri, sağda yapışık (sticky) harita.
- Bölümleri public/story.json'dan oku:
  title, text, image, camera {center, zoom, pitch, bearing}, layers
- Bölüm ekranın ortasına gelince IntersectionObserver ile algıla,
  o kameraya flyTo yap ve katmanları ayarla.
- Mobilde harita üstte, metin altta.
- Mevcut harita bileşenini yeniden kullan.
```

> Canlı gösterim: story.json'da bir zoom değerini değiştirip kaydedin; kod değişmeden hikâye değişir.

### Adım 1 · 3D arazi

```text
Haritaya raster-dem kaynağı ekle:
tiles https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png, encoding 'terrarium', tileSize 256, maxzoom 15.
setTerrain ile exaggeration 1.5 uygula. Hillshade katmanı ve 3D'yi açıp kapatan bir düğme ekle. Atfı haritada göster.
```

### Adım 2 · Binalar

```text
public/data/moda_buildings.geojson'u fill-extrusion katmanı olarak ekle.
Yükseklik için ['coalesce', ['get','height'], ['*', ['get','num_floors'], 3], 6] kullan.
Renk yükseklikle koyulaşsın. Bu katman sadece zoom 15 ve üzerinde görünsün.
```

## 🔍 Kod inceleme listesi

- [ ] raster-dem kaynağında encoding: 'terrarium' var mı?
- [ ] Yükseklik için coalesce ile varsayılan verilmiş mi?
- [ ] Hikâye adımları koddan ayrı bir JSON'da mı?
- [ ] Yeni bir harita mantığı mı yazılmış, yoksa mevcut bileşen mi kullanılmış?

✅ **Kontrol noktası:** Üç bölüm arasında kaydırdıkça kamera ve katmanlar değişiyor mu?

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| Dağlar çukur ya da diken | encoding eksik | encoding: 'terrarium' |
| Arazi çok yavaş | AWS karoları tarayıcıdan yavaş | Exaggeration ve maxzoom'u düşür |
| Binalar düz | height boş, varsayılan yok | coalesce ifadesi |
| Kamera zıplıyor | Birden fazla bölüm tetikleniyor | Eşik ve rootMargin ayarı |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-6-step-K`; dersin sonu `lesson-6-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Hafta 3 ödevi

**Kendi Story Map'in**

1. Kendi temanla en az üç adım
2. En az bir adımda zaman filtresi ya da animasyon
3. Takım arkadaşının PR'ını incele

_Teslim: Cumartesi 24:00 PR · Pazar 20:30 takım demosu_

---

[← Dersler](README.md) · [Ders 7 →](ders-7.md)
