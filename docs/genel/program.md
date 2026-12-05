# 📅 Program

> 4 haftalık hibrit program · canlı oturumlar 20:30–22:00 · toplam 26 saat

---

## Model

Program, video ve canlı dersi birleştiren hibrit bir bootcamp modelini izler:

1. **Önce video:** Konu anlatımı videoda. Katılımcı paketi derse gelmeden izler.
2. **Sonra canlı ders:** Canlı derste konu yeniden anlatılmaz; süre kısa bir özet, birlikte kodlama ve kod incelemesiyle geçer.
3. **Takım ve mentör:** Haftanın ödevi kendi projende yapılır, takım içinde incelenir ve Pazar günü mentöre sunulur.

Her hafta bir **sprinttir**: katılımcılar Kadıköy Kent Platformu'nu geliştiren bir proje ekibidir, Pazar oturumu **sprint demosu ve kabul toplantısıdır**. Ayrıntılar: [Proje modeli](proje-modeli.md)

> **Canlı dersi kim yürütür?** Ana eğitmen, CBS projelerinde deneyimli bir proje yöneticisidir ve kod yazmaz: gereksinimi okur, AI'ın planını onaylar, sonucu denetler. Yanındaki **teknik asistan** terminali ve konsolu izler, kod sorunlarını canlı çözer. Bkz. [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

## Süre dağılımı

| Bileşen | Sıklık | Toplam | Yürüten |
|---|---|---|---|
| Ön izleme videoları | Haftada 2 paket, yaklaşık 45 dk | 6 sa | Ana eğitmen (kayıt) |
| Canlı ders | Salı ve Perşembe 20:30–22:00 | 12 sa | Ana eğitmen + teknik asistan |
| Mentör grup oturumu (sprint demosu ve kabul) | Pazar 20:30–22:00 | 6 sa | Mentör + mentör yardımcıları |
| Kurulum günü | Hafta 0, Pazar 20:30–22:30 | 2 sa | Mentörler |
| **Toplam** | | **26 sa** | |

Haftalık takım çalışması (2–3 saat) ve final akşamları bu toplamın dışındadır.

## Haftalık ritim

| Gün | Saat | Ne olur |
|---|---|---|
| Pazartesi | — | Haftanın 2 video paketi ve ödevi yayınlanır (Hafta 1'in paketleri kayıtla birlikte açılmıştır) |
| Salı | 20:30–22:00 | Canlı ders 1 |
| Perşembe | 20:30–22:00 | Canlı ders 2 |
| Cuma–Cumartesi | Takım belirler | Ödev, Cumartesi 24:00'e kadar PR |
| Pazar | 20:30–22:00 | Mentör oturumu: sprint demosu ve kabul, geri bildirim, klinik |

## Takvim

| Hafta | Sprint | Videolar | Salı | Perşembe | Pazar (demo ve kabul) |
|---|---|---|---|---|---|
| 0 | Sprint 0 · proje ortamı | Paket 0 (Paket 1–2 de kayıtla birlikte açılır) | — | — | [Kurulum günü](../dersler/ders-0-kurulum-gunu.md) |
| 1 | Sprint 1 · iskelet ve veri | Paket 1–2 | [Ders 1](../dersler/ders-1.md) | [Ders 2](../dersler/ders-2.md) | Veri ve katmanlar |
| 2 | Sprint 2 · etkileşim ve analiz | Paket 3–4 | [Ders 3](../dersler/ders-3.md) | [Ders 4](../dersler/ders-4.md) | Analiz ve dashboard |
| 3 | Sprint 3 · zaman ve hikâye | Paket 5–6 | [Ders 5](../dersler/ders-5.md) | [Ders 6](../dersler/ders-6.md) | Hikâye |
| 4 | Sprint 4 · güvenlik ve canlıya geçiş | Paket 7–8 | [Ders 7](../dersler/ders-7.md) | [Ders 8](../dersler/ders-8.md) | Güvenlik ve final provası |
| 5 | Kabul | — | Final 1 | Final 2 | — |

## Kapsam dışı (ileri seviye) { #kapsam-disi-ileri-seviye }

Dört haftanın gerçekçi kalması için şu konular ileri seviye atölyelere bırakılır:

- Büyük ölçekli PostGIS performans optimizasyonu
- GeoServer ve OGC servisleriyle ileri entegrasyon
- Çok kullanıcılı gerçek zamanlı düzenleme
- Gelişmiş 3D bina ve şehir modelleme
- Production düzeyinde CI/CD ve test otomasyonu
- Firebase Auth ile Supabase RLS arasında özel JWT entegrasyonu
