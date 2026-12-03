# 🔍 Kod inceleme listesi

Bu liste hem mentörler hem de takım arkadaşlarının birbirinin PR'ını incelerken kullanması içindir. İnceleme iki katmanlıdır:

| Katman | Kim yapar? | Kod okumak gerekir mi? |
|---|---|---|
| **✅ 1. Sonuç denetimi** | Herkes: takım arkadaşları, mentörler, kod bilmeyen katılımcılar | Hayır, ekran üzerinden |
| **🔍 2. Teknik kontrol** | Mentörler, teknik asistan, deneyimli katılımcılar | Evet |

Her zaman **önce sonuç denetimi** yapılır. Kabul kriterleri ekranda karşılanmıyorsa koda bakmaya gerek yoktur; PR revizeye döner. Yorum yazarken **neden** önemli olduğunu da söyle.

---

## ✅ 1. Sonuç denetimi (ekran üzerinden)

PR açıklamasındaki kullanıcı hikâyesini ve kabul kriterlerini aç, uygulamayı çalıştır ya da önizleme adresine git. [Dört soru](../egitmen/kod-bilmeyen-egitmen.md#kod-okumadan-denetim-dort-soru):

- [ ] **Ne istedik?** PR açıklamasında kullanıcı hikâyesi ve kabul kriterleri (K1, K2, …) yazılı
- [ ] **Ne görüyoruz?** Her kriter tarayıcıda denendi: tıklandı, filtrelendi, yakınlaştırıldı; karşılanmayan kriter not edildi
- [ ] **Veri doğru mu?** Bilinen bir yer doğru konumda, sayılar mantıklı, birimler doğru (metre / km), veri atfı görünüyor
- [ ] **AI neyi değiştirdi?** Değişen dosyaların listesi beklenenle uyumlu; istenmemiş bir özellik ya da sayfa yok
- [ ] Tarayıcı konsolunda (F12) kırmızı hata yok
- [ ] PR açıklamasında kullanılan prompt var, `prompts.md` güncel

Sonuç denetiminde bir kriter karşılanmıyorsa: hangi kriter olduğunu yaz, PR'ı revizeye gönder. Teknik kontrole geçme.

---

## 🔍 2. Teknik kontrol (kod üzerinden)

### 🔐 Güvenlik (her hafta)

- [ ] Kaynak kodda ya da commit geçmişinde gizli anahtar yok
- [ ] `.env` dosyası `.gitignore`'da ve commit edilmemiş
- [ ] Sadece `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` kullanılıyor; service role key hiçbir yerde yok
- [ ] SQL fonksiyonları `SECURITY INVOKER`; `SECURITY DEFINER` varsa gerekçesi yazılmış
- [ ] (Hafta 4) RLS bütün tablolarda açık; rol `profiles` tablosundan okunuyor

### 🗺️ Web GIS

- [ ] Geometri 4326'da saklanıyor, metre cinsinden hesaplarda `geography` ya da Turf `units` kullanılmış
- [ ] Geometri sütunlarında GIST indeksi var
- [ ] MVT katman adı ile MapLibre `source-layer` aynı
- [ ] Haritada temizlik fonksiyonu (`map.remove()`) ve olay dinleyicilerinin kaldırılması var
- [ ] Popup içeriği `setText` ya da React bileşeniyle yazılmış

### 🧱 Kod kalitesi

- [ ] Bileşenler ayrı dosyalarda, tek dosyada yığılma yok
- [ ] Yükleniyor ve hata durumları ele alınmış
- [ ] Gereksiz paket ya da istenmemiş özellik eklenmemiş
- [ ] Commit mesajları ne yapıldığını anlatıyor

### 🤖 AI ile geliştirme

- [ ] Kodun en az bir bölümü elle incelenmiş (ya da AI'a açıklatılmış) ve not düşülmüş
- [ ] Karşılaşılan bir hata ve çözümü yazılmış
- [ ] MCP ile yapılan şema değişiklikleri `supabase/migrations/` klasöründe

---

## Geri bildirim dili

- **Kriterden başla.** *"K2 karşılanmış, K4 ekranda yok"* demek *"kod eksik"* demekten daha işe yarar.
- **Neden önemli olduğunu söyle.** Özellikle güvenlik yorumlarında riski bir cümleyle açıkla.
- **Düzeltmeyi prompt olarak öner.** Kod bilmeyen bir katılımcı için en kullanışlı yorum, AI'a verebileceği bir cümledir.
- **Seviyeye göre yaz.** Temel görevdeki katılımcıya sonuç ve prompt, ileri görevdekine kod satırı ve gerekçe.
- **İyi olanı da yaz.** Her incelemede en az bir ✅ yorum olsun.

## Yorum örnekleri

**Sonuç denetimi**

> ✅ "K1–K3 ekranda karşılanıyor, Moda doğru yerde. Kabul."

> 🔁 "K4: tarayıcıyı daraltınca katman paneli haritanın üstüne biniyor. AI'a şunu verebilirsin: *'Ekran 768 pikselden darken katman paneli haritayı kapatmasın, açılır kapanır olsun. Sadece bu değişikliği yap.'*"

> ⚠️ "Buffer sonucu 500 m için Kadıköy'ün tamamını kapsıyor, birim kilometre olarak alınmış olabilir. Teknik kontrolde bakalım."

**Teknik kontrol**

> ✅ "Buffer'da `units: 'meters'` var, sonuç doğru görünüyor. PostGIS ile karşılaştırdın mı?"

> ⚠️ "`raw_user_meta_data`'dan rol okuyan bir politika var. Kullanıcı bu alanı kendisi değiştirebilir; rolü `profiles` tablosundan okuyalım."

> 💡 "Popup'ta `setHTML` kullanılmış. Açıklama alanına biri `<script>` yazarsa çalışabilir; `setText` ile değiştirelim."
