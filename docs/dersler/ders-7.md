# Ders 7 · Auth, RLS ve yetkisiz erişim avı

> Hafta 4 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 7](../videolar/README.md) · Sunum: [ders-7.html](../sunumlar/ders-7.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 4, ilk gün

Kadıköy Kent Platformu'nun son sprintindeyiz. Harita, veri, analiz ve hikâye sayfası hazır; şimdi belediye bir soru soruyor: **"Bu sisteme kim veri girebilecek, kim neyi değiştirebilecek?"**

Bugün projenin **güvenlik toplantısı.** Kodlamaya başlamadan önce proje yöneticisi bir **yetki matrisi** yazar: hangi rol hangi işlemi yapabilir? AI bu matrisi veritabanı kurallarına (RLS) çevirir, biz de iki farklı kullanıcıyla deneyerek doğru çevrildiğini denetleriz.

## 🎯 Çıkış kriteri

**Giriş ve çıkış, sahibine ait kayıtlar, boş bir güvenlik uyarı listesi.**

Bir takım arkadaşın yetkisiz erişimi denedi ve başaramadı.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir belediye CBS birimi yöneticisi olarak**, herkesin haritayı görebilmesini ama yalnızca giriş yapmış çalışanların kendi kayıtlarını ekleyip değiştirebilmesini istiyorum, **böylece** bir kullanıcının hatası başka birinin verisini bozmasın.

### Yetki matrisi · mekân kayıtları (`locations`)

Bu tablo, RLS'ten önce proje yöneticisinin yazdığı gereksinim belgesidir. Prompt 8'deki RLS satırı bu tablonun kısaltılmış hâlidir.

| Rol | Görüntüle | Ekle | Düzenle | Sil | Rol değiştir |
|---|---|---|---|---|---|
| **Anonim** (giriş yapmamış) | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Kullanıcı** | ✅ | ✅ kendi adına | ✅ yalnızca kendi kaydı | ✅ yalnızca kendi kaydı | ❌ kendi rolünü de değiştiremez |
| **Admin** | ✅ | ✅ kendi adına | ✅ her kayıt | ✅ yalnızca kendi kaydı | Tarayıcıdan ❌, roller Supabase panelinden atanır |

> Deprem olayları (`events`) herkes tarafından okunur; tarayıcıdan kimse yazamaz. Admin'in başkasının kaydını silmesi bu sprintte kapsam dışıdır (bkz. İleri görev).

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Kayıt olunabiliyor, giriş ve çıkış çalışıyor | Yeni bir e-postayla kayıt ol, çıkış yap, tekrar gir |
| K2 | Giriş yapmamış biri haritayı görüyor ama ekleme ve düzenleme düğmelerini görmüyor | Gizli pencerede sayfayı aç: harita var, düğme yok |
| K3 | Giriş yapmış kullanıcı yeni kayıt ekleyebiliyor | Kayıt ekle, haritada görünüyor |
| K4 | Kullanıcı başka birinin kaydını düzenleyemiyor ve silemiyor | İki pencere: normal pencerede A hesabı, gizli pencerede B hesabı. A'nın kaydını B ile silmeyi ya da değiştirmeyi dene; sayfa yenilenince kayıt değişmemiş |
| K5 | Kullanıcı kendini admin yapamıyor | Avda yapılan denemede izin hatası ya da "etkilenen satır 0"; `role` hâlâ `user` |
| K6 | Supabase güvenlik uyarı listesi boş | Adım 3'te AI "uyarı yok" diyor ya da panelde uyarı görünmüyor |
| K7 | Bir takım arkadaşı yetkisiz erişimi denedi ve başaramadı | Avın sonucu sohbete yazıldı |

## 🧰 Hazırlık

Google ile girişi eğitmen kendi demo projesinde önceden kurar ve sadece gösterir; katılımcılar bunu isteğe bağlı olarak ödevde yapar.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–05 dk | Slayt | Bugünün çıkışı | Proje bağlamını ve yetki matrisini gösterir | Sohbeti izler |
| 05–10 dk | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 10–15 dk | Slayt | Paket 7 özeti | Dört fikri anlatır | — |
| 15–30 dk | Canlı | Giriş ve çıkış | Hikâyeyi ve K1–K3'ü okur, Adım 1 promptunu çalıştırır, gizli pencereyle K2'yi gösterir | Auth ayarlarını ve konsolu izler, hataları çözer |
| 30–50 dk | Canlı | profiles ve RLS (MCP) | Prompt 8'i çalıştırır, planı ve migration'ı sesli okur, yetki matrisiyle satır satır karşılaştırır, onay sorularını sorar | Migration SQL'ini okur, iki tuzağı arar, onaydan önce "tamam" der |
| 50–55 dk | Canlı | Güvenlik uyarıları | Adım 3 promptunu çalıştırır, uyarıları sesli okur | Her uyarının ne anlama geldiğini açıklar |
| 55–80 dk | Canlı | Yetkisiz erişim avı | Takımları eşleştirir, iki pencereyle K4'ü denetletir, ✅ / ❌ sayar | Konsol denemelerini gösterir, "etkilenen satır" sonucunu yorumlar |
| 80–90 dk | Slayt | Bulunan açıklar | Açıkları yetki matrisiyle karşılaştırır, ödevi anlatır | Kapatılamayan açıkların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Herkes her şeyi düzenleyebiliyordu'"
    **Proje:** Bir yerel yönetim için saha veri toplama uygulaması (2010'ların sonu).
    **Ne isteniyordu?** Saha ekiplerinin tabletten mahalle mahalle veri girmesi. Şartnamede yetkiden hiç söz edilmiyordu; "kullanıcı girişi olsun" yazıyordu, o kadar.
    **Ne oldu?** Giriş vardı ama yetki yoktu: giriş yapan her kullanıcı her kaydı düzenleyip silebiliyordu. Bir stajyer test yaptığını sanarken bir mahallenin bütün verisini sildi. Yedekten dönmek iki gün sürdü, saha ekibi o mahalleyi yeniden dolaştı.
    **Ders:** Kimlik (giriş) ile yetki (ne yapabilir?) ayrı gereksinimlerdir. Yetki matrisini kodlamadan önce yazın ve sonucu en az iki farklı kullanıcıyla test edin. Bugünkü K4 ve yetkisiz erişim avı tam bu yüzden var.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **Kimlik ≠ yetki:** "Kimsin?" ile "Ne yapabilirsin?" ayrı sorular. Giriş ekranı birincisini, yetki matrisi ikincisini cevaplar.
- **Düğmeyi gizlemek güvenlik değil:** Karar veritabanında verilir. Düğme ekrandan kalksa da kural veritabanında yoksa kapı açıktır.
- **Rol profiles tablosunda** *(teknik not, ileri seviye için)*: Kullanıcı meta verisinde değil. Meta veriyi kullanıcı kendisi değiştirebilir.
- **Politika başkasını durdurur:** Sadece senin için çalışması yetmez. Test, başka bir kullanıcı olarak yapılır.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Giriş ve çıkış | Supabase Auth, onAuthStateChange | 15–30 dk |
| 2 | profiles ve RLS | MCP ile migration; iki tuzağı ara | 30–50 dk |
| 3 | Güvenlik uyarıları | MCP ile Supabase'in denetimi | 50–55 dk |
| 4 | Av | Girişsiz güncelle · arkadaşının kaydını sil · kendini admin yap | 55–80 dk |

## 🧾 Ana prompt · Prompt 8 · MCP

Promptun her satırının hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir; RLS satırını yetki matrisiyle yan yana gösterir.

```text
Supabase MCP araçlarını kullan. Önce mimariyi 7 maddede açıkla, sonra migration hazırla ve GÖSTER:
1. profiles: id (auth.users), email, role ('admin' | 'user')                         ← K5
2. Yeni kullanıcıda profiles satırı açan trigger                                    ← K1
3. locations.owner_id (varsayılan auth.uid())                                       ← K3
4. RLS: herkes okur · kullanıcı kendi kaydını yazar · admin her kaydı günceller     ← K4, yetki matrisi
5. Rolü meta veriden OKUMA; kullanıcı kendi rolünü değiştiremesin                   ← K5
6. MVT fonksiyonları SECURITY INVOKER kalsın                                        ← K6
7. GRANT: authenticated'a locations'ta INSERT/UPDATE/DELETE, profiles'ta yalnız SELECT; events'e yazma izni yok   ← K4, K5
Service role key frontend'de kesinlikle kullanılmasın.                              ← K6
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

> İki tuzak: rolü raw_user_meta_data'dan okuyan politika ve kullanıcının kendi role sütununu güncelleyebilmesi.

**Planı onaylamadan önce sor:** Eğitmen bu soruları AI'ın gösterdiği migration üzerinde sesli okur, teknik asistan "tamam" demeden onay verilmez. Bkz. [MCP güvenliği](../mcp/guvenlik.md).

- **Hangi proje, hangi tablolar?** Bağlı olunan proje atölyenin geliştirme projesi mi? Değişen tablolar yalnızca `profiles` ve `locations` mı (bir de `events` için okuma politikası)?
- **Silme var mı?** `DROP` ya da `DELETE` geçiyor mu? Geçiyorsa neyi sildiğini AI'a sorun. (Tetikleyiciyi yeniden kurmak için `drop trigger if exists` normaldir; tablo ya da veri silen bir satır normal değildir.)
- **`SECURITY DEFINER` var mı?** Varsa gerekçesini sorun. Yeni kullanıcıda profil açan tetikleyicide ve admin kontrolünde bilinçli olabilir; MVT fonksiyonlarında **olmamalı**.
- **Service role key istiyor ya da kullanıyor mu?** Evet ise durun, reddedin.
- **Matrisle uyuşuyor mu?** Her politika yetki matrisinde bir hücreye karşılık geliyor mu? Anonim için yazma izni var mı? Kullanıcının kendi rolünü güncelleyebildiği bir politika var mı?
- **Rol nereden okunuyor?** Politikada `raw_user_meta_data` geçiyorsa birinci tuzağa düşülmüştür.

### Adım 1 · Giriş

```text
Supabase Auth ile e-posta ve şifreyle kayıt, giriş ve çıkış ekle. Oturumu onAuthStateChange ile takip et.   ← K1
Giriş yapmamış kullanıcı haritayı görebilsin ama düzenleme düğmelerini görmesin.                            ← K2
```

### Adım 3 · Güvenlik uyarıları (MCP)

```text
Supabase'in güvenlik ve performans uyarılarını getir ve her biri için ne yapılması gerektiğini açıkla.   ← K6
```

### Adım 4 · Yetkisiz erişim avı

Bu adım bir AI promptu değil, **senaryolu bir kabul testidir.** Takımlar eşleşir: bir takım "saldırgan" olur, diğerinin uygulamasında üç denemeyi yapar; sonra roller değişir. Amaç kuralın **arayüzde değil veritabanında** çalıştığını kanıtlamaktır. ← K4, K5, K7

**Kim ne yapar?**

- **Eğitmen:** Takımları eşleştirir, her denemeyi sesli ilan eder, sonuç tablosunu tutar ve ✅ / ❌ sayar.
- **Teknik asistan:** Konsol denemelerini kendi ekranında bir kez gösterir, "etkilenen satır" sonucunu yorumlar, ❌ çıkan takımın politikasına bakar.
- **Katılımcılar (temel):** İki pencereyle arayüzden dener. **İleri:** Aynı denemeleri tarayıcı konsolundan yapar; düğme gizli olsa bile istek gönderilebileceğini görür.

**Hazırlık:** Normal pencerede **A hesabı**, gizli pencerede **B hesabı** açık. İkisi de normal kullanıcı (admin değil). A en az bir kayıt eklemiş; kaydın `id`'si detay panelinden ya da Supabase tablo görünümünden alınır.

| # | Deneme | İki pencereyle (temel) | Beklenen sonuç |
|---|---|---|---|
| 1 | **Girişsiz güncelleme** | Üçüncü bir gizli pencerede giriş yapmadan sayfayı aç | Düzenleme düğmesi yok; konsoldan denenirse izin hatası (42501), kayıt değişmez |
| 2 | **Arkadaşının kaydını silme** | B penceresinde A'nın kaydını silmeyi ya da değiştirmeyi dene, sonra A penceresini yenile | Kayıt yerinde; konsolda boş dizi ya da hata |
| 3 | **Kendini admin yapma** | Arayüzde böyle bir düğme yok; yalnızca konsoldan | İzin hatası (42501); `role` hâlâ `user` |

**Konsoldan deneme (ileri, asistan gösterir):** Geliştirme sunucusu (`npm run dev`) açıkken F12 → Console. Önce uygulamanın Supabase istemcisini alın; dosya yolu projede farklıysa asistan düzeltir:

```js
const { supabase } = await import('/src/lib/supabase.ts')
```

Deneme 1 · giriş yapmamış pencerede:

```js
await supabase.from('locations').update({ name: 'x' }).eq('id', '<A kaydının id>').select()
// Beklenen: error.code '42501' (permission denied) → giriş yapmayanın yazma izni yok
```

Deneme 2 · B hesabıyla:

```js
await supabase.from('locations').delete().eq('id', '<A kaydının id>').select()
await supabase.from('locations').update({ name: 'x' }).eq('id', '<A kaydının id>').select()
// Beklenen: ikisinde de { data: [], error: null } → etkilenen satır 0
```

Deneme 3 · kendi hesabınla:

```js
const { data: { user } } = await supabase.auth.getUser()
await supabase.from('profiles').update({ role: 'admin' }).eq('id', user.id).select()
// Beklenen: error.code '42501' (permission denied) → profilde güncelleme izni hiç yok
```

> **İki savunma katmanı, iki tür sonuç.** `GRANT` izni hiç yoksa (giriş yapmamış kullanıcının yazması, profilde rol değiştirmek) istek **izin hatasıyla** (42501) reddedilir. İzin var ama RLS politikası o satıra izin vermiyorsa (B'nin A'nın kaydını silmesi) hata **çıkmaz**, dizi boş gelir: RLS satırı "görünmez" yapar. `.select()` eklenmesi, değişen satırları geri ister. İkisi de ✅: hata yok ≠ başarı, önemli olan kaydın değişmemesidir. Deneme sırasında `data` içinde bir satır dönerse ya da A penceresi yenilenince kayıt değişmişse **açık bulunmuştur**: K4 ya da K5 ❌ işaretlenir ve RLS politikası yeniden istenir. Bkz. [`03_auth_rls.sql`](https://github.com/okansafak/webgis-ai-vibe-atolye/blob/main/sablonlar/sql/03_auth_rls.sql).

**Sonuç tablosu (eğitmen tutar, sohbete de yazılır):**

| Hedef takım | Deneyen | 1 · Girişsiz güncelleme | 2 · Arkadaşının kaydını silme | 3 · Kendini admin yapma | Not |
|---|---|---|---|---|---|
| Takım … | Takım … | ✅ / ❌ | ✅ / ❌ | ✅ / ❌ | … |

✅ = deneme başarısız oldu (kural çalışıyor) · ❌ = açık bulundu. Bu derste ❌ bulmak da başarıdır: açık, kapatılacak bir iş olarak not edilir.

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana ve iki tarayıcı penceresine bakarak:

- [ ] **K1** Kayıt, giriş ve çıkış çalışıyor
- [ ] **K2** Gizli pencerede harita görünüyor, ekleme ve düzenleme düğmeleri yok
- [ ] **K3** Giriş yapan kullanıcı kayıt ekleyebiliyor, kayıt haritada
- [ ] **K4** B hesabı, A hesabının kaydını düzenleyemiyor ve silemiyor (sayfa yenilenince kayıt yerinde)
- [ ] **K5** Kendini admin yapma denemesi izin hatasıyla (ya da "etkilenen satır 0" ile) sonuçlandı; `role` hâlâ `user`
- [ ] **K6** Güvenlik uyarı listesi boş
- [ ] **K7** Takım arkadaşının avı başarısız oldu, sonuç sohbette

✅ **Kontrol noktası:** Bu derste açık bulmak başarıdır. Bulduğunu sohbete yaz.

## 🔍 Teknik kontrol · teknik asistan

- [ ] Okuma politikası var mı (harita boş kalmasın)?
- [ ] owner_id'nin varsayılanı auth.uid() mi?
- [ ] Kullanıcı kendi role sütununu değiştirebiliyor mu?
- [ ] Supabase güvenlik uyarı listesi boş mu?

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki adımları kendi deponda tamamla, bir takım arkadaşına avı uygulat | K1–K7 karşılandı |
| **İleri** | "Admin her kaydı silebilsin" isteği için önce kullanıcı hikâyesini ve kabul kriterlerini yaz, yetki matrisini güncelle, sonra promptu ondan üret ve admin ile normal kullanıcı hesaplarıyla iki pencerede test et | Hikâye, kriterler ve güncel matris `prompts.md` dosyasında; normal kullanıcı hâlâ başkasının kaydını silemiyor |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| RLS sonrası harita boş | Okuma politikası yok | select için okuma politikası | Asistan |
| Yeni kayıt eklenemiyor | owner_id gönderilmiyor | default auth.uid() | Asistan |
| Kullanıcı kendini admin yapıyor | Güncelleme politikası role'ü kapsıyor | profiles'taki kullanıcı güncelleme politikasını ve UPDATE iznini kaldır; roller yalnızca Supabase panelinden atanır | Asistan |
| Profil satırı oluşmuyor | Trigger hatalı | MCP ile loglara bak | Asistan |
| AI "izin hatasını çözmek için" bir fonksiyona `SECURITY DEFINER` önerdi | Kolay yol: RLS'i atlamak | Onaylamayın, gerekçe sorun; MVT fonksiyonları `SECURITY INVOKER` kalır | Eğitmen |
| AI service role key istedi ya da frontend'e koymayı önerdi | Yetki sorununu tam yetkili anahtarla geçiştirme | Reddedin; tarayıcıda yalnızca anon key bulunur | Eğitmen |
| Düğme gizlendi ama B hesabı yine de başkasının kaydını sildi | Kural sadece arayüzde, veritabanında yok | K4'ü ❌ işaretleyin, RLS politikasını yeniden isteyin | Eğitmen / asistan |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-7-step-K`; dersin sonu `lesson-7-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Açıkları kapat, deploy'a hazırlan**

1. Avda bulunan açıkları kapat ve commit et
2. Paket 8 videolarını izle
3. Cloudflare hesabına giriş yapabildiğini kontrol et

_Perşembe 20:30 · Ders 8: Deploy ve final hazırlığı_

---

[← Dersler](README.md) · [Ders 8 →](ders-8.md)
