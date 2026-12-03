# Ders 3 · Etkileşim, filtre ve öznitelik tablosu

> Hafta 2 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 3](../videolar/README.md) · Sunum: [ders-3.html](../sunumlar/ders-3.html)

---

## 🎯 Çıkış kriteri

**Tıkla, ara, filtrele; tablo ve harita aynı seçimi paylaşıyor.**

Popup ve detay paneli, hover vurgusu, kategori filtresi, sıralanabilir tablo ve Excel'de doğru açılan CSV.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–10 dk | Slayt | Hafta 1'den örnekler |
| 10–18 dk | Slayt | Paket 3 özeti |
| 18–35 dk | Canlı | Click, hover, popup |
| 35–50 dk | Canlı | Arama ve filtre |
| 50–70 dk | Canlı | Öznitelik tablosu |
| 70–80 dk | Canlı | CSV dışa aktarma |
| 80–90 dk | Slayt | Perşembe'ye hazırlık |

## 💡 Videolardan dört fikir (özet slaytı)

- **Hover = feature-state** — Katmanı yeniden çizmeden tek nesneyi vurgula.
- **setHTML değil setText** — Veritabanından gelen metin kod olarak çalışmasın.
- **Filtre ifadeleri** — Bir operatör ve argümanları: match, in, all.
- **Tek seçim state'i** — Harita ve tablo aynı id'yi okur.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Click, hover, popup | Popup setText ile, detay paneli dolu | 18–35 dk |
| 2 | Arama ve filtre | setFilter + 300 ms debounce | 35–50 dk |
| 3 | Öznitelik tablosu | Sayfalı, sıralanabilir, flyTo ile senkron | 50–70 dk |
| 4 | CSV | UTF-8 BOM ile Türkçe karakterler doğru | 70–80 dk |

## 🧾 Ana prompt · Adım 1

```text
locations katmanına etkileşim ekle:
- Tıklayınca ad ve kategoriyi gösteren bir popup aç.
  İçeriği setHTML ile DEĞİL, setText ya da React bileşeniyle yaz.
- Tıklanan nesnenin tüm alanlarını sağdaki detay panelinde göster.
- Hover'da nesneyi feature-state ile vurgula; imleci pointer yap.
- Olay dinleyicilerini bileşen kapanınca kaldır.
```

> Tartışma: filtre haritada mı, veritabanında mı yapılmalı? Az veride harita, büyük veride MVT fonksiyonu.

### Adım 2 · Arama ve filtre

```text
Üstteki arama kutusu ada göre, katman panelindeki kutular kategoriye göre filtrelesin.
Filtreyi MapLibre ifadesi olarak kur ve setFilter ile uygula ('match' ve 'in' kullan).
Arama için yazım bitene kadar 300 ms bekle (debounce). Türkçe büyük/küçük harf farkını göz önünde tut.
```

### Adım 3 · Öznitelik tablosu

```text
Haritanın altına açılır kapanır bir öznitelik tablosu ekle. Veriyi Supabase'den sayfalı (50 satır) çek.
Sütun başlığına tıklayınca sıralasın. Haritadaki filtre tabloya da uygulansın.
Seçili nesnenin id'sini tek bir state'te tut: tabloda satıra tıklayınca harita flyTo ile oraya gitsin,
haritada tıklayınca tablodaki satır vurgulansın.
```

### Adım 4 · CSV

```text
Filtrelenmiş tablo verisini CSV olarak indiren bir düğme ekle.
Excel'de Türkçe karakterlerin bozulmaması için dosyanın başına UTF-8 BOM ekle.
```

## 🔍 Kod inceleme listesi

- [ ] Popup içeriği setText ya da React bileşeniyle mi yazılıyor?
- [ ] Olay dinleyicileri temizleniyor mu?
- [ ] Seçim tek bir state'te mi tutuluyor?
- [ ] Arama her tuşta sorgu atıyor mu?

✅ **Kontrol noktası:** Tablodan bir satıra tıklayınca harita o parka uçuyor mu? ✅ / ❌

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| Hover vurgusu çalışmıyor | MVT'de feature id yok | id'yi feature id yap ya da promoteId |
| Popup'ta <b> etiketi görünüyor | setText kullanılıyor (doğru) | Biçim için React bileşeni |
| Filtre sonrası harita boş | İfade sözdizimi hatalı | Konsoldaki hatayı AI'a aynen ver |
| Her tuşta yeni sorgu | Debounce yok | 300 ms debounce |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-3-step-K`; dersin sonu `lesson-3-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Paket 4 videolarını izle**

1. Dashboard ve Turf.js videolarını izle
2. Kendi temanda hangi üç sayının sorunu özetlediğini düşün
3. Bugünkü adımları commit et

_Perşembe 20:30 · Ders 4: Dashboard ve buffer analizi_

---

[← Dersler](README.md) · [Ders 4 →](ders-4.md)
