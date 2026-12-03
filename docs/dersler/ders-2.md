# Ders 2 · Supabase, MCP ve MVT katmanı

> Hafta 1 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 2](../videolar/README.md) · Sunum: [ders-2.html](../sunumlar/ders-2.html)

---

## 🎯 Çıkış kriteri

**Veritabanından gelen katman haritanda, panelden açılıp kapanıyor.**

locations ve events tabloları dolu, MVT fonksiyonu test edildi, her şema değişikliği migration olarak depoda.

## 🧰 Hazırlık

Kurulum gününde herkesin Supabase geliştirme projesi açılmış ve MCP bağlantısı test edilmiş olmalı ([MCP kurulumu](../mcp/kurulum.md)). Starter deposunda `data/seed.sql` hazırdır.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–05 dk | Slayt | Bugünün mimarisi |
| 05–15 dk | Slayt | Paket 2 özeti |
| 15–35 dk | Canlı | MCP ile tablolar ve veri |
| 35–60 dk | Canlı | MVT fonksiyonu ve harita |
| 60–75 dk | Canlı | Katman paneli |
| 75–85 dk | Canlı | Güvenlik incelemesi |
| 85–90 dk | Slayt | Hafta 1 ödevi |

## 💡 Videolardan dört fikir (özet slaytı)

- **4326 sakla, 3857'de göster** — Veritabanında derece, haritada Web Mercator.
- **Anon key ve service role key** — Anon key tarayıcıya gider. Service role key asla.
- **z/x/y** — Harita sadece ekranda gördüğü kareleri ister.
- **SECURITY INVOKER** — Tablo kuralları fonksiyonun içinde de geçerli kalır.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | MCP ile tablolar | PostGIS + iki tablo + GIST indeksi; SQL'i oku, onayla | 15–25 dk |
| 2 | Veri | seed.sql'i çalıştır, kayıtları say | 25–35 dk |
| 3 | MVT fonksiyonu | Migration + z=13, x=4756, y=3072 testi | 35–45 dk |
| 4 | Haritaya bağla | addProtocol + Accept: application/octet-stream | 45–60 dk |
| 5 | Katman paneli | Görünürlük ve opaklık | 60–75 dk |

## 🧾 Ana prompt · Prompt 2 · MCP

```text
ROL:
PostgreSQL ve PostGIS uzmanı backend geliştiricisisin. Supabase MCP araçlarını kullan.
İSTEK:
locations için MVT üreten bir fonksiyon yaz:
- z, x, y integer · dönüş tipi bytea
- ST_TileEnvelope, ST_AsMVTGeom (3857), ST_AsMVT · katman adı 'locations'
- id, name, category taşı; id'yi feature id olarak ver
- SECURITY INVOKER ve STABLE
SIRA:
Migration olarak hazırla, UYGULAMADAN ÖNCE GÖSTER.
Sonra z=13, x=4756, y=3072 için tile uzunluğunu test et.
```

> MCP sadece geliştirme projesine bağlı ve tek projeye kısıtlı. Otomatik onay kapalı.

### Adım 1 · Tablolar (MCP)

```text
Supabase MCP araçlarını kullan.
1. PostGIS eklentisini aç.
2. locations tablosu: id uuid, name text, category text, description text, created_at timestamptz, geom geometry(Point, 4326).
3. events tablosu: id uuid, title text, category text, magnitude numeric, event_date timestamptz, description text, geom geometry(Point, 4326).
4. İki tablonun geom sütununa GIST indeksi ekle.
Bunları tek bir migration olarak hazırla. UYGULAMADAN ÖNCE SQL'i bana göster.
```

### Adım 2 · Veri (MCP)

```text
data/seed.sql dosyasını MCP ile çalıştır.
Sonra iki tablodaki kayıt sayısını ve geometri SRID'ini salt okunur bir sorguyla kontrol et.
```

### Adım 4 · Haritaya bağla

```text
React + MapLibre uygulamamda Supabase'deki locations_mvt fonksiyonunu vektör katmanı olarak göster.
- maplibregl.addProtocol ile 'supabase-mvt://{z}/{x}/{y}' biçiminde özel bir protokol tanımla.
- Tile'ı fetch ile /rest/v1/rpc/locations_mvt adresinden al; apikey ve Authorization başlıklarını ekle,
  'Accept: application/octet-stream' iste ve ArrayBuffer döndür.
- URL ve anon key'i import.meta.env.VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY'den oku.
- Katmanı kategoriye göre renklendirilmiş circle katmanı olarak ekle.
Service role key KULLANMA.
```

### Adım 5 · Katman paneli (Prompt 3)

```text
Katman paneline locations katmanı için görünürlük kutusu ve opaklık kaydırıcısı ekle.
React state değiştiğinde ayrı bir useEffect setLayoutProperty ve setPaintProperty ile haritayı güncellesin.
Harita kaynaklarını yeniden oluşturma.
```

## 🔍 Kod inceleme listesi

- [ ] Fonksiyonda SECURITY INVOKER ve integer parametreler var mı?
- [ ] .env dosyası .gitignore'da mı?
- [ ] Kodda service role key geçiyor mu?
- [ ] supabase/migrations klasöründe MCP'nin uyguladığı dosyalar var mı?

✅ **Kontrol noktası:** Kadıköy'deki yeşil alanları renkli noktalar olarak görenler ✅ yazsın.

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| Katman boş, istekler 200 | Tile metin (hex) olarak geliyor | Accept: application/octet-stream; rpc yerine fetch |
| 401 / 403 | apikey başlığı eksik | Başlıkları kontrol et |
| Noktalar Afrika açıklarında | Enlem/boylam ters | Seed'de boylam, enlem sırası |
| MCP araçları görünmüyor | Bağlantı onaylanmamış | MCP'yi yeniden yetkilendir |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-2-step-K`; dersin sonu `lesson-2-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Hafta 1 ödevi

**Kendi tema verin haritada**

1. Verini MCP ile Supabase'e yükle
2. En az iki katman ve bir kategorik filtre
3. Takım arkadaşının PR'ını incele

_Teslim: Cumartesi 24:00 PR · Pazar 20:30 takım demosu_

---

[← Dersler](README.md) · [Ders 3 →](ders-3.md)
