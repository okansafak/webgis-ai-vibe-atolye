# 📚 Dersler

> Her ders 90 dakikadır: açılış ve kapanışta toplam 20–30 dakika slayt, arada 60–70 dakika canlı gösterim ve birlikte kodlama (dersin dakika dakika akışı ders dosyasındadır). Konu anlatımı videodadır, canlı derste tekrarlanmaz.
> Dersi **ana eğitmen** (proje yöneticisi rolünde) ve **teknik asistan** birlikte yürütür. Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

## Proje hikâyesi: Kadıköy Kent Platformu

Dört hafta boyunca katılımcılar, Kadıköy Belediyesi için halka açık bir kent platformu geliştiren bir proje ekibidir. Her hafta bir sprinttir, Pazar mentör oturumu sprint demosu ve kabul toplantısıdır.

| Sprint | Hafta | Teslimat | Dersler |
|---|---|---|---|
| 0 | Hafta 0 | Proje ortamı: hesaplar, erişimler, araçlar | Ders 0 |
| 1 | Hafta 1 | İskelet ve veri altyapısı | Ders 1–2 |
| 2 | Hafta 2 | Kullanıcı etkileşimi, dashboard ve analiz | Ders 3–4 |
| 3 | Hafta 3 | Zaman ve hikâye: deprem verisi, 3D, Story Map | Ders 5–6 |
| 4 | Hafta 4 | Güvenlik ve canlıya geçiş | Ders 7–8 |
| Kabul | Hafta 5 | Final sunumları | Final |

## Ders listesi

| Ders | Gün | Konu | Video | Sunum |
|---|---|---|---|---|
| 0 | Hafta 0 · Pazar | [Kurulum günü](ders-0-kurulum-gunu.md) | Paket 0 | [Sunum](../sunumlar/ders-0.html) |
| 1 | Hafta 1 · Salı | [Proje iskeleti ve ilk harita](ders-1.md) | Paket 1 | [Sunum](../sunumlar/ders-1.html) |
| 2 | Hafta 1 · Perşembe | [Supabase, MCP ve MVT katmanı](ders-2.md) | Paket 2 | [Sunum](../sunumlar/ders-2.html) |
| 3 | Hafta 2 · Salı | [Etkileşim, filtre ve öznitelik tablosu](ders-3.md) | Paket 3 | [Sunum](../sunumlar/ders-3.html) |
| 4 | Hafta 2 · Perşembe | [Dashboard ve buffer analizi](ders-4.md) | Paket 4 | [Sunum](../sunumlar/ders-4.html) |
| 5 | Hafta 3 · Salı | [Zaman filtresi ve animasyon](ders-5.md) | Paket 5 | [Sunum](../sunumlar/ders-5.html) |
| 6 | Hafta 3 · Perşembe | [3D ve Story Map](ders-6.md) | Paket 6 | [Sunum](../sunumlar/ders-6.html) |
| 7 | Hafta 4 · Salı | [Auth, RLS ve yetkisiz erişim avı](ders-7.md) | Paket 7 | [Sunum](../sunumlar/ders-7.html) |
| 8 | Hafta 4 · Perşembe | [Deploy ve final hazırlığı](ders-8.md) | Paket 8 | [Sunum](../sunumlar/ders-8.html) |
| Final | Hafta 5 · Salı ve Perşembe | [Final sunumları](../katilimci/final-sunumu.md) | — | — |

## Her ders dosyasında

- **Proje bağlamı:** dersin sprintteki yeri
- **Çıkış kriteri:** ders sonunda herkesin ekranında ne olacak
- **Gereksinim:** kullanıcı hikâyesi ve kabul kriterleri (K1, K2, …)
- **Dakika dakika akış:** slayt / canlı, eğitmen ve teknik asistanın görevleriyle
- **Sahadan vaka:** eğitmenin 5 dakikalık proje deneyimi (örnek + şablon)
- Videoların dört fikirlik özeti
- Canlı adımlar ve kopyalanmaya hazır promptlar (her satır bir kabul kriterine bağlı)
- **Sonuç denetimi** (eğitmen ve katılımcılar, kod okumadan) ve **teknik kontrol** (teknik asistan)
- **Görevler:** karışık grup için temel ve ileri seviye
- Sık hatalar (kim çözer?) ve B planı
- Ödev ya da bir sonraki derse hazırlık

## Ders kuralları

1. **✅ / ❌** — Her adımın sonunda sohbete yazılır. ❌ yazanlarla teknik asistan ve mentör yardımcıları ilgilenir, ders devam eder.
2. **3 dakika kuralı** — Canlı demo 3 dakikadan uzun takılırsa hazır branch'e geçilir.
3. **Okumadan onaylama** — AI'ın çalıştıracağı her SQL ve komut onaylanmadan önce okunur.
4. **Farklı kod normaldir** — AI her seferinde farklı kod üretir; hedef aynı sonuca varmaktır.
5. **Önce plan, sonra kod** — Her büyük adımın ilk promptu planı ister; plan kabul kriterleriyle karşılaştırılıp onaylanır.
6. **Kabul kriteri karşılanmadan commit yok** — Adım, sonuç denetimi geçince kaydedilir.
