# 🗓️ Pazar mentör oturumu · sprint demosu ve kabul toplantısı

> Her Pazar 20:30–22:00 · slayt yok, ekranda katılımcıların canlı uygulamaları ve PR'ları var

Her hafta bir sprinttir. Pazar oturumu, gerçek bir CBS projesindeki **sprint demosu ve kabul toplantısının** karşılığıdır: her takım o haftanın kullanıcı hikâyelerini kabul kriterlerine karşı canlı gösterir, mentör hikâyeyi **kabul** eder ya da **revizeye** gönderir. Hafta 5'teki final sunumları programın büyük kabul toplantısıdır.

| Pazar | Sprint | Kabul edilecek teslimat |
|---|---|---|
| Hafta 0 | Sprint 0 | Proje ortamı: hesaplar, erişimler, araçlar (Ders 0) |
| Hafta 1 | Sprint 1 | İskelet ve veri altyapısı (Ders 1–2) |
| Hafta 2 | Sprint 2 | Etkileşim, dashboard ve analiz (Ders 3–4) |
| Hafta 3 | Sprint 3 | Zaman, 3D ve Story Map (Ders 5–6) |
| Hafta 4 | Sprint 4 | Güvenlik ve canlıya geçiş (Ders 7–8) |

## Akış

| Dakika | Blok | Yürüten |
|---|---|---|
| 00–10 | **Mezun vitrini:** önceki atölyeden gerçek bir proje ve "bunu nasıl çözdüm" | Vitrin konuğu |
| 10–55 | **Sprint demoları:** takım başına ~10 dk. Takım hikâyeyi ve kabul kriterlerini okur, her üye 2–3 dk kendi uygulamasında kriterleri tek tek gösterir. Mentör her hikâye için karar verir: kabul / revize | Grup mentörü |
| 55–75 | **Klinik:** tıkanılan konular, revizeye kalan hikâyeler, gerekirse alt odalarda | Mentör yardımcıları |
| 75–90 | **Sprint planlama:** gelecek haftanın hikâyeleri, veri sorumlusu, inceleme eşleşmeleri, sorular | Takımlar + mentör |

## Demo nasıl yapılır?

Demo bir kabul testidir, sunum değil. Takım şu sırayı izler:

1. **Hikâyeyi oku:** *"Bir … olarak … istiyorum, böylece …"*
2. **Kriterleri tek tek göster:** K1, K2, … Her kriter için canlı uygulamada tıkla, filtrele, yakınlaştır. Ekranda olmayan kriter karşılanmamış sayılır.
3. **Veriyi doğrula:** Bildiğimiz bir yer doğru konumda mı, sayılar mantıklı mı, atıf görünüyor mu?
4. **AI neyi değiştirdi?** PR'da kullanılan prompt ve değişen dosyaların kısa özeti.

Bu adımlar [Sonuç denetiminin dört sorusudur](../egitmen/kod-bilmeyen-egitmen.md#kod-okumadan-denetim-dort-soru). Kod okumayı gerektirmez; kod bilmeyen takım üyesi de demoyu yürütebilir, hatta yürütmelidir.

## Kabul kararı

| Karar | Ne zaman | Sonra ne olur? |
|---|---|---|
| ✅ **Kabul** | Bütün kabul kriterleri ekranda karşılanıyor, teknik kontrolde güvenlik sorunu yok | Hikâye "tamamlandı" olarak işaretlenir |
| 🔁 **Revize** | Bir ya da daha fazla kriter karşılanmıyor, ya da teknik kontrolde bir güvenlik sorunu var (ör. gizli anahtar, `SECURITY DEFINER`) | Eksik kriter yazılır, klinikte ya da hafta içinde düzeltilir, bir sonraki Pazar yeniden gösterilir |

> Revize bir başarısızlık değildir; gerçek projelerde de kabul toplantıları çoğunlukla bir revize listesiyle biter. Kararı her zaman **hangi kriterin** eksik olduğuyla birlikte söyle: *"K3 ekranda yok, diğerleri kabul."*

Teknik kontrol (güvenlik, kod kalitesi) mentörlerin PR incelemesinde yapılır, demoda uzatılmaz. Ayrıntı: [Kod inceleme listesi](kod-inceleme.md)

## Haftaya göre sorulacak sorular

Her demoda aşağıdaki sorulardan en az ikisini sor.

| Hafta | Odak | Sorular | Klinikte beklenen konular |
|---|---|---|---|
| 1 | Veri ve katmanlar | Tema veriniz nereden geldi, lisansı ne? MVT fonksiyonunda `SECURITY INVOKER` var mı? MCP'nin önerdiği SQL'de neyi değiştirdiniz? | Koordinat sırası, boş katman (bytea), MCP bağlantısı |
| 2 | Analiz ve dashboard | KPI'lar filtreyle değişiyor mu? Buffer birimi ne? Turf ve PostGIS sonucu aynı mı? | Grafik hataları, birim hataları |
| 3 | Hikâye | Story Map hangi soruyu cevaplıyor? Zaman animasyonu hikâyeye ne katıyor? Hikâye kod değişmeden düzenlenebiliyor mu? | Kamera zıplaması, arazi performansı, kartografi |
| 4 | Güvenlik ve yayın | Arkadaşınız hangi açığı buldu, nasıl kapattınız? Güvenlik uyarı listesi boş mu? Canlı adreste giriş çalışıyor mu? | Deploy kliniği, final provası |

Her hafta sorulabilecek proje yönetimi soruları:

- Promptunuzun hangi satırı hangi kabul kriterine karşılık geliyor?
- AI'ın ilk planında neyi değiştirdiniz, neden?
- Kapsam dışı bir şey eklendi mi? Fark ettiniz mi, geri çevirdiniz mi?

## Mentör değerlendirmesi (Pazar 22:00, 15 dk)

- Hangi takım ya da kişi geride kalıyor? Kim takip edecek? Revizeye kalan hikâyeler kimde?
- Bu hafta en sık çıkan hata neydi? Ana eğitmene ve teknik asistana iletilecek mi?
- Bir sonraki dersin prova notlarında dikkat edilecek bir şey var mı?
- Karışık grupta temel görevde zorlanan ya da ileri görevde sıkılan biri var mı?
