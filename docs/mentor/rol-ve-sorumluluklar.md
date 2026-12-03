# 🧑‍🏫 Mentör rolleri ve sorumluluklar

Mentörler önceki OpenGIS Türkiye atölyelerinin mezunlarıdır. Her 15–20 katılımcılık grubu **1 grup mentörü** ile **2 mentör yardımcısı** yönetir. Grup içinde 3–4 kişilik takımlar vardır.

> Örnek: 40 katılımcı → 2 grup → 2 grup mentörü + 4 yardımcı

> **Ana eğitmen kod yazmayabilir.** Canlı dersleri, 10 yılı aşkın CBS proje deneyimi olan bir proje yöneticisi yürütür: gereksinimi netleştirir, AI'ın planını onaylar, sonucu dört soruyla denetler. Kodun teknik tarafı teknik asistan ve mentörlerdedir. Mentörlerin görevi eğitmenin yerine geçmek değil, bu iş bölümünü tamamlamaktır: eğitmen "ne istedik, ne görüyoruz?" diye sorar, mentör "teknik olarak sağlam mı?" diye bakar. Ayrıntı: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

## Roller

| Rol | Kim uygun? | Kaç kişi | Ne yapar | Haftalık yük |
|---|---|---|---|---|
| **Grup mentörü** | Önceki atölyede Teknik Lider veya Veritabanı & Kod rolünü üstlenmiş, İleri seviye mezunlar | Grup başına 1 | Pazar oturumunu yönetir, ödevleri onaylar, final jürisinde yer alır | 1,5 sa oturum + 1,5 sa inceleme |
| **Mentör yardımcısı** | Web Harita, Kartografik Tasarım, Veri Temizleme gibi rollerdeki Orta seviye mezunlar | Grup başına 2 | Canlı derste sohbetten destek verir, PR'lara ilk yorumu yazar, Pazar kliniğini yürütür | 3 sa canlı + 1,5 sa |
| **Teknik asistan** | Teknik prova ekibinden ya da grup mentörlerinden, canlı derste sakin kalabilen İleri seviye bir mezun | Her canlı derste 1 | Ana eğitmenin yanında canlı derste teknik kısmı yürütür: hataları okur, gerektiğinde ekran paylaşımını devralır, B planı dalına geçer. Ayrıntı: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md) | 1,5 sa canlı + 30 dk prova |
| **Vitrin konuğu** | Projesini tamamlamış herhangi bir mezun | Her Pazar 1 | 10 dakikada gerçek bir proje ve çözdüğü bir sorunu anlatır | Tek seferlik ~2 sa |
| **Teknik prova ekibi** | İleri seviye 2–3 mezun | 2–3 | Her canlı dersi bir hafta önce adım adım dener, starter deposunun branch'lerini test eder | 2 sa |
| **Prompt küratörü** | Dokümantasyon rolündeki bir mezun | 1 | Katılımcı promptlarını toplar, etiketler, [prompt kütüphanesine](../promptlar/README.md) ekler | 1 sa |
| **Nöbetçi destek** | Bütün mentörler, dönüşümlü | Günde 1 | Topluluk kanalındaki soruları 24 saat içinde yanıtlar | Nöbet günü 30 dk |

Bir mezun en fazla iki rol üstlenir.

## Mentörlük ilkeleri

1. **Kodu sen yazma.** Soru sor, ekranı yönlendir, promptu birlikte düzelt.
2. **Önce dinle.** "Ne yapmaya çalışıyordun, ne oldu, ne bekliyordun?"
3. **Önce sonuç, sonra kod.** İncelemeye kullanıcı hikâyesinin kabul kriterleriyle başla (✅ Sonuç denetimi), koda sonra bak (🔍 Teknik kontrol). Bkz. [Kod inceleme listesi](kod-inceleme.md)
4. **Güvenliği atlama.** Service role key, RLS ve `SECURITY INVOKER` her incelemede kontrol edilir.
5. **Takılmayı not et.** Canlı derste 10 dakikayı geçen bir sorun Pazar kliniğine taşınır, ders durmaz.
6. **Karışık grubu gözet.** Kod bilmeyen katılımcıyı temel görevde ve sonuç denetiminde güçlendir; deneyimliyi ileri göreve ve teknik kontrole yönlendir. İkisi de değerli katkıdır.
7. **Aynı grup, aynı mentör.** Katılımcılar 4 hafta boyunca aynı mentörle çalışır.

## Haftalık ritim (mentör)

Her hafta bir sprinttir: Salı ve Perşembe dersleri sprintin iş günleri, Pazar oturumu sprint demosu ve kabul toplantısıdır.

| Gün | Grup mentörü | Mentör yardımcısı | Teknik asistan |
|---|---|---|---|
| Ders günü 20:00 | — | — | Eğitmenle 30 dk prova ([Ders öncesi](../egitmen/ders-oncesi.md)) |
| Salı / Perşembe 20:30 | İsteğe bağlı katılım | Sohbette teknik destek, ❌ yazanları takip et, takılanları not et | Canlı dersin teknik tarafı, B planı |
| Cumartesi gece – Pazar 18:00 | — | PR'lara ilk yorum (önce sonuç denetimi, sonra teknik kontrol); her takımdan en az bir PR | — |
| Pazar 20:30 | Sprint demosunu yönet, hikâyeleri kabul et ya da revizeye gönder | Klinik alt odaları | İsteğe bağlı: klinikte destek |
| Pazar 22:00 | 15 dk mentör değerlendirmesi | 15 dk mentör değerlendirmesi | Sonraki dersin riskli adımlarını not et |
