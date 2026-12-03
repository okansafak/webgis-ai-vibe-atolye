# Ders 5 · Zaman filtresi ve animasyon

> Hafta 3 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 5](../videolar/README.md) · Sunum: [ders-5.html](../sunumlar/ders-5.html)

---

## 🎯 Çıkış kriteri

**Tarih aralığı, kaydırıcı, Play/Pause ve heatmap.**

Veri yeniden indirilmeden filtrelenir, animasyon akıcıdır ve Pause'da tamamen durur.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–10 dk | Slayt | Hafta 2'den örnekler |
| 10–18 dk | Slayt | Paket 5 özeti |
| 18–30 dk | Canlı | Zaman alanı (MCP) |
| 30–45 dk | Canlı | Tarih filtresi |
| 45–70 dk | Canlı | Kaydırıcı ve Play/Pause |
| 70–80 dk | Canlı | Heatmap |
| 80–90 dk | Slayt | Hikâye fikri |

## 💡 Videolardan dört fikir (özet slaytı)

- **UTC sakla, yerelde göster** — timestamptz ile gün kaymaz.
- **MVT'de tarih = sayı** — Milisaniye cinsinden t alanı.
- **requestAnimationFrame + useRef** — Her karede React state'i güncellenmez.
- **Pencereli mi, birikimli mi?** — İki gösterim iki farklı soruya cevap verir.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Zaman alanı | MCP ile events_mvt ve t alanı | 18–30 dk |
| 2 | Tarih filtresi | setFilter, yeni istek yok | 30–45 dk |
| 3 | Kaydırıcı ve Play/Pause | Hız seçimi, 7 günlük pencere | 45–70 dk |
| 4 | Heatmap | Büyüklüğe göre ağırlık, birikimli görünüm | 70–80 dk |

## 🧾 Ana prompt · Prompt 6

```text
Zaman animasyonu ekle:
- Kaydırıcı, Play/Pause ve hız seçimi (1 gün / 1 hafta / 1 ay per saniye).
- requestAnimationFrame kullan; geçerli zamanı useRef'te tut.
- Her karede React state'ini değil, sadece haritanın filtresini güncelle.
- Kaydırıcıyı saniyede en fazla 10 kez güncelle.
- Son 7 günlük pencereyi göster.
- Pause'da ve bileşen kapanınca cancelAnimationFrame çağır.
```

> React DevTools 'Highlight updates' ile gösterin: doğru kodda animasyonda yalnızca kaydırıcı yeniden çiziliyor.

### Adım 1 · Zaman alanı (MCP)

```text
events için locations_mvt'ye benzer bir events_mvt fonksiyonu yaz. id, magnitude ve event_date'i taşı.
Tarihi extract(epoch from event_date) * 1000 ile milisaniye cinsinden 't' adlı bir sayı olarak ekle.
Migration olarak önce göster, sonra test et.
```

### Adım 4 · Heatmap

```text
events için bir heatmap katmanı ekle; ağırlığı büyüklüğe bağla.
'Birikimli' seçeneği açıkken filtre başlangıcı sabit kalsın, sadece bitiş ilerlesin.
```

## 🔍 Kod inceleme listesi

- [ ] t alanı MVT'de sayı (milisaniye) olarak mı geliyor?
- [ ] Animasyonda React state'i her karede güncelleniyor mu?
- [ ] cancelAnimationFrame çağrılıyor mu?
- [ ] Tarih filtresi yeni ağ isteği oluşturuyor mu?

✅ **Kontrol noktası:** Pause'a basınca animasyon tamamen duruyor mu? ✅ / ❌

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| Filtre hiçbir şey göstermiyor | Tarih MVT'de metin | t alanını milisaniye sayısı ver |
| Animasyon takılıyor | Her karede state güncelleniyor | useRef + seyrek kaydırıcı |
| Pause sonrası sürüyor | cancelAnimationFrame yok | Kimliği sakla ve iptal et |
| Depremler bir gün kaymış | Zaman dilimi dönüşümü yanlış | Veri UTC, gösterim yerel |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-5-step-K`; dersin sonu `lesson-5-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Hikâyeni düşün**

1. Kendi temanla 3 adımlık bir hikâye fikri yaz
2. Her adım için bir kamera konumu düşün
3. Paket 6 videolarını izle

_Perşembe 20:30 · Ders 6: 3D ve Story Map_

---

[← Dersler](README.md) · [Ders 6 →](ders-6.md)
