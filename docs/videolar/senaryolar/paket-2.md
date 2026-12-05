# 🎬 Paket 2 · PostGIS, Supabase, MVT

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: Program başlangıcından 2 hafta önce · Yayın: Kayıt açılınca
> Canlı ders: [Ders 2](../../dersler/ders-2.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] **Kayıt ortamı:** OBS 1920×1080, 30 fps, MKV kayıt (sonra MP4'e remux), mikrofonda Noise Suppression açık
- [ ] **Ekran:** VS Code yazı boyutu 18–20 pt, tarayıcı yakınlaştırması %125, işletim sistemi ve sohbet bildirimleri kapalı
- [ ] **Depo ve dallar:** starter deposunun yerel kopyası; `lesson-1-done`, `lesson-2-step-2`, `lesson-2-step-3`, `lesson-2-step-4`, `lesson-2-done` dalları indirilmiş ve provada çalıştırılmış
- [ ] **Supabase:** yalnızca atölyenin **geliştirme projesi** (gerçek ya da kişisel veri yok). Project Settings → API ekranı açılmadan önce anahtar alanları OBS'te bulanıklaştırma filtresiyle kapatılmış. Anahtar yanlışlıkla görünürse kurguda bulanıklaştırılır ve anahtar yenilenir
- [ ] **MCP:** Supabase MCP tek projeye kısıtlı (`project_ref` var), otomatik onay kapalı ([MCP güvenliği](../../mcp/guvenlik.md))
- [ ] **`.env`:** yerel `.env` dosyası VS Code'da hiç açılmaz; yalnızca `.gitignore` içindeki satırı gösterilir
- [ ] **Excalidraw şemaları** (yalnızca ad ve içerik; dosyaları şema sorumlusu hazırlar):
    - `docs/assets/semalar/paket-2-tablo-vs-postgis.excalidraw` — solda "enlem, boylam" sütunlu düz tablo, sağda tek `geom` sütunlu PostGIS tablosu; altında "mesafe? kesişim? içinde mi?" soruları ve PostGIS tarafında yeşil tikler
    - `docs/assets/semalar/paket-2-4326-3857.excalidraw` — solda küre üzerinde derece ağı (4326, "saklama"), sağda düz kare Web Mercator haritası (3857, "gösterim"), arada `ST_Transform` oku
    - `docs/assets/semalar/paket-2-supabase-mcp.excalidraw` — AI asistanı → MCP köprüsü → Supabase (PostgreSQL + PostGIS, API, Auth); köprünün üstünde "otomatik onay kapalı", "tek proje", "yalnızca geliştirme" etiketleri; yandan `supabase/migrations` klasörüne giden "iz" oku
    - `docs/assets/semalar/paket-2-anahtarlar.excalidraw` — misafir kartı (anon key → tarayıcı, RLS kapıda bekler) ve ana anahtar (service role key → kilitli kasa; tarayıcı, GitHub, AI sohbeti üzeri çizili)
    - `docs/assets/semalar/paket-2-zxy-piramit.excalidraw` — z=0'da tek kare, z=1'de 4, z=2'de 16 kare; ekran çerçevesi yalnızca birkaç kareyi kapsıyor; z=13'te Kadıköy karesi `13/4756/3071` etiketli
    - `docs/assets/semalar/paket-2-mvt-fonksiyonu.excalidraw` — üç kutu: "1. Karenin sınırı (`ST_TileEnvelope`)" → "2. Geometriyi kareye sığdır (`ST_AsMVTGeom`)" → "3. İkili karoya paketle (`ST_AsMVT`)"; girişte z, x, y tam sayı; çıkışta `bytea`
    - `docs/assets/semalar/paket-2-invoker-definer.excalidraw` — iki kapı: INVOKER "çağıranın kartıyla girer, RLS kontrol eder"; DEFINER "fonksiyon sahibinin anahtarıyla girer, RLS atlanır" (kırmızı bayrak işareti)
- [ ] **Eğitmen–asistan 20 dk ön prova:** her videonun sahne akışı birlikte okunur; asistan demo sahnelerini bir kez sessiz oynatır, eğitmen hangi cümlede ekrana geçileceğini işaretler. Sonradan seslendirme yapılacaksa asistan her demo kaydına 3–4 satırlık "burada ne oluyor" notu ekler

---

## 2.1 Neden mekânsal veritabanı? (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici geometrinin neden ayrı bir veri tipi olduğunu, 4326 ile 3857 farkını ve mesafe sorgularında `geography` kullanımını açıklayabilir. |
| **Neden önemli (proje dili)** | Koordinat sistemi bir gereksinimdir; yanlış SRID, haftalarca süren veri düzeltmesi demektir. |
| **Canlı derste karşılığı** | Ders 2 · Adım 1 ve 2 (tablolar ve veri) · K1, K2, K3 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-2-step-2` (tablolar oluşturulmuş, `data/seed.sql` yüklenmiş)
- [ ] Supabase geliştirme projesinde **SQL Editor** açık; aşağıdaki salt okunur sorgular önceden yazılıp kaydedilmiş (canlı yazılmaz):
    - `select name, category, ST_AsText(geom), ST_SRID(geom) from public.locations limit 5;`
    - iki park arasında `ST_Distance(a.geom, b.geom)` ve `ST_Distance(a.geom::geography, b.geom::geography)` karşılaştırması
- [ ] Database → Indexes ekranında `locations_geom_idx` ve `events_geom_idx` görünür
- [ ] Şemalar: `paket-2-tablo-vs-postgis`, `paket-2-4326-3857`
- [ ] Gösterilecek prompt: Ders 2 · Adım 1 · Tablolar (MCP) — yalnızca `geometry(Point, 4326)` satırı vurgulanır

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış: videonun sonunda ne bileceğiz |
| 2 | 2:00 | Eğitmen | Kamera → kullanıcı hikâyesi slaytı | Gereksinim ve neden: düz tablo neyi cevaplayamaz; sahadan kayan katman |
| 3 | 2:30 | Eğitmen | Şema `paket-2-tablo-vs-postgis` | Kavram: geometri bir veri tipi; PostGIS'in sorduğu sorular |
| 4 | 2:30 | Eğitmen | Şema `paket-2-4326-3857` | Kavram: 4326'da sakla, 3857'de göster |
| 5 | 2:30 | Asistan ekranı | Supabase SQL Editor | Demo: `geometry(Point, 4326)`, `ST_AsText`, `ST_SRID` |
| 6 | 1:30 | Asistan ekranı | SQL Editor → Database → Indexes | Demo: derece mi metre mi (`geography`), GIST indeksi |
| 7 | 0:30 | Eğitmen | Kamera | Kapanış ve kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba. Bu videonun sonunda verimizi neden düz bir tabloda değil de mekânsal bir veritabanında tuttuğumuzu, 4326 ile 3857 arasındaki farkı ve yapay zekânın mesafe sorgularında en sık yaptığı hatayı bileceksiniz. Kod yazmayacağız; ne görmemiz gerektiğini öğreneceğiz."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi slaytı]**
"Sprint 1'in ikinci günündeyiz. Harita iskeleti hazır, ama haritada belediyenin verisi yok. Bu haftanın kullanıcı hikâyesi şu: *Bir belediye çalışanı olarak Kadıköy'deki noktaların veritabanından gelip haritada ayrı bir katman olarak görünmesini istiyorum, böylece veri güncellendiğinde haritayı yeniden yaptırmak zorunda kalmam.*

Peki veriyi bir Excel tablosunda, enlem ve boylam sütunlarıyla tutsak olmaz mı? Görüntülemek için olur. Ama belediyenin asıl soruları başka: 'Bu parka 500 metreden yakın depremler hangileri?', 'Hangi yeşil alanlar şu mahallenin içinde?' Düz bir tablo bu soruları bilmez; iki sayı sütunu onun için sadece iki sayıdır.

Sahadan bir örnek vereyim. Bir ilçe belediyesinin altyapı görüntüleyicisinde veri eski bir yerel projeksiyondaydı, ama dosyadaki tanım eksikti. WGS84 sanılarak yüklendi ve katmanlar altlığa göre 100–200 metre kaymış göründü. İlk fark eden saha ekibi oldu, iki hafta kaybedildi. Bu videonun ana mesajı şu: koordinat sistemi bir ayrıntı değil, bir gereksinimdir."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-2-tablo-vs-postgis`]**
"Solda düz bir tablo görüyorsunuz: ad, kategori, enlem, boylam. Sağda aynı verinin PostGIS'teki hâli: enlem ve boylam yerine tek bir `geom` sütunu var.

PostGIS, PostgreSQL veritabanına eklenen bir eklentidir ve geometriyi gerçek bir veri tipi yapar. Tıpkı tarihin bir veri tipi olması gibi. Tarih sütununa 'iki tarih arasında kaç gün var' diye sorabiliyorsanız, geometri sütununa da 'bu iki nokta arası kaç metre', 'bu nokta bu alanın içinde mi', 'bu iki alan kesişiyor mu' diye sorabilirsiniz. Bu sorular `ST_` ile başlayan fonksiyonlarla sorulur. Adlarını ezberlemenize gerek yok; AI'ın SQL'inde `ST_` gördüğünüzde 'burada mekânsal bir soru soruluyor' demeniz yeterli.

Geometri sütununun tipi iki bilgi taşır: ne tür bir geometri olduğu ve hangi koordinat sisteminde olduğu. Bizim tablomuzda `geometry(Point, 4326)` yazıyor. 'Point' nokta demek; Kadıköy'deki her yeşil alan şimdilik bir noktayla temsil ediliyor. 4326 ise koordinat sisteminin numarası, yani SRID'i. Bu numarayı EPSG kodlarından tanıyorsunuz. Bu satır promptumuzda bilerek açıkça yazılı: AI'a 'koordinat sistemini sen seç' demiyoruz."

**Sahne 4 · [Eğitmen · Ekran: şema `paket-2-4326-3857`]**
"Şimdi iki numarayı yan yana koyalım. 4326, yani WGS84: enlem ve boylam, birimi derece. GPS'in verdiği, açık veri portallarının çoğunun yayımladığı sistem. Soldaki küre gibi düşünün.

3857, yani Web Mercator: dünyayı kare bir kâğıda açan projeksiyon, birimi metre. İnternetteki web haritalarının neredeyse tamamı bunu kullanır; altlık haritamız da öyle.

Kuralımız tek cümle: **4326'da sakla, 3857'de göster.** Veri veritabanında tek bir sistemde, derece olarak durur. Haritaya gönderilirken, arada `ST_Transform` adlı fonksiyonla 3857'ye dönüştürülür. Neden ikisini de saklamıyoruz? Çünkü aynı verinin iki kopyası, er geç birbirini tutmayan iki kopya demektir. Projelerde 'hangi dosya güncel?' tartışmasını hepimiz yaşadık.

Bir uyarı daha: 4326'da sıra **boylam, enlem**'dir. Kadıköy için yaklaşık 29 ve 41. Sırayı ters verirseniz noktalar Kadıköy yerine Suudi Arabistan çölüne düşer. Canlı derste bunu kod okumadan, haritaya bakarak yakalayacaksınız."

**Sahne 5 · [Asistan ekranı: Supabase SQL Editor · Eğitmen anlatır]**
"Şimdi teknik asistanımızın ekranındayız. Bu, atölyenin geliştirme projesi; gerçek bir kurumun verisi yok. Asistan önceden kaydettiği ilk sorguyu çalıştırıyor. Bu sorgu sadece okur, hiçbir şeyi değiştirmez.

**[Asistan ekranı: `select name, category, ST_AsText(geom), ST_SRID(geom) from public.locations limit 5;` sonucu]** İlk beş yeşil alanı görüyoruz. Geometri sütunu normalde okunmaz bir ikili veri olarak saklanır; `ST_AsText` onu okunur hâle getiriyor: 'POINT(29.03 40.98)' gibi. İlk sayı boylam, ikinci sayı enlem. Kadıköy için mantıklı mı? Evet: 29'lu ve 40–41'li değerler.

Son sütun SRID: 4326. Canlı dersteki K3 kriteri tam olarak bu. AI'dan 'SRID'i salt okunur bir sorguyla kontrol et' diye istediğinizde cevapta bu sayıyı arayacaksınız. Başka bir sayı görürseniz, örneğin 3857 ya da hiç sayı yoksa, durun ve asistana sorun.

**[Asistan ekranı: Table Editor'da `locations` tablosu, `geom` sütun tipi]** Tablo tanımında da aynısı yazıyor: `geometry(Point, 4326)`.

Canlı derste bu sorguyu sizin yazmanız gerekmeyecek. AI'a MCP üzerinden 'iki tablodaki kayıt sayısını ve geometri SRID'ini salt okunur bir sorguyla kontrol et' diyeceksiniz; o sorguyu yazacak, çalıştıracak ve sonucu size söyleyecek. Sizin işiniz cevaptaki iki sayıya bakmak. Ama asıl kontrol kod değil, haritadır: Moda'yı, Kadıköy iskelesini, Yoğurtçu Parkı'nı bilirsiniz. Nokta haritada orada mı? CBS deneyiminiz bu soruda en büyük avantajınız."

**Sahne 6 · [Asistan ekranı: SQL Editor, mesafe karşılaştırması · Eğitmen anlatır]**
"Şimdi AI'ın en sık hatasına bakalım. Asistan iki park arasındaki mesafeyi iki yolla hesaplıyor. Birinci satırda sonuç 0,01 gibi küçük bir sayı. Bu derece; anlamsız. İkinci satırda geometriyi `geography` tipine çevirerek hesaplıyoruz ve sonuç metre: birkaç yüz metre. 'Bu parka 500 metreden yakın' gibi bir soru soracaksak `geography` şart. AI'ın mesafe sorgusunda `::geography` görmüyorsanız 'Bu sonuç metre mi, derece mi?' diye sorun.

**[Asistan ekranı: Database → Indexes, `locations_geom_idx` (gist)]** Son olarak indeks. Geometri sütunu olan her tabloya GIST adlı mekânsal bir indeks ekliyoruz. Kitabın arkasındaki dizin gibi düşünün: veritabanı 'Kadıköy'ün şu karesinde ne var?' sorusuna bütün tabloyu taramadan cevap verir. Promptumuzdaki 'GIST indeksi ekle' satırı bunun için."

**Sahne 7 · [Eğitmen]**
"Özetleyelim: geometri bir veri tipidir, koordinat sistemi bir gereksinimdir, metre istiyorsak `geography`. Kontrol sorumuz: **4326 ile 3857 farkı nedir?** Cevabınızı düşünün; canlı derste bunu bildiğiniz bir yerin haritada doğru konumda olup olmadığına bakarak sınayacağız. Sıradaki videoda bu tabloları yapay zekâya nasıl güvenle kurdurduğumuzu göreceğiz."

### ✅ Kontrol sorusu

**4326 ile 3857 farkı nedir?**

**Beklenen cevap:** 4326 (WGS84) enlem-boylam sistemidir, birimi derecedir; veriyi veritabanında bununla saklarız. 3857 (Web Mercator) web haritalarının projeksiyonudur, birimi metredir; veriyi haritaya gönderirken `ST_Transform` ile buna dönüştürürüz. Metre cinsinden mesafe için `geography` tipi kullanılır.

### 📝 Video açıklaması (YouTube)

Geometri neden ayrı bir veri tipidir, 4326 ile 3857 farkı nedir, mesafe sorgularında neden `geography` kullanılır? Kadıköy Kent Platformu'nun yeşil alanlar tablosu üzerinden.
Dal: `lesson-2-step-2` · İlgili prompt: Ders 2 · Adım 1 · Tablolar (MCP)
PostGIS dokümantasyonu: https://postgis.net/documentation/
Supabase PostGIS rehberi: https://supabase.com/docs/guides/database/extensions/postgis

---

## 2.2 Supabase ve MCP ile tablo ve veri (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici AI'ın MCP üzerinden önerdiği SQL'i onaylamadan önce altı soruyla denetleyebilir ve anon key ile service role key farkını bilir. |
| **Neden önemli (proje dili)** | AI veritabanına doğrudan dokunabiliyor; onay anı, projedeki kabul imzasının karşılığıdır. |
| **Canlı derste karşılığı** | Ders 2 · Adım 1 (tablolar) ve Adım 2 (veri) · K1, K2, K3, K7, K8 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-2-step-2` (`supabase/migrations/` içinde tablolar migration'ı var)
- [ ] AI sohbeti: provada Ders 2 · Adım 1 promptu bir kez çalıştırılmış, AI'ın **SQL'i gösterip onay beklediği an** sohbet geçmişinde açık (videoda yeni kod ürettirilmez; yalnızca "Bu SQL'i sade Türkçeyle açıkla" sorusu canlı sorulabilir)
- [ ] Karşılaştırma için `sablonlar/sql/01_tablolar.sql` ikinci sekmede açık
- [ ] Supabase: Table Editor (`locations`, `events`), Project Settings → API (anahtarlar **bulanık**)
- [ ] VS Code: `.gitignore` dosyası (`.env` satırı); `.env` dosyası açılmaz
- [ ] Şemalar: `paket-2-supabase-mcp`, `paket-2-anahtarlar`
- [ ] Gösterilecek promptlar: Ders 2 · Adım 1 · Tablolar (MCP), Adım 2 · Veri (MCP)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Kamera | Neden: Supabase hazır arka uç, MCP AI'ın eli; yetki ve sorumluluk |
| 3 | 2:30 | Eğitmen | Şema `paket-2-supabase-mcp` | Kavram: Supabase parçaları, MCP köprüsü, güvenlik kuralları, migration izi |
| 4 | 3:00 | Asistan ekranı | AI sohbeti → VS Code migrations → Table Editor | Demo: prompt, önerilen SQL, onay soruları sesli, sonuç |
| 5 | 1:30 | Asistan ekranı | Şema `paket-2-anahtarlar` → Project Settings → API (bulanık) → `.gitignore` | Anon key ve service role key |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda yapay zekâya veritabanında tablo kurdurmayı ve, daha önemlisi, onun önerdiği SQL'i onaylamadan önce denetlemeyi öğreneceksiniz. Bir de iki anahtarın farkını: biri misafir kartı, diğeri bütün kapıları açan ana anahtar."

**Sahne 2 · [Eğitmen]**
"Supabase, PostgreSQL veritabanının üstüne hazır bir arka uç kurar: bir yönetim paneli, uygulamanın veriye ulaşacağı hazır bir API ve kullanıcı girişi. Sunucu kurmuyoruz, bakımını yapmıyoruz.

MCP ise yapay zekâya bu veritabanında çalışabileceği araçlar verir. Yani AI artık sadece SQL önermiyor; onayınızla çalıştırabiliyor. Bu büyük bir hız, ama aynı zamanda bir yetki devri. Projede yükleniciye sunucu erişimi verdiğinizde ne yaparsınız? Hangi ortama, hangi yetkiyle girdiğini yazarsınız ve yaptığı her işi kayıt altına alırsınız. Burada da tam olarak bunu yapacağız."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-2-supabase-mcp`]**
"Şemada solda AI asistanı, ortada MCP köprüsü, sağda Supabase var. Köprünün üstündeki etiketler atölyenin değişmez kurallarıdır.

Birincisi: **yalnızca geliştirme projesi.** MCP, içinde gerçek ya da kişisel veri olan bir projeye bağlanmaz. Herkes atölye için ayrı bir geliştirme projesi açtı.

İkincisi: **tek proje.** Bağlantı tek bir projeye kısıtlı; AI başka projelerinizi göremez.

Üçüncüsü: **otomatik onay kapalı.** AI'ın çalıştıracağı her SQL size gösterilir ve siz onaylamadan çalışmaz. Promptlarımızın sonundaki 'UYGULAMADAN ÖNCE SQL'İ BANA GÖSTER' satırı bu yüzden var.

Dördüncüsü, şemanın altındaki ok: **iz bırak.** Her şema değişikliği depodaki `supabase/migrations` klasörüne bir dosya olarak da yazılır. Böylece AI'ın veritabanında yaptığı her şey GitHub'da görünür kalır, tıpkı bir değişiklik defteri gibi. Canlı dersteki K7 kriteri bu.

Bir de şunu bilin: veritabanındaki ya da bir web sayfasındaki metin AI'a talimat gibi görünebilir. Veriden gelen 'şunu yap' cümlesine göre işlem yapılmaz. Buna prompt injection denir; ilerleyen haftalarda tekrar karşımıza çıkacak."

**Sahne 4 · [Asistan ekranı: AI sohbeti, Ders 2 · Adım 1 promptu · Eğitmen anlatır]**
"Şimdi asistanın ekranındayız. Bu sohbet provada çalıştırıldı; AI tabloları kurmak için SQL'i hazırladı ve onay bekliyor. Promptu birlikte okuyalım: PostGIS'i aç, `locations` ve `events` tablolarını oluştur, geometri sütunu `geometry(Point, 4326)`, GIST indeksi ekle, herkese yalnızca okuma izni ver, tek migration olarak hazırla, uygulamadan önce göster. Her satır bir kabul kriterine bağlı.

**[Asistan ekranı: AI'ın önerdiği SQL]** Asıl iş şimdi başlıyor: onaylamadan önce okumak. Kod bilmeniz gerekmiyor; altı soruyu sesli soruyoruz.

Bir: hangi proje, hangi tablo? Geliştirme projesindeyiz; yalnızca `locations` ve `events` oluşturuluyor. İki: silme var mı? `DROP`, `DELETE` ya da 'tabloyu yeniden oluştur' görmüyoruz. Görseydik onaylamazdık. Üç: `SECURITY DEFINER` geçiyor mu? Hayır. Dört: geometri tipi doğru mu? `geometry(Point, 4326)`: tip Point, SRID 4326. Başka bir sayı olsaydı işi orada durdururduk. Beş: kime ne izin veriliyor? `grant select` satırı var: herkes okuyabilir, kimse yazamaz. Bu satır olmasa Supabase'in yeni projelerinde harita boş kalırdı; `insert` ya da `all` görseydik onaylamazdık. Altı: geri alınabilir mi? Migration olarak hazırlanıyor ve commit edeceğiz; evet.

**[Asistan ekranı: sohbete 'Bu SQL'i sade Türkçeyle açıkla' yazılır]** Emin olmadığımız bir satır varsa AI'a açıklatıyoruz. Bu, kodu okumanın meşru bir yolu.

**[Asistan ekranı: VS Code'da `supabase/migrations/` klasörü ve dosya; yanında `sablonlar/sql/01_tablolar.sql`]** Onaydan sonra değişiklik bir migration dosyası olarak depoda. Asistan bunu el kitabındaki referans dosyayla karşılaştırıyor; birebir aynı olmak zorunda değil, AI her seferinde biraz farklı yazar. Önemli olan tip, SRID ve indeks.

**[Asistan ekranı: Adım 2 cevabı ve Table Editor]** Adım 2'de AI `seed.sql` dosyasını çalıştırdı ve salt okunur bir sorguyla kayıtları saydı. Cevapta iki şeye bakıyoruz: sayılar sıfırdan büyük mü, SRID 4326 mı? Table Editor'da da satırları görüyoruz."

**Sahne 5 · [Asistan ekranı: şema `paket-2-anahtarlar`, ardından Project Settings → API (bulanık) · Eğitmen anlatır]**
"Şemada iki anahtar var. **Anon key** misafir kartıdır: tarayıcıya gider, herkes görebilir. Kapıda bekleyen güvenlik görevlisi, yani tablo kuralları, kimin neyi göreceğine karar verir. Bu kurallara Ders 7'de RLS adıyla döneceğiz.

**Service role key** ana anahtardır: bütün kuralları atlar. Frontend'e, GitHub'a ve AI sohbetine asla girmez. **[Asistan ekranı: Project Settings → API, iki anahtar bulanık]** Panelde ikisi alt alta duruyor; videoda ikisi de bulanık. Siz de ekran paylaşırken bu sayfayı açmayın.

AI bir izin hatasıyla karşılaşınca bazen 'service role key kullanalım' der. Bu, kilitli kapıyı ana anahtarla açmaktır; cevabımız her zaman 'hayır'. **[Asistan ekranı: `.gitignore` içinde `.env` satırı]** Anahtarlar `.env` dosyasında durur ve bu satır sayesinde GitHub'a gitmez."

**Sahne 6 · [Eğitmen]**
"Bugün öğrendiğimiz şey aslında bildiğimiz bir şey: yükleniciye yetki verirken sınır çizmek ve teslim edileni imzalamadan önce okumak. Canlı derste AI bazen SQL'i göstermeden uygulamaya kalkabilir; prompttaki satır silinmiş ya da göz ardı edilmiş olabilir. O zaman tek cümle yeter: 'Dur, önce SQL'i göster.' Sonra uygulananı `supabase/migrations` klasöründen birlikte kontrol ederiz. Kontrol sorumuz: **Anon key ile service role key farkı?** Canlı derste K8 kriterini bu soruyla kontrol edeceğiz. Sıradaki videoda bu veriyi haritaya nasıl hızlı taşıyacağımızı konuşacağız: vektör karolar."

### ✅ Kontrol sorusu

**Anon key ile service role key farkı?**

**Beklenen cevap:** Anon key tarayıcıya giden, herkesin görebileceği anahtardır; neye erişileceğine tablo kuralları (RLS) karar verir. Service role key bütün kuralları atlayan tam yetkili anahtardır; frontend'e, GitHub'a ve AI sohbetine asla girmez, AI önerse bile reddedilir.

### 📝 Video açıklaması (YouTube)

Supabase MCP ile tablo ve veri kurmak: AI'ın önerdiği SQL'i onaylamadan önce altı soru, migration izi ve iki anahtarın farkı.
Dal: `lesson-2-step-2` · İlgili promptlar: Ders 2 · Adım 1 · Tablolar (MCP), Adım 2 · Veri (MCP)
Supabase dokümantasyonu: https://supabase.com/docs
Supabase MCP: https://supabase.com/docs/guides/getting-started/mcp
Supabase API anahtarları: https://supabase.com/docs/guides/api/api-keys

---

## 2.3 Vektör tile (MVT) mantığı (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici haritanın veriyi z/x/y karoları hâlinde, yalnızca ekranda görünen kadarını istediğini açıklayabilir. |
| **Neden önemli (proje dili)** | Veri büyüdükçe yavaşlamayan bir harita, kullanıcı kabulünün ön koşuludur. |
| **Canlı derste karşılığı** | Ders 2 · Adım 3 ve 4'ün altyapısı · K4, K5 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: önce `lesson-1-done` (yalnızca altlık), sonra `lesson-2-done` (Supabase katmanı)
- [ ] Tarayıcı: uygulama açık, F12 → Network sekmesi, filtre kutusunda önce `pbf`, sonra `locations_mvt`; "Disable cache" işaretli
- [ ] Şema: `paket-2-zxy-piramit`
- [ ] Network'te istek başlıkları açılırken `apikey` değeri görünmemeli; görünecekse o alan bulanıklaştırılır

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 2:00 | Eğitmen | Kamera | Neden: tek GeoJSON'un sınırı; sahadan "bütün katmanı bir kerede yükleyen" görüntüleyici |
| 3 | 2:30 | Eğitmen | Şema `paket-2-zxy-piramit` | Kavram: z/x/y piramidi, ekran yalnızca birkaç kare ister |
| 4 | 2:00 | Eğitmen | Şema (aynı, Kadıköy karesine yakın) | Kavram: karonun içinde ne var; sadeleştirme, ikili format, stil tarayıcıda |
| 5 | 2:30 | Asistan ekranı | Tarayıcı + Network | Demo: altlığın `.pbf` istekleri, yakınlaştırınca yeni kareler; `locations_mvt` istekleri |
| 6 | 0:30 | Eğitmen | Kamera | Kapanış, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda haritanın veriyi nasıl istediğini anlayacaksınız: bütün veriyi bir kerede değil, ekranda gördüğü kadarını, karelere bölünmüş hâlde. Bu kareye vektör karo, kısaca MVT diyoruz."

**Sahne 2 · [Eğitmen]**
"En basit yol şu: veritabanındaki bütün kayıtları tek bir GeoJSON dosyası olarak tarayıcıya göndermek. Yüz nokta için bu gerçekten sorun değil. Ama aynı yöntemle on bin bina poligonu ya da beş yıllık deprem kataloğu gönderdiğinizde dosya megabaytlarca büyür. Kullanıcı haritayı açtığında önce bütün dosyanın inmesini bekler; telefonda bekleme daha da uzar. Üstelik Kadıköy'e bakan kullanıcı, İstanbul'un geri kalanının verisini de indirmiş olur.

Sahadan tanıdık bir tablo: pilot aşamada birkaç yüz kayıtla çok hızlı çalışan bir görüntüleyici, kurumun gerçek envanteri yüklenince açılmaz hâle gelir. Kabul toplantısında 'demoda hızlıydı' cümlesi kimseyi kurtarmaz. Bu yüzden ölçeği baştan düşünüyoruz.

Bu sorun CBS dünyası için yeni değil. Yıllardır kullandığımız WMS servislerini düşünün: sunucu, ekranın o anki görüntüsünü bir resim olarak üretip gönderir. Bütün veriyi göndermez. Raster karolar da aynı fikri karelere böler. Vektör karolar bir adım daha atar: resim yerine, o karedeki geometrilerin kendisini, hafif ve sıkıştırılmış biçimde gönderir. Böylece hem hız hem de tarayıcıda serbestçe biçimlendirilebilen, tıklanabilen veri elde ederiz. Gelecek hafta noktalara tıklayıp bilgilerini göstereceğiz; bunu resim karolarla yapamazdık."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-2-zxy-piramit`]**
"Şemaya bakalım. En üstte, zoom 0'da, bütün dünya tek bir kare. Zoom 1'de bu kare dörde bölünüyor, zoom 2'de on altıya. Her zoom seviyesinde her kare tekrar dörde bölünür. Her kareyi üç sayıyla adlandırırız: z yakınlaştırma seviyesi, x soldan kaçıncı sütun, y yukarıdan kaçıncı satır. Pafta numarası gibi düşünün; harita için bir pafta indeksi.

Şimdi ekran çerçevesine bakın. Harita bütün piramidi istemez; yalnızca şu an ekranı kaplayan birkaç kareyi ister. Kaydırdığınızda yeni kenardaki kareleri, yakınlaştırdığınızda bir alt seviyenin karelerini ister. Zoom 13'te Kadıköy'ün bir karesinin adı 13, 4756, 3071. Bu sayıları canlı derste test için kullanacağız; ezberlemenize gerek yok.

Sonuç: veri ne kadar büyürse büyüsün, ekrana sığan kare sayısı aşağı yukarı aynıdır. Harita bu yüzden hızlı kalır."

**Sahne 4 · [Eğitmen · Ekran: şema, Kadıköy karesine yakınlaşmış]**
"Bir karonun içinde ne var? Yalnızca o karenin sınırına düşen geometriler. Ve o zoom'a göre sadeleştirilmiş hâlleri: uzaktan bakarken bir parkın her köşesini çizmeye gerek yok, yakınlaştıkça ayrıntı gelir. Karoda yalnızca ihtiyacımız olan bilgiler bulunur; bizim katmanda kimlik, ad ve kategori.

Karolar metin değil, sıkıştırılmış ikili veridir; uzantıları genelde `.pbf`. Bu yüzden küçüktürler. Bir de önemli fark: vektör karoda renk ve çizgi kalınlığı karonun içinde değildir, tarayıcıda stil olarak uygulanır. Bir kategoriyi yeşilden turuncuya çevirmek için sunucuya yeniden gitmeyiz. Raster karolarda, yani resim karolarda bu mümkün değildir.

Bir de zoom sınırları var. Kaynağı tanımlarken 'bu veri hangi zoom seviyelerinde istenir' diye belirtiriz. Çok uzaktan bakarken Kadıköy'ün tek tek parklarını göstermenin anlamı yoktur; çok yakından bakarken ise harita, en son seviyedeki karoyu büyüterek kullanır ve yeni istek atmaz.

Kendi verimiz için bu karoları kim üretecek? PostGIS. Veritabanına 'bana 13, 4756, 3071 karesini ver' diyen küçük bir fonksiyon yazdıracağız. Bu bir sonraki videonun konusu."

**Sahne 5 · [Asistan ekranı: tarayıcı, Network sekmesi, filtre `pbf` · Eğitmen anlatır]**
"Asistanın ekranında Ders 1'in sonundaki uygulama açık; yalnızca altlık harita var. Network sekmesinde tarayıcının yaptığı istekleri görüyoruz. Filtreye 'pbf' yazdık. Her satır bir karo. Adreslerin sonunda üç sayı var: z, x, y.

**[Asistan ekranı: haritada yakınlaştırma]** Asistan bir kademe yakınlaştırıyor ve listeye yeni satırlar ekleniyor: aynı bölgenin bir alt seviyedeki kareleri. Haritayı kaydırınca yine yalnızca yeni kenardaki kareler geliyor. Altlık haritamız zaten böyle çalışıyor.

**[Asistan ekranı: `lesson-2-done` dalı, filtre `locations_mvt`]** Şimdi dersin sonundaki hâle geçtik. Bu sefer filtreye `locations_mvt` yazıyoruz. Bunlar kendi verimizin karoları; Supabase'deki fonksiyondan geliyor ve adreslerinde yine z, x, y var. Yakınlaştırınca yine yeni istekler geliyor. Canlı derste kuracağımız düzenin sonucu bu: kendi verimizi, altlık haritayla aynı yöntemle sunmak.

**[Asistan ekranı: Network'te Size sütunu]** Bir de boyut sütununa bakın. Karoların çoğu birkaç kilobayt; ekrandaki bütün karoların toplamı bile tek bir büyük GeoJSON dosyasından çok daha küçük. Kendi verimizin karoları ise daha da küçük, çünkü içlerinde yalnızca kimlik, ad ve kategori var.

Bu ekranı neden gösterdik? Çünkü canlı derste 'katman görünmüyor' dediğinizde teknik asistanın ilk bakacağı yer burası olacak. İstek gidiyor mu, cevap başarılı mı, boyutu sıfırdan büyük mü? Kod okumadan sorulabilen üç soru."

**Sahne 6 · [Eğitmen]**
"Özetleyelim: harita bütün veriyi değil, ekranda gördüğü kareleri ister; her kare sadeleştirilmiş, küçük ve ikili bir pakettir; renkleri tarayıcı verir. Kontrol sorumuz: **Neden tek GeoJSON göndermiyoruz?** Cevabınızı bir cümleyle söyleyebiliyorsanız hazırsınız. Sıradaki videoda bu karoları üreten fonksiyonu ve haritaya nasıl bağlandığını göreceğiz."

### ✅ Kontrol sorusu

**Neden tek GeoJSON göndermiyoruz?**

**Beklenen cevap:** Tek GeoJSON veri büyüdükçe megabaytlarca büyür ve kullanıcı bütün dosyanın inmesini bekler. Vektör karolarda harita yalnızca ekranda görünen z/x/y karelerini, o zoom'a göre sadeleştirilmiş olarak ister; veri büyüse de harita hızlı kalır.

### 📝 Video açıklaması (YouTube)

Vektör karo (MVT) mantığı: z/x/y piramidi, harita neden yalnızca ekrandaki kareleri ister, Network sekmesinde karoları görmek.
Dallar: `lesson-1-done`, `lesson-2-done` · İlgili prompt: Ders 2 · Ana prompt · Prompt 2 · MCP (bir sonraki video)
Vector Tile Specification: https://github.com/mapbox/vector-tile-spec
MapLibre GL JS dokümantasyonu: https://maplibre.org/maplibre-gl-js/docs/
OpenFreeMap: https://openfreemap.org

---

## 2.4 MVT fonksiyonu ve MapLibre (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici MVT fonksiyonunun üç adımını ve `SECURITY INVOKER` gereğini açıklayabilir, karonun haritaya nasıl ulaştığını Network sekmesinde izleyebilir. |
| **Neden önemli (proje dili)** | Veritabanı ile harita arasındaki köprü hem hızlı hem güvenli olmalı; yanlış bir ayar bütün erişim kurallarını devre dışı bırakır. |
| **Canlı derste karşılığı** | Ders 2 · Adım 3 (MVT fonksiyonu) ve Adım 4 (haritaya bağla) · K4, K5, K7, K8 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dallar: `lesson-2-step-3` (fonksiyon migration'ı) ve `lesson-2-step-4` (haritaya bağlı)
- [ ] VS Code: `supabase/migrations/` içindeki `locations_mvt` dosyası; karşılaştırma için `sablonlar/sql/02_mvt_fonksiyonlari.sql` ve `sablonlar/frontend/supabaseMvt.ts`
- [ ] Supabase SQL Editor: kayıtlı salt okunur sorgu `select length(public.locations_mvt(13, 4756, 3071));`
- [ ] Tarayıcı: uygulama (`lesson-2-step-4`), Network filtresi `locations_mvt`; istek başlıklarında `apikey` değeri bulanık
- [ ] Şemalar: `paket-2-mvt-fonksiyonu`, `paket-2-invoker-definer`
- [ ] Gösterilecek promptlar: Ders 2 · Ana prompt · Prompt 2 · MCP; Adım 4 · Haritaya bağla

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Prompt 2 slaytı | Gereksinim ve neden: K4–K5; promptun satırları ve kriterleri |
| 3 | 2:30 | Eğitmen | Şema `paket-2-mvt-fonksiyonu` | Kavram: fonksiyonun üç adımı, tam sayı parametreler |
| 4 | 2:00 | Eğitmen | Şema `paket-2-invoker-definer` | Kavram: `SECURITY INVOKER`, `SECURITY DEFINER` kırmızı bayrağı |
| 5 | 2:00 | Asistan ekranı | VS Code migration → SQL Editor | Demo: fonksiyonu okumak, uzunluk testi |
| 6 | 2:30 | Asistan ekranı | VS Code `supabaseMvt.ts` → tarayıcı + Network | Demo: özel protokol, `Accept` başlığı, `source-layer`; Kadıköy'de renkli noktalar |
| 7 | 1:00 | Eğitmen | Kamera | Kapanış, kontrol sorusu, canlı ders habercisi |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda veritabanının vektör karoyu nasıl ürettiğini, haritanın bu karoyu nasıl istediğini ve bu köprüde neden tek bir kelimenin, `SECURITY INVOKER`'ın, bu kadar önemli olduğunu bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: Prompt 2 slaytı]**
"Kullanıcı hikâyemizi hatırlayalım: noktalar veritabanından gelsin, haritada ayrı bir katman olarak görünsün. Bunun için iki kabul kriterimiz var. K4: MVT fonksiyonu çalışıyor, test karesi için sıfırdan büyük bir uzunluk dönüyor. K5: Kadıköy'de kategoriye göre renklendirilmiş noktalar görünüyor.

Prompt 2'ye bakın. 'z, x, y integer, dönüş tipi bytea' satırı fonksiyonun girişini ve çıkışını tarif ediyor. 'SECURITY INVOKER ve STABLE' satırı güvenlik kriterine bağlı. 'EXECUTE izni ver' satırı olmazsa harita fonksiyonu çağıramaz. 'Migration olarak hazırla, uygulamadan önce göster' satırı iz bırakma kuralımız. En sonda da test: 13, 4756, 3071. Her satırın bir gerekçesi var; bu bir şartname."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-2-mvt-fonksiyonu`]**
"Fonksiyon üç adımda çalışır. Girişte üç tam sayı alır: z, x ve y.

Birinci adım: karenin sınırını bul. `ST_TileEnvelope` bu üç sayıdan karenin harita üzerindeki dikdörtgenini çıkarır.

İkinci adım: bu dikdörtgene düşen kayıtları seç ve geometrilerini kareye sığdır. Burada iki şey olur. Önce geometri 4326'dan 3857'ye dönüştürülür; ilk videodaki 'sakla ve göster' kuralı. Sonra `ST_AsMVTGeom` geometriyi karonun kendi koordinatlarına yerleştirir. Seçim yapılırken GIST indeksi kullanılır; bütün tablo taranmaz.

Üçüncü adım: paketle. `ST_AsMVT`, sonucu tek bir ikili karo hâline getirir. Bu karonun içindeki katmanın bir adı vardır: 'locations'. Bu ad önemli; harita tarafında da aynı adı kullanacağız.

Parametrelerin tam sayı olmasının bir güvenlik tarafı da var. Fonksiyona yalnızca sayı girebilir; dışarıdan metin olarak SQL sızdırılamaz. Projede formdaki 'adet' alanına harf yazılmasını engellemek gibi."

**Sahne 4 · [Eğitmen · Ekran: şema `paket-2-invoker-definer`]**
"Şimdi iki kapıya bakalım. `SECURITY INVOKER` ile yazılmış bir fonksiyon, onu çağıranın kartıyla içeri girer. Tablo kuralları fonksiyonun içinde de geçerli kalır. Bugün herkes her şeyi görüyor; ama Ders 7'de 'bu kaydı yalnızca sahibi görür' kuralı geldiğinde fonksiyon bu kurala kendiliğinden uyacak.

`SECURITY DEFINER` ise fonksiyonu yazanın anahtarıyla girer ve RLS kurallarını atlar. AI bazen bir izin hatasını çözmek için bunu önerir. Bu, kilitli kapıyı açmak için duvarı yıkmaktır. Bu bir kırmızı bayrak: gerekçesini sorarız. Atölyede bilinçli iki istisna var, ikisi de Ders 7'de: yeni kullanıcı tetikleyicisi ve admin kontrolü. MVT fonksiyonunda asla.

Canlı derste AI'ın SQL'ini onaylamadan önce bu kelimeyi arayacaksınız. Kod bilmeniz gerekmiyor; sadece okuyacaksınız. Onay listemizin geri kalanı da aynı: `DROP` ya da `DELETE` var mı, fonksiyon yalnızca `locations` tablosunu mu okuyor, migration olarak mı hazırlanmış? Bir soruya net cevap yoksa onaylamıyoruz ve AI'a 'Bu SQL'i sade Türkçeyle açıkla' diyoruz."

**Sahne 5 · [Asistan ekranı: VS Code, `supabase/migrations/` içindeki `locations_mvt` dosyası · Eğitmen anlatır]**
"Asistanın ekranında AI'ın hazırladığı ve onayladığımız migration dosyası açık. Satır satır okumuyoruz; kontrol listesindeki dört şeyi arıyoruz. Bir: `z integer, x integer, y integer`. Var. İki: `security invoker`. Var. Üç: `stable`, yani fonksiyon veriyi değiştirmiyor, sadece okuyor. Var. Dört: katman adı 'locations'. Var. Asistan bir de `&&` işaretli satırı gösteriyor: GIST indeksinin kullanıldığı seçim bu.

Bir ayrıntı: promptta 'feature id parametresini kullanma' yazıyor. Bizim kimliklerimiz uzun bir metin, yani uuid; karonun feature id alanı ise yalnızca tam sayı kabul eder. Çözümü harita tarafında, `promoteId` ile yapıyoruz. Etkileşim haftasında bunun önemini göreceğiz.

**[Asistan ekranı: SQL Editor, `select length(public.locations_mvt(13, 4756, 3071));`]** Haritaya bağlamadan önce SQL'de test ediyoruz. Sonuç yaklaşık 1 KB; sıfırdan büyük. K4 tamam. Sıfır gelseydi ya o karede veri yok demektir ya da koordinatlar ters girilmiştir."

**Sahne 6 · [Asistan ekranı: VS Code, `supabaseMvt.ts` → tarayıcı · Eğitmen anlatır]**
"Şimdi harita tarafı. MapLibre'ye karoları nereden alacağını özel bir protokolle söylüyoruz: `supabase-mvt`. Harita bir kare istediğinde bu küçük kod parçası devreye giriyor ve Supabase'deki fonksiyonu z, x, y ile çağırıyor.

**[Asistan ekranı: `apikey` ve `Accept: application/json` satırları]** İki satıra dikkat. Birincisi `apikey`: anon key, yani misafir kartı. Değeri koda yazılmamış, ortam değişkeninden okunuyor; service role key hiçbir yerde yok. İkincisi `Accept: application/json`: PostgREST, `bytea` sonucu JSON'da `\x1a2b...` gibi bir hex metni olarak döndürür; koddaki `hexToArrayBuffer` bunu ikili karoya çevirir. `application/octet-stream` istemek 406 (PGRST107) hatası verir; istek başarısız olur ve katman boş kalır. Canlı derste en sık göreceğimiz hata bu.

**[Asistan ekranı: `'source-layer': 'locations'` satırı]** Burada da fonksiyondaki katman adı tekrar ediyor. İki ad farklıysa harita hata vermez, sadece hiçbir şey çizmez.

**[Asistan ekranı: tarayıcı, Network'te `locations_mvt` istekleri 200, haritada renkli noktalar]** Network'te istekler başarılı, haritada Kadıköy'de kategoriye göre renkli noktalar. Bildiğimiz bir yere bakıyoruz: Moda'daki yeşil alan Moda'da. K5 tamam.

Canlı derste işler her zaman bu kadar düzgün gitmeyebilir. Dört belirtiyi bilin. İstekler 406 dönüyorsa: `Accept` başlığı yanlış. İstekler başarılı ama katman boşsa: büyük ihtimalle katman adı ya da hex çözümü eksik. İstekler 401 ya da 403 dönüyorsa: anahtar başlığı eksik. Noktalar Kadıköy yerine Suudi Arabistan'daysa: boylam ve enlem ters girilmiş. İlk üçünü asistan çözer; sonuncusunu siz, kod okumadan, haritaya bakarak fark edersiniz."

**Sahne 7 · [Eğitmen]**
"Özetle: veritabanı karoyu üretir, harita yalnızca ihtiyacı olanı ister, köprüde tablo kuralları geçerli kalır. Kontrol sorumuz: **Neden `SECURITY INVOKER`?** Perşembe günkü canlı derste bu fonksiyonu kendi projenizde AI'a yazdıracak, SQL'i onaylamadan önce bu soruyu sesli soracak ve noktaları katman panelinden açıp kapatacaksınız."

### ✅ Kontrol sorusu

**Neden `SECURITY INVOKER`?**

**Beklenen cevap:** Fonksiyon onu çağıranın yetkisiyle çalışır, böylece tablo kuralları (RLS) fonksiyonun içinde de geçerli kalır ve kimse fonksiyon üzerinden yetkisi olmayan veriye ulaşamaz. `SECURITY DEFINER` RLS'i atlar; yalnızca Ders 7'deki gerekçeli istisnalarda kullanılır, MVT fonksiyonunda asla.

### 📝 Video açıklaması (YouTube)

PostGIS ile MVT fonksiyonu (`ST_TileEnvelope`, `ST_AsMVTGeom`, `ST_AsMVT`), neden `SECURITY INVOKER`, ve karoların MapLibre'ye özel protokolle bağlanması.
Dallar: `lesson-2-step-3`, `lesson-2-step-4` · İlgili promptlar: Ders 2 · Ana prompt · Prompt 2 · MCP; Adım 4 · Haritaya bağla
ST_AsMVT: https://postgis.net/docs/ST_AsMVT.html
MapLibre GL JS dokümantasyonu: https://maplibre.org/maplibre-gl-js/docs/
Supabase veritabanı fonksiyonları: https://supabase.com/docs/guides/database/functions
