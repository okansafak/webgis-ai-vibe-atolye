# 🎤 Eğitmen rehberi: ders öncesi ve ders içi

## Dersin yapısı

| Biçim | Dakika | Ne gösterilir |
|---|---|---|
| **Slayt** | 00–20 ve 80–90 | Gündem, videoların 4 fikirlik özeti, bugünün çıkışı, ödev ([sunumlar](../sunumlar/index.html)) |
| **Canlı** | 20–80 | AI asistanı + VS Code + tarayıcı; katılımcılar aynı adımları kendi ekranında yapar |
| **Kontrol noktası** | Her adımın sonu | "Haritayı görenler ✅, göremeyenler ❌ yazsın." |

## Her dersten önce

- [ ] Teknik prova ekibi dersi bir hafta önce adım adım denedi, notları okundu
- [ ] Demo için temiz bir klon ve **ayrı bir Supabase geliştirme projesi** hazır; MCP bu projeye kısıtlı
- [ ] Starter deposunda her adımın hazır hali var: `lesson-N-step-K` ve `lesson-N-done`
- [ ] Ders dosyasındaki promptlar kopyalanmaya hazır, sunum açık
- [ ] Ekran: yazı boyutu büyük, bildirimler kapalı, anahtar görünebilecek sekmeler kapalı
- [ ] Mentör yardımcıları sohbette, yardım kanalı açık

## B planı kuralı

Canlı demo **3 dakikadan uzun** takılırsa hatayı çözmeye uğraşma: `git checkout lesson-N-step-K` ile hazır adıma geç ve hatayı Pazar kliniğine bırak. AI her seferinde farklı kod ürettiği için bu durum normaldir; katılımcılara açıkça söyle.

## Canlı kodlamada

- Promptu **sesli oku**, sonra çalıştır.
- AI'ın önerdiği SQL'i ve planı **onaylamadan önce birlikte oku**. Bu, dersin asıl öğrettiği beceri.
- Her adımın sonunda diff'e kısa bir bakış at.
- Bir hata çıktığında hatayı AI'a nasıl verdiğini göster: hata metni + ne yaptın + ne bekliyordun.

## Ders sonrası

- [ ] Kayıt yayınlandı, sohbetteki önemli sorular not edildi
- [ ] ❌ yazanların listesi mentörlere iletildi
- [ ] `lesson-N-done` branch'i dersteki son halle uyumlu
