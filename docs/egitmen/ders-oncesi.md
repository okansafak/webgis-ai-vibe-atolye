# 🎤 Eğitmen rehberi: ders öncesi ve ders içi

> Ana eğitmen kod yazmak zorunda değildir. Dersi proje yöneticisi rolündeki eğitmen ile **teknik asistan** birlikte yürütür. Rolleri ve kod okumadan denetimi anlatan rehber: [Kod bilmeyen eğitmen için](kod-bilmeyen-egitmen.md)

## Dersin yapısı

| Biçim | Dakika | Ne gösterilir |
|---|---|---|
| **Slayt** | Açılış (~15–20 dk) ve kapanış (~5–10 dk) | Gündem, sahadan vaka, videoların 4 fikirlik özeti, bugünün çıkışı, ödev ([sunumlar](../sunumlar/index.html)) |
| **Canlı** | Arada 60–70 dk | Kullanıcı hikâyesi → plan → kod → sonuç denetimi; AI asistanı + VS Code + tarayıcı; katılımcılar aynı adımları kendi ekranında yapar |
| **Kontrol noktası** | Her adımın sonu | "Haritayı görenler ✅, göremeyenler ❌ yazsın." |

## Her dersten önce

- [ ] Teknik prova ekibi dersi bir hafta önce adım adım denedi, notları okundu
- [ ] Demo için temiz bir klon ve **ayrı bir Supabase geliştirme projesi** hazır; MCP bu projeye kısıtlı
- [ ] Starter deposunda her adımın hazır hali var: `lesson-N-step-K` ve `lesson-N-done`
- [ ] Ders dosyasındaki promptlar kopyalanmaya hazır, sunum açık
- [ ] Kullanıcı hikâyesi ve kabul kriterleri (K1, K2, …) slaytta ya da ayrı bir sekmede okunmaya hazır
- [ ] Sahadan vaka metni hazır ([şablon](kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu))
- [ ] Ekran: yazı boyutu büyük, bildirimler kapalı, anahtar görünebilecek sekmeler kapalı
- [ ] Mentör yardımcıları sohbette, yardım kanalı açık

## Ders öncesi prova: teknik asistanla 30 dakika

Dersten hemen önce (ör. 20:00–20:30) eğitmen ve teknik asistan aynı çağrıda buluşur.

| Dakika | Ne yapılır |
|---|---|
| 0–15 | Dersin promptları sırayla çalıştırılır; eğitmen yapıştırır ve planı sesli okur, asistan beklenen ekranı doğrular |
| 15–20 | Asistan hata çıkma ihtimali en yüksek adımı söyler; o adımın B planı dalı (`lesson-N-step-K`) birlikte not edilir |
| 20–25 | **Ekran paylaşımı devri** bir kez denenir: eğitmen paylaşımı bırakır, asistan kendi ekranını paylaşır, eğitmen anlatmaya devam eder, sonra geri alır |
| 25–30 | Kim hangi cümleyi söyleyecek, son kez üzerinden geçilir; yardım kanalı ve alt oda bağlantıları kontrol edilir |

- [ ] İki bilgisayarda da depo dersin başlangıç dalında, `npm run dev` çalışıyor
- [ ] Asistanın ekranında da aynı AI asistanı ve Supabase geliştirme projesi açık
- [ ] Ekran paylaşımı devri denendi, ses ve görüntü iki tarafta da düzgün
- [ ] B planı dallarının adları ve hangi adımın sonuna denk geldiği ikisinde de not edilmiş

## B planı kuralı

Canlı demo **3 dakikadan uzun** takılırsa hatayı çözmeye uğraşma: `git checkout lesson-N-step-K` ile hazır adıma geç ve hatayı Pazar kliniğine bırak. Dal geçişini teknik asistan yapar, eğitmen B planını sesli ilan eder. AI her seferinde farklı kod ürettiği için bu durum normaldir; katılımcılara açıkça söyle.

## Canlı kodlamada

**Kim ne yapar?**

| An | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|
| Gereksinim | Kullanıcı hikâyesini ve kabul kriterlerini sesli okur | Promptun teknik kısımlarını gerekirse tamamlar |
| Prompt | Promptu **yapıştırır**, hangi satırın hangi kritere karşılık geldiğini gösterir | Sohbeti ve katılımcıların ✅ / ❌ durumunu izler |
| Plan | AI'ın planını **sesli okur**, kabul kriterleriyle karşılaştırır, onaylar | Planda teknik bir sorun varsa "şunu sor" diye not geçer |
| SQL ve komutlar | Onaylamadan önce durur: *"Bunu birlikte okuyalım"* | SQL'i ve komutu okur, riskli satırı açıklar |
| Hata | Zaman kazandıran cümleyi söyler | **Hatayı okur**, AI'a nasıl verileceğini söyler |
| Adım sonu | Sonuç denetiminin dört sorusunu sorar | Teknik kontrol listesine bakar |
| 3 dakika geçti | B planını ilan eder | Hazır dala geçer, gerekirse ekran paylaşımını devralır |

**İlkeler**

- Promptu **sesli oku**, sonra çalıştır. Önce plan, sonra kod.
- AI'ın önerdiği SQL'i ve planı **onaylamadan önce birlikte oku**. Bu, dersin asıl öğrettiği beceri. Kod okumak gerekmiyorsa bile kırmızı bayraklara bak ([Kod bilmeyen eğitmen için](kod-bilmeyen-egitmen.md) sayfasındaki liste).
- Her adımın sonunda AI'a *"Bu adımda hangi dosyalara dokundun?"* diye sor; teknik asistan diff'e kısa bir bakış atar.
- Bir hata çıktığında hatayı AI'a nasıl verdiğini göster: hata metni + ne yaptın + ne bekliyordun.
- Adım, kabul kriterleri ekranda karşılanınca commit edilir.

## Ders sonrası

- [ ] Kayıt yayınlandı, sohbetteki önemli sorular not edildi
- [ ] ❌ yazanların listesi mentörlere iletildi
- [ ] `lesson-N-done` branch'i dersteki son halle uyumlu (teknik asistan kontrol eder)
- [ ] Eğitmen ve asistan 5 dk konuştu: hangi adım takıldı, prova notlarına ne eklenecek?
