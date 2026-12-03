# Ders 4 · Dashboard ve buffer analizi

> Hafta 2 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 4](../videolar/README.md) · Sunum: [ders-4.html](../sunumlar/ders-4.html)

---

## 🎯 Çıkış kriteri

**Filtreyle değişen sayılar, aylık grafik ve metre cinsinden buffer.**

Üç KPI kartı, depremlerin aylara göre dağılımı ve buffer içindeki depremlerin sayısı; Turf ve PostGIS sonucu yan yana.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–05 dk | Slayt | Bugünün çıkışı |
| 05–15 dk | Slayt | Paket 4 özeti |
| 15–30 dk | Canlı | İstatistikler ve KPI |
| 30–45 dk | Canlı | Grafik |
| 45–70 dk | Canlı | Turf.js buffer |
| 70–80 dk | Canlı | PostGIS ile karşılaştır |
| 80–90 dk | Slayt | Hafta 2 ödevi |

## 💡 Videolardan dört fikir (özet slaytı)

- **Saymayı veritabanına yaptır** — Satırları indirme, sonucu iste.
- **Grafiği güncelle** — Her seferinde yeniden yaratma, kapanınca destroy et.
- **units: 'meters'** — Birim verilmezse Turf kilometre varsayar.
- **Analiz ayrı katmanda** — Kullanıcının analizi gerçek veriye karışmaz.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | İstatistik fonksiyonları | MCP ile event_stats ve events_by_month, sonra KPI kartları | 15–30 dk |
| 2 | Grafik | Chart.js çubuk grafiği, filtreyle güncelleniyor | 30–45 dk |
| 3 | Buffer | Turf.js, metre, içindeki depremler | 45–70 dk |
| 4 | PostGIS ile karşılaştır | ST_DWithin sonucu Turf ile yan yana | 70–80 dk |

## 🧾 Ana prompt · Prompt 5

```text
Turf.js ile buffer analizi ekle:
1. 'Analiz' düğmesiyle kullanıcı haritada bir nokta seçsin.
2. Mesafe metre cinsinden girilsin (varsayılan 500).
3. turf.buffer'da units: 'meters' kullan.
4. Buffer'ı ayrı bir GeoJSON kaynağında yarı saydam göster.
5. İçindeki depremleri bul, say ve vurgula.
6. 'Temizle' düğmesi analiz katmanını boşaltsın.
Fonksiyonları src/analysis/ altında ayrı dosyalara böl.
```

> Soru: buffer içindeki depremleri nereden aldık? Sadece yüklü tile'lar sayılıyorsa sonuç zoom'a göre değişir.

### Adım 1 · İstatistikler (MCP + Prompt 4)

```text
Supabase MCP araçlarını kullan. events tablosu için iki fonksiyon yaz (migration olarak, önce göster):
1. event_stats(min_mag numeric): toplam sayı, en büyük büyüklük, son 30 gündeki sayı.
2. events_by_month(min_mag numeric): ay ve sayı (date_trunc ile).
SECURITY INVOKER ve STABLE olsun. Sonra ikisini de örnek bir değerle test et.
```

### Adım 4 · PostGIS ile karşılaştırma

```text
MCP ile events_within(lon, lat, meters) fonksiyonu yaz; ST_DWithin ve geography kullansın.
Uygulamada Turf sonucu ile bu fonksiyonun sonucunu yan yana göster.
```

## 🔍 Kod inceleme listesi

- [ ] turf.buffer'da units: 'meters' var mı?
- [ ] Grafik yeniden yaratılmadan mı güncelleniyor?
- [ ] KPI fonksiyonlarına filtre parametresi gidiyor mu?
- [ ] Analiz sonucu ayrı bir kaynakta mı?

✅ **Kontrol noktası:** Turf ve PostGIS aynı sayıyı mı verdi? Fark varsa neden?

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| Buffer tüm İstanbul'u kaplıyor | units verilmemiş | { units: 'meters' } |
| Canvas is already in use | Grafik yok edilmeden yaratılıyor | chart.destroy() ya da güncelleme |
| KPI'lar filtreyle değişmiyor | Filtre parametresi gönderilmiyor | RPC'ye min_mag ekle |
| Sayım zoom'a göre değişiyor | Sadece yüklü tile'lar sayılıyor | PostGIS fonksiyonunu kullan |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-4-step-K`; dersin sonu `lesson-4-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Hafta 2 ödevi

**Kendi verinle dashboard ve analiz**

1. En az üç KPI ve bir grafik
2. Kullanıcının belirlediği mesafeyle buffer analizi
3. Takım arkadaşının PR'ını incele

_Teslim: Cumartesi 24:00 PR · Pazar 20:30 takım demosu_

---

[← Dersler](README.md) · [Ders 5 →](ders-5.md)
