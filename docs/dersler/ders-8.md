# Ders 8 · Deploy ve final hazırlığı

> Hafta 4 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 8](../videolar/README.md) · Sunum: [ders-8.html](../sunumlar/ders-8.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 4, ikinci gün

Kadıköy Kent Platformu'nun son iş günü. Uygulama bizim bilgisayarımızda çalışıyor, güvenlik kuralları yerinde. Ama belediye için bir uygulama ancak **herkesin açabildiği bir adreste** çalıştığında teslim edilmiş sayılır.

Bugün projenin **canlıya geçiş günü.** Kontrol listesiyle yayına çıkıyoruz, gizli anahtarın sızmadığını doğruluyoruz ve gelecek haftaki finale, yani **kabul toplantısına** hazırlanıyoruz.

## 🎯 Çıkış kriteri

**Canlı adres, otomatik yayın ve 3 dakikalık sunum taslağı.**

GitHub'a her push yayına çıkar, giriş canlıda da çalışır, hatalar MCP ile okunur.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir belediye bilgi işlem sorumlusu olarak**, platformun herkese açık bir adreste çalışmasını ve her güncellemenin kontrollü biçimde yayına çıkmasını istiyorum, **böylece** kabul toplantısında vatandaşın göreceği sistemi gösterebilir ve hiçbir gizli anahtarın sızmadığından emin olabilirim.

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Canlı adres telefonda açılıyor, harita ve veriler görünüyor | Linki telefondan aç: Kadıköy haritası ve katmanlar ekranda |
| K2 | Canlıda kayıt ve giriş çalışıyor, doğrulama bağlantısı localhost'a dönmüyor | Canlı adreste yeni bir e-postayla kayıt ol, doğrulama bağlantısına tıkla: adres çubuğu canlı adresi gösteriyor, giriş yapılmış |
| K3 | Alt sayfa yenilenince hata vermiyor | `/story` sayfasını açıp yenile: 404 yok |
| K4 | GitHub'a her push otomatik yayına çıkıyor | Küçük bir metin değişikliğini push et, birkaç dakika sonra canlı adreste gör |
| K5 | Repoda gizli anahtar ve `.env` yok | GitHub'daki depo sayfasında dosya listesine bak: `.env` yok; AI'ın taraması "gizli anahtar yok" diyor |
| K6 | Canlı uygulama doğru Supabase projesine bağlı | Canlı adresten bir kayıt ekle; Supabase panelinde beklediğin projenin tablosunda görünüyor |
| K7 | 3 dakikalık sunum taslağı hazır | README'de canlı adres ve sunum akışı yazılı |

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–07 dk | Slayt | Deploy kontrol listesi ve Paket 8 özeti | Kontrol listesini ve dört fikri anlatır | Cloudflare giriş sorunlarını alt odaya alır |
| 07–12 dk | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 12–25 dk | Canlı | Build ve kontrol | Hikâyeyi ve kriterleri okur, Prompt 9a'yı çalıştırır, AI'ın taramasını sesli okur | Build hatalarını çözer |
| 25–45 dk | Canlı | İlk deploy | Adım 2'yi çalıştırır, canlı adresi telefondan açtırır (K1) | wrangler giriş ve deploy sorunlarını çözer |
| 45–60 dk | Canlı | Otomatik yayın | Push ile yayını gösterir, K2 ve K4'ü denetletir | VITE_ değişkenlerini ve Supabase yönlendirme ayarını gösterir |
| 60–72 dk | Canlı | MCP ile kontrol | Adım 4 promptunu çalıştırır, logun ne dediğini sorar | Build değişkenini bilerek silip hatayı hazırlar, logu yorumlar |
| 72–85 dk | Canlı | Sunum provası | Bir gönüllüyü kabul toplantısındaymış gibi dinler, süreyi tutar | Canlı adresin açık olduğunu kontrol eder |
| 85–90 dk | Slayt | Final ve kabul toplantısına hazırlık | Final formatını anlatır | Canlı adresi olmayanların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Canlı sistem test veritabanına yazdı'"
    **Proje:** Bir kamu kurumu için başvuru ve harita uygulaması (2020'lerin başı).
    **Ne isteniyordu?** Belirli bir günde canlıya geçiş: vatandaş başvuruları ilk günden gerçek veritabanına kaydedilecekti.
    **Ne oldu?** Test ortamının adresi ve anahtarı uygulamanın içinde unutulmuştu. Canlı sistem ilk gün bütün başvuruları test veritabanına yazdı; aynı test veritabanı gece rutin olarak sıfırlanıyordu. Kayıtların bir kısmı vatandaşlara yeniden girdirildi.
    **Ders:** Canlıya geçiş bir kontrol listesiyle yapılır. Adres ve anahtarlar koda değil ortam değişkenlerine yazılır, gizli anahtar asla repoya girmez ve ilk iş canlıdan bir kayıt girip doğru yere düştüğü kontrol edilir. Bugünkü Prompt 9a ile K5 ve K6 tam bu yüzden var.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **Tarayıcıya giden her şey herkese açıktır:** Anon key sorun değil, gizli anahtar asla. *(Teknik not, ileri seviye için: `VITE_` ile başlayan her değişken tarayıcıya gömülür.)*
- **SPA yönlendirmesi** *(teknik not, ileri seviye için)*: not_found_handling: single-page-application. Alt sayfaların yenilenince açılmasını sağlar.
- **Üç klasik hata:** Boş harita, localhost'a dönen giriş, yenilemede 404. Üçü de K1–K3 ile ekrandan yakalanır.
- **Loglar MCP'den:** Builds, Observability ve Supabase. Hata olduğunda AI'a "logda ne yazıyor?" diye sorulur.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Deploy öncesi kontrol | Prompt 9a: kod değiştirmeden tara | 12–25 dk |
| 2 | İlk deploy | wrangler.jsonc + wrangler deploy | 25–45 dk |
| 3 | Otomatik yayın | GitHub, VITE_ değişkenleri, Supabase yönlendirme | 45–60 dk |
| 4 | MCP ile kontrol | Build durumu ve canlı hatalar | 60–72 dk |
| 5 | Sunum provası | Bir gönüllü, 3 dakika | 72–85 dk |

## 🧾 Ana prompt · Prompt 9a

Promptun her satırının hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir.

```text
React + Vite + Supabase uygulamamı Cloudflare Workers Static Assets ile yayınlayacağım.
KOD DEĞİŞTİRMEDEN önce kontrol listesi çıkar ve depoyu tara:
- Kaynak kodda gizli anahtar var mı? .env .gitignore'da mı?                ← K5
- Sadece VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY mi kullanılıyor?      ← K5, K6
- npm run build hatasız mı?                                                ← K1
- /story gibi alt sayfalar yenilenince çalışacak mı?                       ← K3
SONRA:
wrangler.jsonc: assets.directory './dist', not_found_handling 'single-page-application'   ← K3
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

> Canlı gösterim: build ortam değişkenini bilerek silin ve hatayı Cloudflare Builds MCP ile bulun.

**Planı onaylamadan önce sor:** Eğitmen AI'ın tarama sonucunu ve önerdiği değişiklikleri sesli okur; teknik asistan "tamam" demeden deploy edilmez.

- **Gizli anahtar bulundu mu?** AI kaynak kodda bir anahtar bulduysa deploy durur; önce o anahtar koddan çıkarılır.
- **Service role key geçiyor mu?** Ortam değişkenleri listesinde `SERVICE`, `SECRET` gibi bir ad varsa, özellikle `VITE_` ile başlıyorsa, durun. Tarayıcıda yalnızca anon key bulunur.
- **Hangi proje, hangi hesap?** `VITE_SUPABASE_URL` doğru Supabase projesini mi gösteriyor? Deploy edilen Cloudflare hesabı sizin hesabınız mı?
- **Kapsam dışı değişiklik var mı?** Bu adımda değişebilecek tek dosya `wrangler.jsonc`; starter'da hazır geldiği için çoğu zaman hiçbir dosya değişmez. Başka dosyaya dokunuyorsa nedenini sorun.
- **Silme var mı?** AI bir dosyayı, dalı ya da Cloudflare'deki bir uygulamayı silmeyi öneriyorsa onaylamadan önce nedenini sorun.

### Adım 2 · İlk deploy

```text
Depodaki wrangler.jsonc'yi kontrol et: assets.directory './dist', not_found_handling 'single-page-application'; eksikse ekle.   ← K3
Sonra npm run build ve wrangler deploy ile yayınla.                                                                     ← K1
```

### Adım 3 · Otomatik yayın

```text
GitHub deposunu Cloudflare Workers Builds ile bağlayıp her push'ta otomatik yayın kuracağım.   ← K4
Adım adım hangi ekranda ne yapacağımı listele:
- Build komutu npm run build, deploy komutu npx wrangler deploy (klasör ./dist, wrangler.jsonc'den). ← K1, K3
- Build değişkenleri yalnızca VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY;
  değerleri .env'den değil, Cloudflare build ayarlarından gelsin.                              ← K1, K5, K6
- Supabase Auth → URL Configuration: Site URL canlı adres olsun,
  canlı adres Redirect URLs listesine eklensin; localhost listede kalsın.                       ← K2
- Service role key hiçbir değişkene, dosyaya ya da bu sohbete girmesin.                        ← K5
Şimdilik ayar değiştirme ve KOD YAZMA, önce listeyi göster.
```

**Planı onaylamadan önce sor:** Build değişkenleri listesinde iki `VITE_` değişkeninden başka bir şey var mı? `SERVICE`, `SECRET` geçen bir ad görürseniz durun. `VITE_SUPABASE_URL` canlıda kullanılacak doğru projeyi mi gösteriyor (K6)? `.env` dosyasını commit etmeyi öneriyor mu? (Reddedin.) Kontrol: küçük bir metin değişikliğini push edin, birkaç dakika sonra canlı adreste görün (K4); canlıda yeni bir e-postayla kayıt olun, doğrulama bağlantısı canlı adrese dönsün (K2).

### Adım 4 · MCP ile kontrol

```text
Cloudflare Builds MCP ile son build'in durumunu getir. Başarısızsa logdaki hatayı açıkla.   ← K4
Observability MCP ile canlı Worker'ın son isteklerini ve hatalarını getir.                    ← K1
Supabase MCP ile son 10 dakikadaki hatalı API isteklerini getir.                             ← K2, K6
```

> Uygulama yalnızca statik dosya sunduğu için Observability çoğunlukla boş döner; bu bir hata değildir. Tarayıcıdaki JavaScript hataları Cloudflare'e gitmez, konsolda (F12) görülür.

> Bu adım yalnızca **okuma** adımıdır. AI bu sırada yeniden deploy etmeyi, ayar değiştirmeyi ya da SQL çalıştırmayı önerirse durun ve teknik asistana sorun.

### Adım 5 · Sunum provası

Bu adım bir AI promptu değil, **kabul toplantısı provasıdır.** Bir gönüllü canlı adresinden 3 dakika sunar; eğitmen jüri gibi dinler ve süreyi tutar, teknik asistan canlı adresin açık olduğunu kontrol eder. Katılımcılar README'lerine şu taslağı kopyalayıp doldurur: ← K7

```text
SUNUM TASLAĞI · 3 dakika · Canlı adres: <https://...>
0:00–0:20  Problem: Bu uygulama şu soruyu cevaplıyor: …
0:20–0:40  Hikâyeler: Bir … olarak … istiyorum, böylece …
0:40–1:50  Kabul kriterlerine göre demo (canlı adreste, kriter kriter):
           K1 … → göster → ✅   K2 … → göster → ✅   Karşılanmayan: …
1:50–2:10  Veri ve varsayımlar: kaynak ve lisans, tarih, birim, varsayılan değerler
2:10–2:30  Riskler: bilinen sınırlar, yetkisiz erişim testi
2:30–2:55  AI ile çalışma dersi: en işe yarayan prompt satırı ve
           AI'ın yanlış anladığı bir an, nasıl yakaladım
2:55–3:00  GitHub ve canlı adres
```

**Geri bildirim formu** (dinleyenler sohbete yazar, her soruya bir cümle):

1. Hangi kabul kriterinin karşılandığını canlı adreste **gördün**?
2. Hangi kriter ya da varsayım belirsiz kaldı?
3. Sunucu finalden önce tek bir şeyi değiştirecekse ne olmalı?

> Bu prova, [Final sunumu](../katilimci/final-sunumu.md) şablonuyla aynı süreleri kullanır. Kabul tablosunu sunumdan önce doldurun.

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, telefona ve tarayıcıya bakarak:

- [ ] **K1** Canlı adres telefonda açılıyor, harita ve veriler görünüyor
- [ ] **K2** Canlıda kayıt doğrulama bağlantısı canlı adrese dönüyor, giriş çalışıyor
- [ ] **K3** `/story` sayfası yenilenince 404 yok
- [ ] **K4** Son push birkaç dakika içinde canlıda görünüyor
- [ ] **K5** GitHub'daki dosya listesinde `.env` yok, AI'ın taraması temiz
- [ ] **K6** Canlıdan eklenen kayıt Supabase panelinde doğru projede
- [ ] **K7** README'de canlı adres ve sunum akışı var

✅ **Kontrol noktası:** Canlı adresinde haritanı görenler linki sohbete bıraksın.

## 🔍 Teknik kontrol · teknik asistan

- [ ] Kaynak kodda ve dist/ içinde gizli anahtar yok
- [ ] Cloudflare build ayarlarında iki VITE_ değişkeni var
- [ ] Canlı adres Supabase yönlendirme listesinde
- [ ] /story sayfası yenilenince 404 vermiyor

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki adımları kendi deponda tamamla, canlı adresini sohbete bırak | K1–K7 karşılandı |
| **İleri** | Kendi projen için bir **canlıya geçiş kontrol listesini** kabul kriteri biçiminde ("Kriter · Nasıl kontrol edilir?") README'ye yaz, sonra bir takım arkadaşının canlı adresinde uygula: kabul toplantısı provası | Liste README'de; arkadaşının uygulamasında en az bir ❌ bulundu ya da hepsi ✅ olduğu belgelendi |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| Canlıda harita boş | Build sırasında VITE_ değişkenleri yok | Build ayarlarına ekle, yeniden build | Asistan |
| Doğrulama bağlantısı ya da Google girişi localhost'a dönüyor | Site URL hâlâ localhost, canlı adres yönlendirme listesinde yok | URL Configuration'da Site URL'i canlı adres yap, listeye ekle | Asistan |
| Yenilemede 404 | SPA ayarı eksik | not_found_handling | Asistan |
| wrangler login açılmıyor | Tarayıcı izni ya da kurumsal ağ | API token ile giriş | Asistan / mentör |
| AI service role key'i Cloudflare'e ya da bir `VITE_` değişkenine eklemeyi önerdi | "Canlıda izin hatası" kolay yoldan çözülmeye çalışılıyor | Reddedin; tarayıcıda yalnızca anon key bulunur, yetkiyi RLS verir | Eğitmen |
| AI `.env` dosyasını commit etmeyi ya da `.gitignore`'dan çıkarmayı önerdi | Build değişkenleri yanlış yere konmaya çalışılıyor | Reddedin; değişkenler Cloudflare build ayarlarına girilir | Eğitmen |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-8-step-K`; dersin sonu `lesson-8-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Final · Hafta 5 · Salı ve Perşembe 20:30

**3 dakikada uygulaman**

Final, projenin **kabul toplantısıdır**: jüri, kullanıcı hikâyelerinizin ve kabul kriterlerinizin canlı adreste karşılandığını görmek ister.

| Süre | Bölüm |
|---|---|
| 0:00–0:20 | Problem: tema ve kendi sorun |
| 0:20–0:40 | Kullanıcı hikâyeleri (en önemli 2–3) |
| 0:40–1:50 | Kabul kriterlerine karşı demo, canlı adreste |
| 1:50–2:10 | Veri ve varsayımlar |
| 2:10–2:30 | Riskler ve güvenlik kontrolü |
| 2:30–2:55 | AI ile çalışma dersleri: en iyi prompt, bir hata-çözüm |
| 2:55–3:00 | GitHub ve canlı adres |

Ayrıntı ve kabul tablosu: [Final sunumu](../katilimci/final-sunumu.md)

_README: canlı adres, promptlar, hata-çözüm notu · Jüri: ana eğitmen ve 2 grup mentörü_

---

[← Dersler](README.md)
