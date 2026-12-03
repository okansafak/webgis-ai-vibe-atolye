# 🔁 Haftalık akış

> Her hafta bir **sprinttir**: planla → üret → denetle → demo ve kabul. Proje yöneticisi ana eğitmen, yazılım ekibi AI, teknik lider teknik asistan; sen proje ekibindesin. Ayrıntı: [Başlarken](baslarken.md#nasil-calisiyoruz)

## Hafta = sprint

| Sprint | Hafta | Teslimat |
|---|---|---|
| 0 | Hafta 0 | Proje ortamı: hesaplar, erişimler, araçlar |
| 1 | Hafta 1 · Ders 1–2 | İskelet ve veri altyapısı |
| 2 | Hafta 2 · Ders 3–4 | Kullanıcı etkileşimi, dashboard ve analiz |
| 3 | Hafta 3 · Ders 5–6 | Zaman ve hikâye: deprem verisi, 3D, Story Map |
| 4 | Hafta 4 · Ders 7–8 | Güvenlik ve canlıya geçiş |
| Kabul | Hafta 5 | [Final sunumu](final-sunumu.md) = kabul toplantısı |

## Bir sprintin günleri

| Gün | Sprint aşaması | Sen ne yaparsın? | Süre |
|---|---|---|---|
| **Pazartesi** | 📋 Planla | Haftanın iki video paketini izle, ödevi oku, kendi teman için **kullanıcı hikâyesini ve kabul kriterlerini** taslak olarak yaz | ~90 dk |
| **Salı 20:30** | 🛠️ Üret | Canlı ders 1: gereksinim → plan → kod → sonuç denetimi, her adımda ✅/❌ yaz | 90 dk |
| **Perşembe 20:30** | 🛠️ Üret | Canlı ders 2 | 90 dk |
| **Cuma–Cumartesi** | 🛠️ Üret + ✅ Denetle | Kullanıcı hikâyesi issue'sunu aç, ödevi kendi deponda kendi tema verinle yap, kriterleri tek tek denetle; Cumartesi 24:00'e kadar PR aç | 2–3 sa |
| **Pazar 18:00'e kadar** | ✅ Denetle | Takım arkadaşının PR'ında kabul kriterlerini onun ekran görüntülerinden ve canlı uygulamasından kontrol et | 20 dk |
| **Pazar 20:30** | 🎬 Demo ve kabul | Mentör oturumu = sprint demosu ve kabul toplantısı: kriter kriter demo, geri bildirim, klinik | 90 dk |

## Canlı derste

- Kameran açık olmak zorunda değil, ama ekranını paylaşmaya hazır ol.
- Her adımın sonunda sohbete **✅** (oldu) ya da **❌** (olmadı) yaz. ❌ yazarsan teknik asistan ya da bir mentör yardımcısı sana yazar; ders devam eder.
- Demo takılırsa eğitmen hazır branch'e geçer. Sen de `git checkout lesson-N-step-K` ile devam edebilirsin.
- AI'ın senin ekranında farklı kod üretmesi normaldir. Hedef aynı sonuca varmak.

## AI ile çalışırken altı alışkanlık

1. **Önce gereksinimi yaz.** Kullanıcı hikâyesi + kabul kriterleri (K1, K2, …). Prompt bunun üzerine kurulur.
2. **Önce plan iste.** "Şimdilik kod yazma, planı açıkla." Planı kriterlerle karşılaştır.
3. **Küçük adımlar.** Her prompt tek ve test edilebilir bir parça üretsin.
4. **Sonucu denetle.** Dört soru: Ne istedik? Ne görüyoruz? Veri doğru mu? AI neyi değiştirdi? Değişen dosyaları AI'a sor ya da VS Code Source Control'den gör.
5. **Hatayı tam ver.** "Çalışmıyor" yerine hata mesajının tamamı, ne yaptığın ve ne beklediğin.
6. **Kriterler karşılanınca commit.** Yeni bir şey denemeden önce de commit.

## Geride kalırsan

- Her dersin tamamlanmış hali `lesson-N-done` branch'indedir.
- Mentör Pazar kliniğinde tıkandığın konuya birlikte bakar.
- Üst üste iki hafta teslim yapamayacaksan mentörüne önceden haber ver.
