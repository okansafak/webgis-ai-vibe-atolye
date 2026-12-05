# 🎬 Paket 8 · Build ve deploy

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: Hafta 2 sonu · Yayın: Hafta 4 Pazartesi
> Canlı ders: [Ders 8](../../dersler/ders-8.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] Kayıt ortamı: OBS 1920×1080 ve 30 fps, VS Code yazı boyutu 18–20 pt, tarayıcı %125, işletim sistemi ve sohbet bildirimleri kapalı
- [ ] Demo projesi: starter deposunun `lesson-8-step-1` … `lesson-8-step-5` ve `lesson-8-done` dalları teknik asistanın bilgisayarında hazır; `npm run build` bir kez hatasız çalıştırılmış
- [ ] Supabase: yalnızca atölyenin **geliştirme projesi** kullanılır. Panelde Project Settings → API ekranı açılırsa anahtar alanları kayıttan önce gizlenir; görünürse kurguda bulanıklaştırılır ve anahtar yenilenir. Service role key hiçbir sahnede açılmaz
- [ ] Cloudflare: kayda özel bir demo hesabı ya da demo uygulaması (`benim-web-gis`); hesap kimliği ve e-posta ekranda görünmüyor
- [ ] Telefon: canlı adresi açmak için ekranı bilgisayara yansıtılan bir telefon ya da tarayıcının mobil görünümü
- [ ] Excalidraw şemaları (yalnızca ad ve içerik; dosyaları eğitmen ve asistan birlikte çizer):
    - `docs/assets/semalar/paket-8-build-akisi.excalidraw` · `src/` + `.env` → `npm run build` → `dist/`; `VITE_` değişkenlerinin JS dosyasına gömülmesi; "tarayıcıya giden her şey herkese açık" etiketi
    - `docs/assets/semalar/paket-8-deploy-hatti.excalidraw` · GitHub → Cloudflare Workers Builds → Static Assets → canlı adres → telefon; yanında Supabase Auth "Site URL + Redirect URLs" kutusu
    - `docs/assets/semalar/paket-8-log-kaynaklari.excalidraw` · üç log kaynağı (Cloudflare Builds, Cloudflare Observability, Supabase) ve üç klasik hata (boş harita, localhost'a dönen giriş, yenilemede 404) arasındaki oklar
    - `docs/assets/semalar/paket-8-kabul-listesi.excalidraw` · canlıya geçiş kontrol listesi: K1–K7 ve "telefonda, canlı adreste, başka bir kullanıcıyla" notu
- [ ] Eğitmen ve asistan 20 dakikalık ön prova: her videonun demo sahnesi bir kez baştan sona yürütülür, asistan her ekran kaydı için 3–4 satırlık "burada ne oluyor" notunu hazırlar

---

## 8.1 Build ve ortam değişkenleri (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici `npm run build` ile neyin üretildiğini ve hangi ortam değişkeninin tarayıcıya gömülüp herkese açık olduğunu bilir. |
| **Neden önemli (proje dili)** | Canlıya geçişte adresler ve anahtarlar koda değil ortam değişkenlerine yazılır; yanlış anahtar yanlış yere konursa sistem ya çalışmaz ya da güvenliği kaybolur. |
| **Canlı derste karşılığı** | Ders 8 · Adım 1 Deploy öncesi kontrol (Prompt 9a) · K1, K5, K6 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Şema: `paket-8-build-akisi.excalidraw`
- [ ] Dal: `lesson-8-step-1`; VS Code'da `.env.example`, `.gitignore` ve `src/` içinde Supabase istemcisinin oluşturulduğu dosya açık
- [ ] Terminal: `npm run build` çalıştırılmaya hazır; çıktı ekranda okunacak
- [ ] `.env` dosyası **açılmaz**; yalnızca `.env.example` gösterilir (değerler yer tutucu)
- [ ] Gösterilecek prompt: Ders 8 · Prompt 9a (yalnızca tarama kısmı)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:45 | Eğitmen | Kamera | Açılış ve kullanıcı hikâyesi: bilgi işlem sorumlusu "anahtar sızmasın" diyor |
| 2 | 1:15 | Eğitmen | Kamera | Neden: test adresiyle canlıya çıkan sistem (sahadan) |
| 3 | 2:00 | Eğitmen | Şema: build akışı | Build nedir: geliştirme hâli ile teslim paketi (`dist/`) |
| 4 | 2:00 | Eğitmen | Şema: build akışı | Ortam değişkenleri, `VITE_` öneki, anon key ile service role key farkı |
| 5 | 3:30 | Asistan ekranı | VS Code + terminal | `.env.example`, `.gitignore`, `npm run build` çıktısı, Prompt 9a taraması |
| 6 | 0:30 | Eğitmen | Kamera | Kontrol sorusu ve sonraki video |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]** "Merhaba. Paket 8'e, yani projenin son düzlüğüne hoş geldiniz. Bu videonun sonunda uygulamanızın canlıya giden paketini nasıl ürettiğimizi ve hangi bilgilerin bu pakete girdiğini bileceksiniz. Bu haftanın kullanıcı hikâyesi bir bilgi işlem sorumlusundan geliyor: *'Platformun herkese açık bir adreste çalışmasını ve hiçbir gizli anahtarın sızmamasını istiyorum, böylece kabul toplantısında vatandaşın göreceği sistemi gönül rahatlığıyla gösterebilirim.'* Bu cümlenin ikinci yarısı, bugünkü videonun konusu."

**Sahne 2 · [Eğitmen]** "Sahadan bir örnekle başlayayım. Bir kamu kurumunun başvuru uygulamasında canlıya geçiş günü geldi. Herkes hazırdı, sistem açıldı. Ama test ortamının adresi ve anahtarı uygulamanın içinde unutulmuştu. İlk gün gelen bütün başvurular test veritabanına yazıldı ve o veritabanı her gece sıfırlanıyordu. Sonuç: vatandaşlara başvurularını yeniden girdirmek zorunda kaldık. Hatanın kaynağı bir yazılım hatası değildi; bir kontrol listesi eksikti. Adres ve anahtar koda gömülmüştü, kimse 'canlıda hangi veritabanına bağlıyız?' diye bakmamıştı. Bu videoda o kontrol listesinin ilk iki maddesini öğreneceğiz."

**Sahne 3 · [Eğitmen · Ekran: build akışı şeması]** "Şemaya bakalım. Dört haftadır uygulamayı `npm run dev` ile, yani geliştirme hâlinde çalıştırıyoruz. Bu hâl bizim için rahat: bir dosyayı kaydediyoruz, ekran anında değişiyor. Ama bu hâl yalnızca bizim bilgisayarımızda yaşıyor. Vatandaşa teslim edilecek olan başka bir şey: **build**, yani teslim paketi. `npm run build` komutu bütün kaynak dosyaları okur, gereksiz her şeyi atar, kalanları sıkıştırır ve `dist` adında bir klasöre koyar. İçinde bir HTML sayfası, birkaç JavaScript ve CSS dosyası vardır. Canlıya giden şey yalnızca bu klasördür.

Bunu bir harita yayınına benzetebilirsiniz. Çalışma dosyanızda onlarca katman, yardımcı çizgiler, notlar vardır; basıma ya da yayına giden ise son, temizlenmiş paftadır. `dist` klasörü de bizim son paftamız. Bir kural daha: bu klasörü biz elle düzenlemeyiz. Bir şey değişecekse kaynağı değiştirir, yeniden build alırız.

Build'in bir faydası daha var: bir kalite kapısıdır. Geliştirme hâlinde göz yumulan bazı hatalar, örneğin yanlış yazılmış bir dosya adı ya da TypeScript'in yakaladığı bir tür hatası, build sırasında açığa çıkar ve build durur. Bu yüzden canlıya çıkmadan önceki ilk soru her zaman aynıdır: 'Build hatasız mı?' Hata varsa, hatanın tam metni AI'a verilir; ne yaptığımız ve ne beklediğimizle birlikte."

**Sahne 4 · [Eğitmen · Ekran: build akışı şeması, `VITE_` kutusu]** "Şimdi en önemli kısım: ortam değişkenleri. Uygulamamızın Supabase'e bağlanmak için iki bilgiye ihtiyacı var: projenin adresi ve anon key denilen anahtar. Bu iki bilgiyi koda yazmıyoruz; `.env` adlı bir dosyada tutuyoruz. Böylece aynı kod, geliştirme projesine de canlı projeye de bağlanabilir; değişen yalnızca bu dosyadır ve bu dosya asla GitHub'a gitmez.

Şemadaki bu kutuya dikkat edin. Adı `VITE_` ile başlayan her değişken, build sırasında JavaScript dosyasının içine **gömülür.** Yani canlı sitenizi açan herkes, tarayıcının geliştirici araçlarından bu değeri okuyabilir. Bu yüzden `VITE_` gizli demek değildir; tam tersine, herkese açık demektir.

Peki bu bir sorun mu? Anon key için değil. Anon key bir kapı kartı gibidir: binaya girmenizi sağlar ama hangi odaya girebileceğinize kapıdaki kural karar verir. O kuralları geçen hafta RLS ile yazdık. Service role key ise bütün kapıları açan ana anahtardır; RLS'i tamamen atlar. Bu anahtar tarayıcıya, `VITE_` ile başlayan bir değişkene, GitHub'a ya da AI sohbetine **asla** girmez. AI 'izin hatasını çözmek için service role key ekleyelim' derse bu bir kırmızı bayraktır; reddedersiniz."

**Sahne 5 · [Asistan ekranı: VS Code'da `.env.example`]** "Asistanımızın ekranına geçiyoruz. Burada `.env.example` dosyası var. İçinde gerçek değer yok, yalnızca yer tutucular: proje adresi ve anon key. En üstteki uyarıyı okuyalım: service role key buraya ve hiçbir `VITE_` değişkenine yazılmaz.

**[Asistan ekranı: `.gitignore`]** Şimdi `.gitignore` dosyası. `.env` burada listeleniyor; yani Git bu dosyayı hiç görmüyor, GitHub'a da gitmiyor.

**[Asistan ekranı: terminalde `npm run build` çıktısı]** Asistan build komutunu çalıştırıyor. Çıktıda üretilen dosyaları ve boyutlarını görüyoruz; hata yok. Bu, Prompt 9a'daki 'build hatasız mı?' sorusunun cevabı ve K1'in ön koşulu.

**[Asistan ekranı: AI asistanında Prompt 9a'nın tarama kısmı ve AI'ın cevabı]** Son olarak, Ders 8'de kullanacağımız Prompt 9a'nın ilk yarısını çalıştırdık. Dikkat edin, prompt 'KOD DEĞİŞTİRMEDEN tara' diyor. AI kaynak kodda gizli anahtar olup olmadığını, `.env`'in `.gitignore`'da olup olmadığını ve yalnızca iki `VITE_` değişkeninin kullanıldığını raporluyor. Biz bu raporu bir proje yöneticisi gibi okuyoruz: listede `SERVICE` ya da `SECRET` geçen bir ad var mı? Yok. Adres doğru projeyi mi gösteriyor? Asistan teyit ediyor. Kodu okumadık; teslim edilen raporu kabul kriterleriyle karşılaştırdık.

**[Asistan ekranı: GitHub'daki depo sayfası, dosya listesi]** Bir kontrol daha, bu kez GitHub'da. Deponun dosya listesinde `.env.example` var, `.env` yok. Bu, K5'in ekrandan yapılan kontrolü. Eğer bir gün `.env` dosyasının yanlışlıkla GitHub'a gittiğini görürseniz, dosyayı silmek yetmez: geçmişte kalmıştır. O anahtar Supabase panelinden yenilenir ve teknik asistana haber verilir."

**Sahne 6 · [Eğitmen]** "Özetleyelim: build teslim paketidir, `VITE_` ile başlayan her şey herkese açıktır, güvenliği anahtar değil RLS sağlar. Kontrol sorumuz: `VITE_` neden gizli değildir? Bir sonraki videoda bu paketi Cloudflare'e yükleyip canlı bir adrese kavuşturacağız."

### ✅ Kontrol sorusu

`VITE_` neden gizli değildir?

**Beklenen cevap:** `VITE_` ile başlayan değişkenler build sırasında JavaScript dosyasına gömülür ve tarayıcıya giden her şeyi herkes okuyabilir. Bu yüzden burada yalnızca Supabase adresi ve anon key bulunur; erişimi RLS korur, service role key asla bu değişkenlere girmez.

### 📝 Video açıklaması (YouTube)

Build (`npm run build`) ne üretir, ortam değişkenleri nerede durur ve `VITE_` ile başlayan değişkenler neden herkese açıktır?
Dal: `lesson-8-step-1` · Prompt: Ders 8 · Prompt 9a (Deploy öncesi kontrol)
Vite ortam değişkenleri: https://vite.dev/guide/env-and-mode
Supabase API anahtarları: https://supabase.com/docs/guides/api/api-keys
Canlı ders: Ders 8 · Deploy ve final hazırlığı

---

## 8.2 Cloudflare'e deploy (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici `dist/` klasörünün Cloudflare Workers Static Assets ile nasıl canlı adrese çıktığını, SPA yönlendirmesini ve GitHub'a her push'ta otomatik yayını açıklayabilir. |
| **Neden önemli (proje dili)** | Belediye için uygulama ancak herkesin açabildiği bir adreste çalıştığında ve her güncelleme kontrollü yayına çıktığında teslim edilmiş sayılır. |
| **Canlı derste karşılığı** | Ders 8 · Adım 2 İlk deploy ve Adım 3 Otomatik yayın · K1, K2, K3, K4 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Şema: `paket-8-deploy-hatti.excalidraw`
- [ ] Dal: `lesson-8-step-2`, ardından `lesson-8-step-3` (ikisi de Ders 7 sonuyla aynı; `wrangler.jsonc` starter'da baştan beri var)
- [ ] VS Code'da `wrangler.jsonc` açık ([şablon](https://github.com/okansafak/webgis-ai-vibe-atolye/blob/main/sablonlar/proje/wrangler.jsonc))
- [ ] Demo Cloudflare uygulaması daha önce bir kez deploy edilmiş; kayıtta yeniden deploy çıktısı gösterilecek
- [ ] Cloudflare panelinde uygulamanın build ayarları sayfası (değişken **değerleri** gizli); Supabase panelinde Authentication → URL Configuration sayfası
- [ ] Telefon ya da mobil görünüm: canlı adres ve `/story` sayfası
- [ ] Gösterilecek promptlar: Ders 8 · Adım 2 ve Adım 3

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:45 | Eğitmen | Kamera | Açılış: "teslim edildi" ne demek? |
| 2 | 1:30 | Eğitmen | Kamera | Neden: herkesin açabildiği adres, kontrollü güncelleme (sahadan) |
| 3 | 4:00 | Eğitmen | Şema: deploy hattı | Static Assets, `wrangler.jsonc`, SPA yönlendirmesi, otomatik yayın |
| 4 | 3:30 | Asistan ekranı | VS Code + terminal + telefon | `wrangler.jsonc`, deploy çıktısı, telefonda K1, `/story` yenileme K3 |
| 5 | 1:45 | Asistan ekranı | Cloudflare + Supabase panelleri | Build değişkenleri, Site URL ve Redirect URLs, push → yayın K4 |
| 6 | 0:30 | Eğitmen | Kamera | Kontrol sorusu ve sonraki video |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]** "Merhaba. Bu videonun sonunda uygulamanızın canlı bir adrese nasıl çıktığını ve bundan sonra her güncellemenin kendiliğinden nasıl yayına gittiğini anlatabileceksiniz. Projelerde sık duyduğumuz bir cümle vardır: 'Bizde çalışıyor.' Kabul toplantısında bu cümlenin hiçbir değeri yoktur. Teslim, müşterinin kendi telefonundan, kendi bağlantısıyla açtığı adreste olur."

**Sahne 2 · [Eğitmen]** "Bir kent rehberi projesinde, kabul toplantısına yüklenicinin dizüstü bilgisayarıyla girdiğimizi hatırlıyorum. Demo kusursuzdu. Ertesi gün belediyedeki ilk kullanıcı adresi açtığında sayfa boş geldi. Çünkü sunucuya yüklenen paket, demodaki paket değildi; bir kişi elle kopyalamış, bir dosyayı unutmuştu. O günden sonra kendime iki kural koydum: Kabul, canlı adreste yapılır. Yayına çıkış elle kopyalamayla değil, tekrar edilebilir bir süreçle yapılır. Bugün ikisini de kuruyoruz."

**Sahne 3 · [Eğitmen · Ekran: deploy hattı şeması]** "Şemayı soldan sağa okuyalım. Bir önceki videoda `dist` klasörünü, yani teslim paketimizi ürettik. Bu klasördeki dosyalar statik dosyalardır: sunucuda hesaplanmazlar, olduğu gibi gönderilirler. Verimiz zaten Supabase'de; haritanın altlığı OpenFreeMap'ten geliyor. Bu yüzden bizim yayınlamamız gereken tek şey bu klasör. Cloudflare Workers Static Assets tam olarak bunu yapar: klasörü alır ve dünyanın her yerinden hızlı açılan bir adreste sunar.

Cloudflare'e ne yapacağını `wrangler.jsonc` adlı küçük bir ayar dosyasıyla söylüyoruz. İçinde üç önemli bilgi var: uygulamanın adı, yayınlanacak klasör, yani `./dist`, ve bir satır daha: `not_found_handling: single-page-application`. Bu son satırı biraz açalım, çünkü üç klasik hatadan biri tam burada yaşanır.

Bizim uygulamamız tek sayfalık bir uygulama. `/story` adresini açtığınızda sunucuda `story` diye bir dosya yoktur; ana sayfa yüklenir ve hangi sayfanın çizileceğine tarayıcıdaki React karar verir. Uygulamanın içinde tıklayarak gezerken sorun yok. Ama biri `/story` adresini doğrudan açarsa ya da sayfayı yenilerse sunucu 'bu dosya bende yok' der ve 404 hatası döner. O satır sunucuya şunu söyler: 'Tanımadığın bir adres gelirse ana sayfayı ver, gerisini uygulama halleder.' Bunu bir bina rehberine benzetebilirsiniz: aradığınız oda kapıda yazmıyorsa sizi geri çevirmek yerine danışmaya yönlendirir.

Şemanın üst kısmı otomatik yayın. Deponuzu GitHub üzerinden Cloudflare'e bağladığınızda, Workers Builds her push'ta kodu alır, build'i kendisi çalıştırır ve yayınlar. Ama dikkat: `.env` dosyası GitHub'a gitmiyordu. Cloudflare build alırken Supabase adresini nereden bilecek? Cevap: iki `VITE_` değişkenini Cloudflare'in build ayarlarına biz gireriz. Unutulursa build başarılı görünür ama harita boş gelir.

Ve son kutu: Supabase Auth. Doğrulama e-postasındaki bağlantıya tıklayan ya da Google ile giriş yapan kullanıcıyı Supabase bir adrese geri gönderir. Bu adresi güvenlik nedeniyle önceden tanımlarız. Site URL hâlâ localhost ise ve listede yalnızca localhost varsa, canlıda kayıt olan kullanıcı kendi bilgisayarında olmayan bir localhost adresine gönderilir. Bu yüzden canlı adresi Site URL olarak ve yönlendirme listesine ekleriz.

Şimdi bu hattı bir proje yöneticisi gözüyle özetleyelim. İlk deploy'u bir kez elle, `wrangler deploy` komutuyla yapıyoruz; adresin çalıştığını görmek için. Sonra işi tekrar edilebilir hâle getiriyoruz: GitHub'a giden her değişiklik aynı yoldan, aynı komutla, aynı ayarlarla yayına çıkar. Kimse dosya kopyalamaz, kimse 'ben yükledim ama hangisini yükledim' demez. Hangi sürümün yayında olduğunu GitHub'daki son commit söyler. Bir şey bozulursa önceki commit'e dönmek, yani bir önceki kurtarma noktasına geçmek mümkündür.

Bu hat bize üç ayrı yer veriyor ve her biri farklı bir bilgiyi tutuyor: kod GitHub'da, iki `VITE_` değişkeni Cloudflare'in build ayarlarında, giriş adresleri Supabase'de. Canlıda bir sorun çıktığında ilk sorulacak soru 'hangi yerdeki bilgi eksik?' olacak. Bir sonraki videonun konusu tam olarak bu."

**Sahne 4 · [Asistan ekranı: VS Code'da `wrangler.jsonc`]** "Asistanın ekranında `wrangler.jsonc` dosyası. Okuyoruz: uygulamanın adı, `assets` altında `directory: ./dist` ve `not_found_handling: single-page-application`. Dosyada yorum satırı da var: bilinmeyen adresler ana sayfaya yönlenir, yenilemede 404 olmaz.

**[Asistan ekranı: terminalde wrangler deploy çıktısı]** Asistan deploy komutunu çalıştırdı. Çıktının sonunda canlı adres yazıyor. Bu adresi hemen telefona gönderiyoruz.

**[Asistan ekranı: telefonda canlı adres]** Telefonda Kadıköy haritası açıldı, katmanlar yerinde. Bu K1. Şimdi `/story` adresine gidip sayfayı yeniliyoruz. Hikâye sayfası yeniden açıldı, 404 yok. Bu da K3.

Burada bir an durup AI ile çalışma tarafına bakalım. Ders 8'deki Adım 2 promptunda AI'dan yalnızca bu dosyayı kontrol etmesini ve deploy etmesini istiyoruz. Planı onaylarken sorduğumuz soru şu: bu adımda değişebilecek tek dosya `wrangler.jsonc` mi? AI başka dosyalara da dokunuyorsa ya da Cloudflare'de bir şeyi silmeyi öneriyorsa nedenini sorarız."

**Sahne 5 · [Asistan ekranı: Cloudflare panelinde build ayarları]** "Otomatik yayına geçiyoruz. Asistan, Cloudflare panelinde uygulamanın build ayarlarını açtı. Build komutu `npm run build`, deploy komutu `npx wrangler deploy`. Değişkenler bölümünde yalnızca iki ad var: `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY`. Değerleri kayıtta gizli. Proje yöneticisi olarak tek sorumuz: listede başka bir şey, özellikle `SERVICE` ya da `SECRET` geçen bir ad var mı? Yok.

**[Asistan ekranı: Supabase'de Authentication → URL Configuration]** Supabase tarafında Site URL canlı adres; yönlendirme listesinde hem canlı adres hem localhost var. Böylece hem geliştirmede hem canlıda giriş çalışır. Bu K2'nin ayarı.

**[Asistan ekranı: küçük bir metin değişikliği push edildikten birkaç dakika sonra canlı adres]** Asistan başlıktaki küçük bir metni değiştirip push etti. Birkaç dakika sonra canlı adresi yeniliyoruz: yeni metin orada. K4 karşılandı. Cloudflare panelinde de son build'in hangi commit'ten alındığı yazıyor; yani yayındaki sürümün kaydı kendiliğinden tutuluyor."

**Sahne 6 · [Eğitmen]** "Bu videoda K1'den K4'e kadar dört kriteri canlı adreste, kod okumadan denetledik. Kontrol sorumuz: SPA yönlendirmesi yoksa ne olur? Bir sonraki videoda işler ters gittiğinde ne yapacağımıza bakacağız: canlıda bir şey bozulursa logları AI'a MCP ile okutacağız."

### ✅ Kontrol sorusu

SPA yönlendirmesi yoksa ne olur?

**Beklenen cevap:** `/story` gibi bir alt sayfa doğrudan açıldığında ya da yenilendiğinde sunucu o adreste dosya bulamaz ve 404 döner. `not_found_handling: single-page-application` ayarı tanınmayan adreslerde ana sayfayı verir, sayfayı uygulama çizer (K3).

### 📝 Video açıklaması (YouTube)

`dist/` klasörünü Cloudflare Workers Static Assets ile canlı adrese çıkarmak, SPA yönlendirmesi, GitHub bağlantısıyla otomatik yayın ve Supabase Auth yönlendirme adresleri.
Dallar: `lesson-8-step-2`, `lesson-8-step-3` · Promptlar: Ders 8 · Adım 2 İlk deploy, Adım 3 Otomatik yayın
Static Assets: https://developers.cloudflare.com/workers/static-assets/
Workers Builds: https://developers.cloudflare.com/workers/ci-cd/builds/
Supabase yönlendirme adresleri: https://supabase.com/docs/guides/auth/redirect-urls

---

## 8.3 Deploy sonrası hata ayıklama (MCP ile) (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici canlıdaki üç klasik hatayı tanır ve AI'a MCP üzerinden doğru logu okutarak nedenini bulabilir. |
| **Neden önemli (proje dili)** | Canlıda sorun çıktığında tahminle değil kayıtla çalışılır; doğru log, doğru kişiye doğru soruyu sordurur. |
| **Canlı derste karşılığı** | Ders 8 · Adım 4 MCP ile kontrol · K1, K2, K4, K6 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Şema: `paket-8-log-kaynaklari.excalidraw`
- [ ] Dal: `lesson-8-step-4`
- [ ] MCP bağlantıları: Supabase (geliştirme projesi), Cloudflare Builds, Cloudflare Observability ([MCP kurulumu](../../mcp/kurulum.md))
- [ ] Hazırlanmış hata 1: demo uygulamasının build ayarlarından `VITE_SUPABASE_URL` kayıttan önce bilerek silinmiş ve bir build alınmış (canlıda harita boş)
- [ ] Hazırlanmış hata 2: Supabase'te Site URL geçici olarak localhost'a alınmış ve canlı adres yönlendirme listesinden çıkarılmış (doğrulama bağlantısı localhost'a dönüyor); kayıttan sonra iki ayar da geri alınır
- [ ] Gösterilecek prompt: Ders 8 · Adım 4 MCP ile kontrol

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış: canlıda bir şey bozuldu, ilk ne yapılır? |
| 2 | 1:30 | Eğitmen | Kamera | Neden: "sistem çalışmıyor" telefonu (sahadan) |
| 3 | 4:00 | Eğitmen | Şema: log kaynakları | Üç klasik hata, üç log kaynağı, MCP'de yalnızca okuma |
| 4 | 3:00 | Asistan ekranı | Telefon + AI asistanı | Boş harita → Builds MCP → eksik build değişkeni |
| 5 | 2:15 | Asistan ekranı | Tarayıcı + AI asistanı + Supabase | Giriş localhost'a dönüyor → Supabase logları → yönlendirme listesi |
| 6 | 0:45 | Eğitmen | Kamera | Kontrol sorusu ve sonraki video |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]** "Merhaba. Uygulamanız canlıda; tebrikler. Şimdi bu videonun asıl sorusu: Canlıda bir şey bozulursa ne yaparsınız? Bu videonun sonunda en sık görülen üç hatayı tanıyacak ve her biri için AI'a hangi kaydı okutacağınızı bileceksiniz."

**Sahne 2 · [Eğitmen]** "CBS projelerinde canlıya geçişin ertesi sabahı hep aynı telefon gelir: 'Sistem çalışmıyor.' Bu cümle bir hata raporu değildir. Yıllar içinde öğrendiğim şey şu: telefonu kapatmadan önce üç soru sorulur. Ne yaptınız? Ne bekliyordunuz? Ekranda ne gördünüz? Sonra tahmin yürütmek yerine kayıtlara, yani loglara bakılır. Bir keresinde bir ekip yarım gün sunucuyu yeniden kurdu; sorun bir ayar dosyasındaki tek bir adresti ve logun ilk satırında yazıyordu. Bugün o ilk satırı AI'a okutmayı öğreneceğiz."

**Sahne 3 · [Eğitmen · Ekran: log kaynakları şeması]** "Şemanın solunda üç klasik hata var. Bunları Ders 8'in kabul kriterleriyle ekrandan yakalıyoruz, kod okumadan.

Birincisi: **canlıda harita boş.** Adres açılıyor ama harita gelmiyor; bizim starter'da sayfa tamamen beyaz kalır ve tarayıcı konsolunda '.env dosyasında VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY olmalı' hatası görünür. En sık nedeni, Cloudflare build alırken iki `VITE_` değişkeninin girilmemiş olması. Uygulama Supabase'in adresini bilmiyor.

İkincisi: **giriş sonrası localhost'a dönüyor.** Kullanıcı canlı adreste kayıt olup doğrulama bağlantısına tıklıyor ya da Google ile giriyor, adres çubuğunda birden localhost görünüyor. Neden: Site URL hâlâ localhost, canlı adres Supabase'in yönlendirme listesinde yok.

Üçüncüsü: **yenilemede 404.** Önceki videoda gördük; SPA ayarı eksik.

Şemanın sağında üç kayıt kaynağı var. Cloudflare Builds: 'Build başarılı mı, başarısızsa hata nerede?' Cloudflare Observability: 'Canlı uygulamada son hatalar neler?' Supabase logları: 'Veritabanına ve giriş servisine gelen isteklerde hata var mı?' Üçüne de AI, MCP denilen köprü üzerinden ulaşabiliyor. Biz panel panel gezmek yerine AI'a soruyoruz: 'Logda ne yazıyor?'

Bir kural çok önemli: bu adım yalnızca **okuma** adımıdır. AI logu okurken 'yeniden deploy edeyim', 'şu ayarı değiştireyim' ya da 'şu SQL'i çalıştırayım' derse durursunuz. Önce teşhis, sonra onaylı tedavi. Bu, bir proje yöneticisinin değişiklik yönetimi kuralıdır. Ve yine: 'izin hatasını çözmek için service role key ekleyelim' önerisi asla kabul edilmez.

AI'a hatayı nasıl vereceğimizi de hatırlayalım. 'Çalışmıyor' demek, telefondaki 'sistem çalışmıyor' cümlesinin aynısıdır. Bunun yerine Ders 1'den beri kullandığımız kalıbı kullanırız: hatanın tam metni ya da ekranda ne gördüğümüz, ne yaptığımız ve ne beklediğimiz. Ardından tek bir cümle: 'Sadece nedenini açıkla ve en küçük düzeltmeyi öner.' Bu cümle AI'ın bir sorunu çözerken başka beş şeyi değiştirmesini engeller.

Son olarak hangi logun hangi hatayla eşleştiğine bakalım, çünkü doğru kayda bakmak zamanın yarısını kazandırır. Harita boşsa önce build'e bakılır: uygulama doğru bilgilerle mi paketlendi? Giriş sorunluysa Supabase'e bakılır: giriş servisi isteği neden reddetti ya da yönlendirdi? Kullanıcı bir düğmeye basınca hata alıyorsa önce tarayıcı konsoluna bakılır; tarayıcıdaki hatalar Cloudflare'e gitmez. Observability, Worker'a gelen istekleri gösterir; bizim gibi yalnızca dosya sunan bir uygulamada çoğunlukla boştur. Bu eşleştirmeyi bir tablo olarak README'nize de yazabilirsiniz; canlıya geçiş kontrol listesinin bir parçasıdır."

**Sahne 4 · [Asistan ekranı: telefonda canlı adres, harita boş]** "Asistanın hazırladığı birinci hata: telefonda canlı adres açılıyor ama sayfa boş, harita yok. K1 karşılanmıyor. Önce eğitmen olarak kendi sorumu soruyorum: kod mu değişti, ayar mı? Son değişiklik bir ayardı. Adres cevap veriyor; demek ki yayın çalışıyor, eksik olan veri bağlantısı. Bu da bizi şemadaki ilk oka, build'e götürüyor.

**[Asistan ekranı: AI asistanında Adım 4 promptunun ilk satırı]** Asistan Ders 8'deki Adım 4 promptunun ilk satırını çalıştırıyor: 'Cloudflare Builds MCP ile son build'in durumunu getir. Başarısızsa logdaki hatayı açıkla.' AI bir MCP aracını çalıştırmak için onay istiyor; aracın yalnızca okuduğunu görüyoruz, onaylıyoruz.

**[Asistan ekranı: AI'ın cevabı]** AI'ın cevabını okuyalım: build başarılı görünüyor, ama build ayarlarındaki değişken listesinde `VITE_SUPABASE_URL` yok; uygulama Supabase adresi olmadan paketlenmiş. İşte boş haritanın nedeni. Çözüm kodda değil, Cloudflare'in build ayarlarında: değişken eklenir, yeniden build alınır. Asistan değişkeni geri ekliyor; birkaç dakika sonra telefonda harita geri geliyor."

**Sahne 5 · [Asistan ekranı: canlı adreste kayıt, doğrulama bağlantısı sonrası adres çubuğunda localhost]** "İkinci hata: canlı adreste yeni bir hesapla kayıt olduk, doğrulama bağlantısına tıkladık; adres çubuğu localhost'u gösteriyor. K2 karşılanmıyor.

**[Asistan ekranı: AI asistanında Adım 4 promptunun üçüncü satırı ve cevap]** Bu kez soru Supabase'e: 'Son 10 dakikadaki hatalı API isteklerini getir.' AI giriş servisinin loglarını okuyor ve yönlendirme adresiyle ilgili kaydı gösteriyor: canlı adres izin verilen listede değil, Supabase kullanıcıyı varsayılan adrese, yani hâlâ localhost olan Site URL'e göndermiş.

**[Asistan ekranı: Supabase'de Authentication → URL Configuration]** Teşhis net. Asistan Site URL'i canlı adrese geri alıyor ve canlı adresi yönlendirme listesine ekliyor. Yeni bir hesapla tekrar deniyoruz: doğrulama bağlantısı canlı adrese dönüyor. Fark ettiyseniz iki hatada da kod tek satır değişmedi; ikisi de bir ayardı ve ikisini de log söyledi.

**[Asistan ekranı: AI asistanında Adım 4 promptunun ikinci satırı]** Bir de Observability'ye bakalım: 'Canlı Worker'ın son isteklerini ve hatalarını getir.' Liste boş ya da temiz. Uygulamamız yalnızca dosya sunduğu için bu beklenen bir sonuçtur; tarayıcıdaki hatalar için konsola bakılır. Yine de kabul toplantısından önce bu sorguyu bir kez daha çalıştırıp 'canlıda bilinen bir hata yok' diyebilmek, raporunuzun bir satırıdır. Kayıt bittikten sonra asistan, bilerek bozduğumuz iki ayarın geri alındığını bir kez daha kontrol ediyor."

**Sahne 6 · [Eğitmen]** "Özetle: önce belirtiyi kabul kriteriyle adlandırın, sonra doğru logu AI'a okutun, düzeltmeyi ancak teşhisten sonra onaylayın. Ders 8'de bunu canlı yapacağız: teknik asistan bir build değişkenini bilerek silecek, siz hatayı ekranda görecek ve AI'a logu okutarak nedenini bulacaksınız. Çözülemeyen bir hata olursa paniğe gerek yok; hata metni, ne yaptığınız ve ne beklediğiniz not edilir ve Pazar kliniğine getirilir. Kontrol sorumuz: Canlıda giriş çalışmıyorsa ilk nereye bakılır? Son videoda canlı uygulamanın performansına ve kabul toplantısı kontrol listesine bakacağız."

### ✅ Kontrol sorusu

Canlıda giriş çalışmıyorsa ilk nereye bakılır?

**Beklenen cevap:** Supabase'in Authentication → URL Configuration ayarına: canlı adres Site URL olarak ve yönlendirme listesinde tanımlı mı? Ardından AI'a Supabase MCP ile giriş servisinin son hatalı isteklerini okutulur; build değişkenleri eksikse Cloudflare Builds kaydı da kontrol edilir.

### 📝 Video açıklaması (YouTube)

Canlıdaki üç klasik hata (boş harita, localhost'a dönen giriş, yenilemede 404) ve nedenlerini AI'a Cloudflare Builds, Cloudflare Observability ve Supabase MCP ile okutmak. Bu adım yalnızca okumadır.
Dal: `lesson-8-step-4` · Prompt: Ders 8 · Adım 4 MCP ile kontrol
Cloudflare MCP sunucuları: https://github.com/cloudflare/mcp-server-cloudflare
Workers Observability: https://developers.cloudflare.com/workers/observability/
Supabase MCP: https://supabase.com/docs/guides/getting-started/mcp

---

## 8.4 Performans ve final kontrol listesi (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici canlı uygulamasını telefonda performans ve güvenlik açısından denetleyebilir ve kabul toplantısında canlı adreste deneyeceği maddeleri listeleyebilir. |
| **Neden önemli (proje dili)** | Kabul toplantısında jüri kodu değil teslim edileni denetler; yavaş açılan ya da bir maddesi denenmemiş sistem kabul görmez. |
| **Canlı derste karşılığı** | Ders 8 · Adım 5 Sunum provası ve Sonuç denetimi · K1–K7; Final sunumu |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Şema: `paket-8-kabul-listesi.excalidraw`
- [ ] Dal: `lesson-8-done`; canlı adres ve telefon hazır
- [ ] Tarayıcıda geliştirici araçlarının ağ (Network) sekmesi, mobil görünüm ve yavaş bağlantı seçeneği
- [ ] Terminalde son `npm run build` çıktısı (dosya boyutları)
- [ ] AI asistanında Supabase MCP bağlı (güvenlik ve performans uyarıları)
- [ ] Gösterilecek prompt: Ders 7 · Adım 3 Güvenlik uyarıları (yeniden kullanılır)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış: kabul toplantısına bir hafta var |
| 2 | 1:30 | Eğitmen | Kamera | Neden: toplantı odasında açılmayan harita (sahadan) |
| 3 | 3:30 | Eğitmen | Şema: kabul listesi | Performans = kullanıcının bekleme süresi; üç soru |
| 4 | 3:00 | Asistan ekranı | Telefon + geliştirici araçları + AI asistanı | Telefonda açılış, ağ sekmesi, build boyutları, Supabase uyarıları |
| 5 | 1:00 | Eğitmen | Şema: kabul listesi | Kabul toplantısında canlı adreste denenecek maddeler |
| 6 | 0:30 | Eğitmen | Kamera | Kontrol sorusu ve kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]** "Merhaba, son videodayız. Kabul toplantısına, yani finale bir hafta var. Bu videonun sonunda canlı uygulamanızı bir müşteri gözüyle denetleyebilecek ve toplantıda canlı adreste hangi maddeleri deneyeceğinizi bileceksiniz."

**Sahne 2 · [Eğitmen]** "Bir kabul toplantısında, toplantı odasının misafir ağına bağlanıp haritayı açtık. Ofiste bir saniyede açılan harita orada yarım dakika boyunca gri ekran gösterdi. Teknik olarak hiçbir şey bozuk değildi; yalnızca kimse uygulamayı yavaş bir bağlantıda denememişti. O yarım dakika, toplantının havasını belirledi. O günden beri kabulden önce mutlaka telefonda, mobil veriyle, hiç giriş yapmamış biri gibi denerim."

**Sahne 3 · [Eğitmen · Ekran: kabul listesi şeması]** "Performans kelimesi teknik görünür ama aslında basit bir şeyi ölçer: kullanıcı ne kadar bekliyor? Kod okumadan üç soruyla denetleyebilirsiniz.

Birinci soru: **Telefonda ilk açılış makul mü?** Harita birkaç saniye içinde görünüyor mu? Görünmüyorsa nedeni çoğu zaman indirilen verinin büyüklüğüdür. Hatırlayın, Ders 2'de verimizi tek bir büyük GeoJSON olarak değil, vektör karolar, yani MVT olarak gönderdik. Harita yalnızca ekranda görünen parçayı ister. Bu kararın faydasını en çok burada, yavaş bağlantıda görürsünüz.

İkinci soru: **Etkileşim akıcı mı?** Filtreyi değiştirince, zaman kaydırıcısını oynatınca, hikâyede kaydırınca ekran takılıyor mu? Ders 5'te filtreyi veritabanına yeniden gitmeden haritada uyguladık; Ders 4'te saymayı veritabanına yaptırdık. Bunların hepsi bekleme süresini kısaltan gereksinimlerdi.

Üçüncü soru: **Gereksiz yük var mı?** Kullanılmayan büyük bir görsel, istenmeden eklenmiş bir paket, sayfada hiç gösterilmeyen bir veri dosyası. Bunu da AI'a ve build çıktısına sorarız. Ders 6'daki arazi ve 3D binalar da burada önemlidir: bina katmanını yalnızca yakın zoomda göstermemiz, telefonun gereksiz yere binlerce binayı çizmemesi içindi. Kabul toplantısından önce hikâye sayfasını da telefonda baştan sona kaydırıp deneyin.

Performansın yanında bir de güvenlik kontrolü var: geçen hafta boşalttığımız Supabase uyarı listesi hâlâ boş mu? Canlıya çıkarken yeni bir tablo ya da fonksiyon eklendiyse yeni bir uyarı doğmuş olabilir.

Burada bir uyarı yapayım: performans adına AI'a 'uygulamayı hızlandır' gibi belirsiz bir istek vermeyin. Bu, şartnameye 'sistem hızlı olsun' yazmak gibidir; AI boşluğu kendi tahminiyle doldurur, belki yeni paketler ekler, belki çalışan bir şeyi bozar. Bunun yerine ölçülebilir bir gereksinim yazın: 'Telefonda mobil veriyle harita birkaç saniyede görünsün; yavaş olan neyse önce raporla, değiştirmeden.' Ölçüt yoksa kabul de yoktur. Finale bir hafta kala büyük bir yeniden yapılanma da yapmayız; küçük ve güvenli düzeltmelerle yetiniriz."

**Sahne 4 · [Asistan ekranı: telefonda canlı adres]** "Asistanın ekranında telefon. Canlı adresi mobil veriyle, giriş yapmadan açıyoruz. Harita birkaç saniyede geldi, katmanlar yerinde.

**[Asistan ekranı: geliştirici araçlarında ağ sekmesi, yavaş bağlantı]** Şimdi bilgisayarda aynı adres, ağ sekmesi açık ve yavaş bağlantı seçili. Haritayı kaydırdıkça yalnızca yeni karoların istendiğini görüyoruz; bütün veri bir kerede inmiyor. Filtreyi değiştirince yeni bir istek yok.

**[Asistan ekranı: terminalde `npm run build` çıktısı]** Build çıktısındaki dosya boyutlarına bakıyoruz. Asistan AI'a soruyor: 'Bu build çıktısında beklenmedik büyüklükte bir dosya ya da kullanılmayan bir paket var mı? Sadece raporla, değiştirme.' AI'ın cevabını okuyoruz ve ders dokümanlarında olmayan bir paket görürsek nedenini soruyoruz.

**[Asistan ekranı: AI asistanında Ders 7 · Adım 3 promptu]** Son olarak Ders 7'deki promptu yeniden çalıştırıyoruz: 'Supabase'in güvenlik ve performans uyarılarını getir.' Liste boş. Boş değilse her uyarının ne anlama geldiğini AI'a açıklatır, düzeltmeyi onaylı bir adım olarak yaparız."

**Sahne 5 · [Eğitmen · Ekran: kabul listesi şeması]** "Ve kabul toplantısı. Jüri kodunuzu değil, teslim ettiğinizi denetler. Canlı adreste şunları deneyin: telefonda açılış ve veriler; giriş ve giriş sonrası adres; alt sayfayı yenileme; son değişikliğin canlıda görünmesi; depoda `.env` olmaması; canlıdan eklenen kaydın doğru projeye düşmesi. Ardından kendi projenizin kabul kriterlerini, kabul tablonuzdaki sırayla gösterin. Karşılanmayan bir kriter varsa saklamayın; söyleyin.

Toplantıdan önce bir yedek de hazırlayın: demonun kısa bir ekran kaydı. Toplantı odasının internetine güvenmeyin; benim hikâyemdeki gri ekranı yaşarsanız kayda geçersiniz. Ve sunumunuzu bir kez prova edin: Ders 8'deki 3 dakikalık şablonla, bir takım arkadaşınız jüri gibi dinlesin, süre tutsun."

**Sahne 6 · [Eğitmen]** "Bugün üç şey yaptık: uygulamayı telefonda ve yavaş bağlantıda bir vatandaş gibi denedik, gereksiz yükü AI'a raporlattık ve güvenlik uyarı listesinin hâlâ boş olduğunu doğruladık. Bunların hiçbiri kod okumayı gerektirmedi; hepsi bir proje yöneticisinin teslim almadan önce yaptığı kontroller. Finalde jüri size 'Bunu nasıl kodladın?' diye değil, 'Bu kriterin karşılandığını nasıl anladın?' diye soracak. Bu videodaki kontroller, o sorunun cevabıdır.

Kontrol sorumuz: Kabul toplantısında hangi maddeleri canlı adreste denersin? Dört hafta boyunca bir proje ekibi olduk: gereksinim yazdık, planı onayladık, teslim edileni denetledik. Finalde görüşmek üzere."

### ✅ Kontrol sorusu

Kabul toplantısında hangi maddeleri canlı adreste denersin?

**Beklenen cevap:** Ders 8'in K1–K6'sı: telefonda açılış ve veriler, canlıda giriş ve dönüş adresi, alt sayfanın yenilenmesi, son push'un yayında görünmesi, depoda `.env` ve gizli anahtar olmaması, canlıdan eklenen kaydın doğru Supabase projesine düşmesi. Ardından kendi projesinin kabul kriterleri, kabul tablosundaki sırayla ve canlı adreste.

### 📝 Video açıklaması (YouTube)

Canlı uygulamayı telefonda ve yavaş bağlantıda kod okumadan denetlemek, Supabase güvenlik ve performans uyarılarını yeniden kontrol etmek ve kabul toplantısında canlı adreste denenecek maddeler.
Dal: `lesson-8-done` · Promptlar: Ders 7 · Adım 3 Güvenlik uyarıları, Ders 8 · Adım 5 Sunum provası
Final sunumu şablonu: Katılımcı rehberi · Final sunumu
Supabase belgeleri: https://supabase.com/docs
Cloudflare Workers belgeleri: https://developers.cloudflare.com/workers/
