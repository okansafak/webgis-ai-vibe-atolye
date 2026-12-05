# 🎬 Paket 1 · Vibe Coding, prompt, Git, React + Vite

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: 2 hafta önce · Yayın: Kayıt açılınca
> Canlı ders: [Ders 1](../../dersler/ders-1.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] **Kayıt ortamı:** OBS ayarlı (1920×1080, 30 fps, MKV kayıt → MP4 remux, mikrofonda Noise Suppression), VS Code yazı boyutu 18–20 pt, tarayıcı yakınlaştırması %125, bildirimler kapalı
- [ ] **Demo projesi:** `web-gis-vibe-starter` deposu; kullanılacak dallar `main` (iskelet, kod yok), `lesson-1-step-3`, `lesson-1-done` ve 1.1 için Kadıköy Kent Platformu'nun son hâli `lesson-8-done`. Hepsi kayıttan önce `npm install && npm run dev` ile denenir — bkz. [Starter deposu](../../egitmen/starter-deposu.md)
- [ ] **Supabase:** Paket 1'de veritabanı kullanılmaz. Yalnızca 1.1'deki son hâl gösterimi için teknik asistanın demo geliştirme projesi; `.env` dosyası ve anahtarlar ekranda açılmaz
- [ ] **Promptlar:** Ders 1'deki Prompt 1a, 1b ve "Değişikliği denetle" promptu bir metin dosyasında hazır
- [ ] **Excalidraw şemaları** (yalnızca ad ve içerik):
    - `docs/assets/semalar/paket-1-vibe-dongu.excalidraw` — 8 adımlı döngü çember olarak; 4. adım ("değişikliği oku") kırmızı halkayla vurgulu; ortada "küçük adım"
    - `docs/assets/semalar/paket-1-proje-ekibi.excalidraw` — iki sütun: gerçek CBS projesi (proje yöneticisi, yazılım ekibi, teknik lider, şartname, kabul testi, sprint) ↔ atölye (ana eğitmen, AI, teknik asistan, prompt, sonuç denetimi, hafta)
    - `docs/assets/semalar/paket-1-prompt-5-parca.excalidraw` — beş renkli blok: rol, bağlam, gereksinimler, kısıtlar, çıktı biçimi; her bloğun yanında proje dilindeki karşılığı ve Prompt 1a'daki K1–K6 okları
    - `docs/assets/semalar/paket-1-git-zaman-cizelgesi.excalidraw` — yatay çizgide commit noktaları ("İskelet", "Paneller", "Opaklık"), bir noktadan "AI denemesi bozuldu" dalı ve "son commit'e dön" oku; altında yerel ↔ GitHub (push)
    - `docs/assets/semalar/paket-1-react-bilesenler.excalidraw` — tarayıcı penceresi: üstte arama, solda katman paneli, ortada harita, sağda detay paneli; haritanın etrafında "React'in dışında: MapLibre" çerçevesi; altta `useRef` / `useEffect` / `map.remove()` etiketleri
- [ ] **Ön prova (20 dk):** Eğitmen ve teknik asistan dört videonun demo sahnelerini birlikte yürütür; birlikte kayıt mı sonradan seslendirme mi yapılacağı kararlaştırılır. Sonradan seslendirmede asistan her ekran kaydına 3–4 satırlık "burada ne oluyor" notu ekler

---

## 1.1 Vibe Coding nedir? (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici 8 adımlı döngüyü sayabilir ve en sık atlanan adımın neden okumak olduğunu açıklayabilir. |
| **Neden önemli (proje dili)** | AI ile kod üretmek, yükleniciyle çalışmanın hızlandırılmış hâlidir: şartname, ara teslim ve kabul olmadan iş kontrolden çıkar. |
| **Canlı derste karşılığı** | Ders 1, 00–20. dakika (atölye modeli, Paket 1 özeti) ve bütün canlı adımlardaki döngü; **K6** kapsam dışı bir şey eklenmemiş |
| **Kaydeden** | Anlatım ana eğitmen · Demo ekranı teknik asistan |

### 🎬 Hazırlık

- [ ] Şemalar: `paket-1-proje-ekibi.excalidraw`, `paket-1-vibe-dongu.excalidraw`
- [ ] Asistan ekranında `lesson-8-done` dalı çalışır durumda (`npm run dev`, tarayıcıda localhost): katmanlar, dashboard, buffer, zaman kaydırıcısı, 3D Story Map, giriş ekranı
- [ ] Asistan ekranında AI sohbeti açık; gösterilecek soru: *"Bu adımda hangi dosyaları değiştirdin, neden? İstemediğim bir şey ekledin mi?"*
- [ ] Program slaytı: pazartesi videolar · salı ve perşembe 20:30 canlı ders · hafta sonu ödev · pazar mentör oturumu

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış: bu videonun sonunda… |
| 2 | 1:30 | Eğitmen | Şema: proje ekibi | Neden: Vibe Coding tanımı, roller, "kod sizin kodunuz" |
| 3 | 3:30 | Eğitmen | Şema: 8 adımlı döngü | Kavram: sekiz adım, en sık atlanan adım, küçük adım kuralı |
| 4 | 1:30 | Eğitmen | Kamera | Sahadan vaka: "Hepsini birden isteyelim" |
| 5 | 2:00 | Asistan ekranı | Tarayıcı: `lesson-8-done` · AI sohbeti | Dört haftanın sonu; "neyi değiştirdin?" sorusunun nasıl göründüğü |
| 6 | 1:00 | Eğitmen | Slayt: haftalık ritim | Kapanış: sprint ritmi, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba, OpenGIS Türkiye Web GIS atölyesine hoş geldiniz. Ben bu atölyenin ana eğitmeniyim. Bu videonun sonunda dört hafta boyunca nasıl çalışacağımızı bileceksiniz: her özelliği hangi döngüyle geliştireceğimizi ve o döngüde en sık atlanan, en tehlikeli adımın hangisi olduğunu."

**Sahne 2 · [Eğitmen · Ekran: proje ekibi şeması]**
"Vibe Coding'i kısaca şöyle tanımlayabiliriz: kodu satır satır kendimiz yazmak yerine ne istediğimizi yapay zekâya anlatıyoruz. Ürettiği kodu okuyor, çalıştırıyor, test ediyor ve yönlendiriyoruz. Klavyedeki rolümüz değişiyor ama sorumluluğumuz değişmiyor. Kod sizin kodunuz; canlıya çıktığında hatanın hesabını AI değil, siz verirsiniz.

Şemaya bakın. Solda gerçek bir CBS projesi, sağda bu atölye. Proje yöneticisi ana eğitmen, yani ben. Yazılım ekibi AI kod asistanı. Teknik lider teknik asistanımız. Teknik şartnamenin karşılığı prompt, kabul testinin karşılığı sonuç denetimi, sprintin karşılığı hafta. Açıkça söyleyeyim: ben kod yazmıyorum, siz de çoğunlukla yazmayacaksınız. Öğreneceğimiz şey iyi bir şartname yazmak ve teslim edileni denetlemek. AI çağında Web GIS geliştirmenin asıl becerisi bu."

**Sahne 3 · [Eğitmen · Ekran: 8 adımlı döngü şeması]**
"Her özelliği aynı döngüyle geliştireceğiz. Sekiz adım var.

Bir: **problemi tanımla.** Kimin, hangi sorunu? İki: **gereksinimi yaz.** 'Bir belediye çalışanı olarak … istiyorum, böylece …' biçiminde bir kullanıcı hikâyesi ve altında K1, K2 diye numaralı kabul kriterleri. Üç: **promptla üret.** Gereksinimi AI'a veriyoruz; ilk istediğimiz şey kod değil, plan. Dört: **değişikliği oku.** AI ne yaptı, neye dokundu? Beş: **çalıştır.** Altı: **test et**, yani kabul kriterlerini tek tek ekranda kontrol et. Yedi: **hatayı AI'a geri ver**; 'çalışmıyor' diyerek değil, hatanın tam metniyle, ne yaptığımızla ve ne beklediğimizle. Sekiz: **commit et**, yani çalışan hâli kaydet.

Kırmızı halkayla işaretlediğim adım dördüncüsü: okumak. En sık atlanan adım bu, çünkü AI 'tamamlandı' dediğinde insan hemen çalıştırmak istiyor. Tehlikesi şu: okumadığınız bir değişiklik sessizce kapsamı büyütebilir, istemediğiniz bir paket ekleyebilir, hatta bir veri silme komutu içerebilir. Kod bilmeyenler için bir müjde: okumak, kodu satır satır anlamak demek değil. AI'a 'bu adımda neyi, neden değiştirdin, istemediğim bir şey ekledin mi?' diye sorup cevabı gereksinimle karşılaştırmak da okumaktır. Projede ara teslimi kabul etmeden önce raporu nasıl okuyorsanız burada da öyle.

Okurken nelere dikkat edeceğimizin de bir listesi var; bunlara kırmızı bayrak diyoruz. AI bir gizli anahtar istiyorsa, cevapta `DROP` ya da `DELETE` gibi silme sözcükleri geçiyorsa, istemediğiniz bir paket ya da özellik eklemişse, tek adımda çok sayıda dosya değişmişse ya da 'tamamlandı, çalışıyor' diyor ama ekranda bir şey yoksa: durun ve teknik asistana sorun. Son madde özellikle önemli: AI'ın sözüne değil, ekrana güvenin.

Altıncı adımda, test ederken de kod okumayız; dört soru sorarız. Ne istedik? Ne görüyoruz? Veri doğru mu, yani bildiğimiz bir yer doğru konumda mı? Ve AI neyi değiştirdi? Üçüncü soru sizin en büyük avantajınız: Moda iskelesinin haritada nerede olması gerektiğini AI'dan iyi bilirsiniz.

İkinci kural: **küçük adımlar.** 'Bana dashboard'lu, login'li, 3D haritalı bir uygulama yaz' derseniz AI bir şey üretir; ama bozulduğunda nedenini bulamazsınız. Projede işi nasıl iş paketlerine bölüyorsak burada da öyle: her prompt tek ve test edilebilir bir parça üretmeli."

**Sahne 4 · [Eğitmen]**
"Sahadan bir örnek. Yıllar önce bir kurumda, bir web portalının bütün modüllerini tek bir büyük teslimatta istemiştik: harita, sorgu, raporlama, kullanıcı yönetimi. Teslim günü geldiğinde her şey ekrandaydı ama hiçbiri tam çalışmıyordu ve hangi hatanın hangi modülden geldiğini kimse söyleyemiyordu. Sonraki projede işi iki haftalık parçalara böldük ve her parçayı kabul etmeden sonrakine geçmedik. AI ile aynı ders, sadece çok daha hızlı yaşanıyor: büyük prompt, büyük belirsizlik."

**Sahne 5 · [Asistan ekranı: tarayıcıda `lesson-8-done`, ardından AI sohbeti]**
**[Eğitmen anlatır]** "Şimdi teknik asistanımızın ekranına geçiyoruz. Dört haftanın sonunda elinizde bu olacak: Kadıköy Kent Platformu. Veritabanından gelen yeşil alan ve deprem katmanları, tıklayınca açılan detay paneli, filtreye göre değişen bir dashboard, buffer analizi, zaman kaydırıcısıyla oynatılan deprem animasyonu, Moda'nın 3D binalarıyla bir Story Map, kullanıcı girişi ve canlı bir internet adresi.

Bu ekranın her parçası ayrı bir döngüden geçti. Asistanımız şimdi AI sohbetinde o soruyu soruyor: 'Bu adımda hangi dosyaları değiştirdin, neden? İstemediğim bir şey ekledin mi?' Bakın, cevap dosya dosya bir liste. Benim işim bu listeyi kabul kriterleriyle yan yana koymak: istediğim her şey var mı, istemediğim bir şey var mı? Burada kod okumadık; bir teslim raporu okuduk."

**Sahne 6 · [Eğitmen · Ekran: haftalık ritim slaytı]**
"Haftalık ritmimiz bir sprint: pazartesi videolar, salı ve perşembe akşamı 20:30'da canlı ders, hafta sonu ödev, pazar akşamı ise sprint demosu ve kabul toplantısı olarak mentör oturumu.

Kontrol sorusuyla bitirelim: döngünün en sık atlanan adımı hangisi, neden tehlikeli? Cevabınızı salı dersinden önce düşünün. Bir sonraki videoda o döngünün üçüncü adımına, iyi bir prompt yazmaya geçiyoruz."

### ✅ Kontrol sorusu

Döngünün en sık atlanan adımı hangisi, neden tehlikeli?

**Beklenen cevap:** Dördüncü adım, değişikliği okumak. Okunmayan değişiklik kapsamı sessizce büyütebilir, istenmeyen paket ya da veri silen bir komut içerebilir ve hata çıktığında nedenini bulmayı imkânsızlaştırır. Kod bilmeyen de AI'a "neyi, neden değiştirdin?" diye sorup cevabı kabul kriterleriyle karşılaştırarak okur.

### 📝 Video açıklaması (YouTube)

Kadıköy Kent Platformu atölyesi, Sprint 1: Vibe Coding nedir, 8 adımlı döngü, küçük adım kuralı, proje ekibi benzetmesi.
Gösterilen dal: `lesson-8-done` (dört haftanın sonu).
İlgili prompt: Ders 1 · "Adım 4 · Değişikliği denetle".
Kaynaklar: https://maplibre.org · https://supabase.com/docs

---

## 1.2 İyi bir prompt nasıl yazılır? (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici beş parçalı bir prompt yazabilir, her satırı bir kabul kriterine bağlayabilir ve AI'dan önce plan isteyebilir. |
| **Neden önemli (proje dili)** | Prompt bir gereksinim belgesidir; belirsiz şartname yükleniciye nasıl tahmin yaptırıyorsa belirsiz prompt da AI'a tahmin yaptırır. |
| **Canlı derste karşılığı** | Ders 1, Adım 1 "Gereksinim → plan" (Prompt 1a) ve Adım 2 (Prompt 1b) · **K1–K4, K6** |
| **Kaydeden** | Anlatım ana eğitmen · Demo ekranı teknik asistan |

### 🎬 Hazırlık

- [ ] Slayt: solda "harita uygulaması yap", sağda Ders 1'deki Prompt 1a (K okları görünür)
- [ ] Şema: `paket-1-prompt-5-parca.excalidraw`
- [ ] Asistan ekranında `main` dalı açık, AI sohbeti boş
- [ ] Gösterilecek promptlar: Prompt 1a (ders sayfasından aynen), plan çıktısı alındıktan sonra Prompt 1b metni yalnızca gösterilir, çalıştırılmaz
- [ ] Hata kalıbı slaytı (kod bilmeyen eğitmen rehberindeki "Bu hatayı alıyorum…" bloğu)
- [ ] Starter deposundaki `prompts.md` dosyası

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış ve kullanıcı hikâyesi |
| 2 | 1:30 | Eğitmen | Slayt: iki prompt yan yana | Neden: tek satırlık şartname, sahadan vaka |
| 3 | 4:00 | Eğitmen | Şema: promptun 5 parçası | Kavram: rol, bağlam, gereksinimler, kısıtlar, çıktı biçimi; K eşleştirmesi |
| 4 | 3:30 | Asistan ekranı | AI sohbeti: Prompt 1a ve plan | Demo: plan istemek, planı K1–K6 ile karşılaştırmak, kapsam dışını çıkarmak |
| 5 | 1:30 | Eğitmen | Slayt: hata kalıbı · `prompts.md` | Hata nasıl verilir, işe yarayan prompt nasıl saklanır |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış: kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda yapay zekâya tahmin yaptırmayan promptlar yazabileceksiniz. Salı günkü ilk dersin kullanıcı hikâyesiyle başlayalım: 'Bir belediye çalışanı olarak, platformu açtığımda Kadıköy'ü ortalayan bir harita ve katmanlar, arama ve detay için ayrılmış alanlar görmek istiyorum, böylece sonraki sprintlerde gelecek verinin nereye yerleşeceğini şimdiden onaylayabilirim.' Bu videoda bu hikâyeyi bir prompta çevireceğiz."

**Sahne 2 · [Eğitmen · Ekran: solda 'harita uygulaması yap', sağda Prompt 1a]**
"Ekranda iki prompt var. Soldaki tek satır: 'harita uygulaması yap.' Bu da bir sonuç üretir; ama hangi kütüphane, hangi altlık, harita nerede ortalanacak, panel olacak mı, telefonda çalışacak mı, hepsi AI'ın tahminine kalır. Tıpkı tek satırlık bir şartname gibi.

Bunu sahada yaşadım diyebilirim. Bir il belediyesinin kent rehberi şartnamesinde tek satır vardı: 'Web tabanlı harita uygulaması.' Yüklenici üç ay sonra masaüstü bir görüntüleyici teslim etti; belediye ise vatandaşın telefondan kullanacağı bir uygulama bekliyordu. Kabul toplantısı ikinci bir ihaleyle bitti. Kimse kötü niyetli değildi; boşlukları herkes kendi tahminiyle doldurmuştu. AI da tam olarak bunu yapar, sadece üç ay değil otuz saniye sürer."

**Sahne 3 · [Eğitmen · Ekran: promptun 5 parçası şeması, ardından Prompt 1a]**
"Sağdaki prompt bir gereksinim belgesi. Beş parçadan oluşuyor ve her biri proje yönetiminde zaten yazdığınız bir belgenin karşılığı.

Birincisi **rol**: 'Sen deneyimli bir Web GIS yazılım mimarısın.' Kime iş verdiğimizi söyler ve cevabın seviyesini belirler. Bir stajyere ve bir mimara aynı soruyu sorduğunuzda farklı cevaplar alırsınız.

İkincisi **bağlam**: proje tanımı ve mevcut durum. 'Kadıköy Belediyesi için halka açık bir kent platformu' ve kullanılacak teknolojiler: React, Vite, TypeScript, MapLibre, Tailwind. Teknolojileri biz seçiyoruz, AI seçmiyor; yoksa her katılımcı farklı bir yığınla karşılaşır.

Üçüncüsü **gereksinimler**: numaralı bir liste. Numaralı olması önemli, çünkü sonra tek tek kontrol edeceğiz. Bakın, her satırın sağında bir ok var. 'Tam ekran harita, OpenFreeMap liberty, merkez Kadıköy, zoom 13' satırı K1 ve K2'ye bağlı: harita Kadıköy'de açılıyor mu, altlık anahtarsız ve atıflı mı? 'Solda katman paneli, üstte arama, sağda detay paneli' satırı K3. 'Responsive, bileşen tabanlı' satırı K4: pencere daralınca düzen bozulmuyor mu?

Dördüncüsü **kısıtlar**: kapsam dışı olan, standartlar ve riskler. 'Tek dosyada toplama. Henüz veritabanı bağlama.' İkinci cümle K6'ya bağlı ve kontrol sorumuzun konusu. Neden yazıyoruz? Çünkü AI yardımsever; bir harita uygulaması isteyince 'veriyi de bağlayayım, giriş ekranı da ekleyeyim' diyebilir. Bu kapsam kaymasıdır. Bugünkü sprintin teslimatı yalnızca iskelet; veritabanı Ders 2'nin işi. Projede de iş paketinin dışındaki işi yükleniciye yaptırmazsınız, çünkü test edilmemiş bir parça olarak geri döner.

Beşincisi **çıktı biçimi**: teslimatın şekli ve onay adımı. 'Şimdilik KOD YAZMA: klasör yapısını ve bileşenlerin görevini açıkla.' Altın kuralımız bu: önce plan, sonra kod. Planı okuyup onaylamak tam bir proje yöneticisi işi; kod bilmeyi gerektirmez. Bir planı yanlış yönde yakalamak beş dakika sürer; aynı yanlışı yazılmış kodun içinde yakalamak bir saat.

Bu beş parçayı her seferinde sıfırdan yazmanız gerekmiyor. Rol ve bağlam bütün atölye boyunca neredeyse aynı kalacak; her derste değişen asıl kısım gereksinimler ve kısıtlar. Yani her yeni prompt aslında yeni bir iş paketinin tanımı. Önerdiğimiz sıra da hep aynı: önce kullanıcı hikâyesini okuyun, sonra kabul kriterlerini, sonra promptun hangi satırının hangi kritere karşılık geldiğini işaretleyin ve ancak ondan sonra çalıştırın."

**Sahne 4 · [Asistan ekranı: AI sohbetinde Prompt 1a ve plan çıktısı]**
**[Eğitmen anlatır]** "Teknik asistanımızın ekranına geçiyoruz. Asistan Prompt 1a'yı ders sayfasından olduğu gibi yapıştırıyor. Okları silmek zorunda değilsiniz, AI için zararsızlar.

AI kod yazmadı, bir plan verdi: klasör yapısı ve bileşen listesi. Şimdi planı kabul kriterleriyle eşleştiriyoruz, sesli. Harita bileşeni var, Kadıköy koordinatı ve OpenFreeMap geçiyor: K1, K2 tamam. Katman paneli, arama çubuğu, detay paneli ayrı bileşenler olarak listelenmiş: K3 tamam. Responsive düzen için Tailwind'den bahsediyor: K4 tamam.

Peki listede istemediğimiz bir şey var mı? Bu örnek çalıştırmada AI 'ileride lazım olur' diyerek bir veritabanı bağlantı dosyası önermiş. Kurguda bu satırı vurguluyoruz. Kısıtta açıkça yazmıştık; asistan sohbete 'Bunu plandan çıkar, kapsam dışı' yazıyor ve AI planı güncelliyor. *(Sizin ekranınızda AI farklı bir plan üretebilir; önemli olan kriterlerle karşılaştırmaktır.)*

Plan onaylanınca ikinci prompt geliyor, Prompt 1b: 'Planı onaylıyorum, şimdi Vite projesini oluşturacak komutları ve başlangıç bileşenlerini yaz.' Altında birkaç satır daha var: haritanın nasıl oluşturulup temizleneceği, bir CSS dosyasının unutulmaması ve MapLibre'nin hangi sürümünün kurulacağı. Bunlara önleyici gereksinim diyoruz: teknik asistanın deneyimiyle eklenmiş, bilinen üç hatayı baştan engelleyen satırlar. Gerçek projelerde geçmiş projelerin dersleri şartnameye böyle girer. Bu promptu salı günü canlıda çalıştıracağız."

**Sahne 5 · [Eğitmen · Ekran: hata kalıbı slaytı, ardından `prompts.md`]**
"Hata aldığınızda da bir prompt yazıyorsunuz ve onun da bir kalıbı var. 'Çalışmıyor' yazmak yerine dört satır: 'Bu hatayı alıyorum' ve hatanın tam metni; 'ne yaptım'; 'ne bekliyordum'; ve 'sadece hatanın nedenini açıkla ve en küçük düzeltmeyi öner.' Son satır önemli; yoksa AI bir hatayı düzeltirken üç dosyayı baştan yazabilir.

Hatanın metnini nereden bulacaksınız? Terminalde kırmızı yazılar ya da tarayıcıda F12 ile açılan konsolda. Kod bilmeseniz de o metni kopyalayabilirsiniz; teknik asistan canlı derste bunu birlikte yapacak. AI her seferinde farklı kod üretir; sizin ekranınızdaki hata benimkinden farklı olabilir, kalıp aynı kalır.

Son olarak, işe yarayan promptları starter deposundaki `prompts.md` dosyasına kaydedin. Bu sizin şartname arşiviniz. Ödevlerde kendi temanız için aynı kalıbı kullanacaksınız ve iyi bir prompt, bir sonraki projede ilk taslağınız olur."

**Sahne 6 · [Eğitmen]**
"Özetleyelim: rol, bağlam, gereksinimler, kısıtlar, çıktı biçimi. Her gereksinim satırı bir kabul kriterine bağlı ve önce plan geliyor.

Kontrol sorusu: 'Henüz veritabanı bağlama' satırı hangi proje riskini önler? Salı günkü derste bu satırı birlikte işaretleyeceğiz. Sıradaki videoda AI ile çalışırken bizi koruyan geri alma tuşunu, Git'i konuşuyoruz."

### ✅ Kontrol sorusu

"Henüz veritabanı bağlama" satırı hangi proje riskini önler?

**Beklenen cevap:** Kapsam kaymasını. AI'ın bu sprintin teslimatı olmayan bir parçayı (veritabanı bağlantısı, anahtar kullanımı) kendiliğinden eklemesini engeller; böylece adım küçük ve test edilebilir kalır, K6 ("kapsam dışı bir şey eklenmemiş") karşılanır ve henüz planlanmamış bir anahtar ya da bağlantı projeye sızmaz.

### 📝 Video açıklaması (YouTube)

Sprint 1: İyi bir prompt nasıl yazılır? Promptun beş parçası (rol, bağlam, gereksinimler, kısıtlar, çıktı biçimi), kabul kriterleriyle eşleştirme, önce plan sonra kod, hata verme kalıbı.
Dal: `main` · İlgili promptlar: Ders 1 · "Ana prompt · Prompt 1a" ve "Adım 2 · Kodu üret (Prompt 1b)".
Kaynaklar: https://maplibre.org/maplibre-gl-js/docs/ · https://vite.dev · https://react.dev

---

## 1.3 Git ve GitHub: geri alma tuşun (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici AI ile denemeden önce ve kabul edilen her adımdan sonra commit eder, diff'e bakarak AI'ın neyi değiştirdiğini görür ve geride kalınca hazır dala geçebilir. |
| **Neden önemli (proje dili)** | Commit, projenin onaylı ara teslimidir; AI bir şeyi bozduğunda son onaylı teslime dönmek dakikalar alır. |
| **Canlı derste karşılığı** | Ders 1, Adım 4 "Commit ve push" ve B planı (`lesson-1-step-K`, `lesson-1-done`) · **K5** Kod GitHub'da |
| **Kaydeden** | Anlatım ana eğitmen · Demo ekranı teknik asistan |

### 🎬 Hazırlık

- [ ] Şema: `paket-1-git-zaman-cizelgesi.excalidraw`
- [ ] Asistan ekranında `lesson-1-step-3` dalı açık; kayıttan önce katman paneline küçük bir değişiklik (ör. opaklık kaydırıcısı) yapılmış ama commit edilmemiş — diff gösterimi için
- [ ] VS Code Source Control paneli ve GitLens görünür
- [ ] `.gitignore` dosyası açılmaya hazır; `.env` dosyasının **içeriği açılmaz**
- [ ] Gösterilecek komutlar: `git status`, `git checkout lesson-1-done`

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Kamera | Neden: AI'ın bir şeyi bozması, sahadan vaka |
| 3 | 3:00 | Eğitmen | Şema: Git zaman çizelgesi | Kavram: repository, commit, push, branch; iki commit kuralı |
| 4 | 2:00 | Asistan ekranı | VS Code Source Control, diff, commit | Demo: diff'i okumak, anlamlı commit mesajı, push |
| 5 | 2:00 | Asistan ekranı | Terminal, `.gitignore` | Demo: geri dönmek, hazır dala geçmek, `.env` kuralı |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış: kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda Git'i bir geri alma tuşu olarak kullanabileceksiniz: ne zaman kayıt alınacağını, AI'ın neyi değiştirdiğini nasıl göreceğinizi ve bir şey bozulduğunda nasıl geri döneceğinizi bileceksiniz."

**Sahne 2 · [Eğitmen]**
"Yapay zekâyla çalışırken başınıza mutlaka gelecek bir an var: AI'a küçük bir şey istersiniz, 'tamam, yaptım' der ve uygulama artık açılmaz. Üstelik AI çoğu zaman tek bir dosyaya değil, birkaç dosyaya birden dokunmuştur. İşte o anda iki seçeneğiniz olur: ya bir saat boyunca neyin bozulduğunu ararsınız ya da on saniyede son çalışan hâle dönersiniz.

Sahadan bir örnek vereyim. Bir projede veri dönüşümünü doğrudan ana veritabanında yapmıştık; önceki hâlin yedeği yoktu. Dönüşüm yanlış çıktığında iki gün, kaynak dosyalardan veriyi yeniden yüklemekle geçti. O projeden sonra kural koyduk: önce yedek, sonra değişiklik. Git, bu kuralı kod için zahmetsiz hâle getiriyor."

**Sahne 3 · [Eğitmen · Ekran: Git zaman çizelgesi şeması]**
"Dört kavram yeterli. **Repository**, yani depo: projenin bütün dosyaları ve bütün geçmişi. **Commit**: projenin bir anının fotoğrafı ve altına yazılmış bir açıklama. Şemada her nokta bir commit: 'İskelet oluşturuldu', 'Paneller eklendi', 'Opaklık kaydırıcısı eklendi'. **Push**: bu fotoğrafları kendi bilgisayarınızdan GitHub'a göndermek. GitHub hem yedeğiniz hem de teslim noktanız; ödevleri ve Pazar kabul toplantısını oradaki commit'lere bakarak yapacağız. **Branch**, yani dal: projenin paralel bir kopyası. Şemadaki yan çizgi bir dal: 'AI denemesi'. Deneme bozulursa ana çizgiye, son sağlam noktaya döneriz.

Bundan iki kural çıkıyor. Birinci kural: **kabul kriteri karşılanan her adımdan sonra commit.** Dört soruyu sorduk, hepsi olumlu, kaydediyoruz. İkinci kural: **AI ile yeni bir şey denemeden önce de commit.** Bu ikincisi daha az bilinir ama daha önemlidir. Denemeden önce kayıt almazsanız, geri dönebileceğiniz sağlam bir nokta yoktur; AI'ın değişikliği sizin son elle yaptığınız işle karışır.

Commit mesajı da bir belge. 'güncelleme' ya da 'düzeltme' yazmak, proje arşivinde bir klasöre 'yeni klasör' adı vermek gibidir. Ne yaptığınızı yazın: 'Katman paneline opaklık kaydırıcısı eklendi.' Üç hafta sonra o mesaj size neye döneceğinizi söyleyecek. Ödevlerde de değerlendirme commit geçmişine bakılarak yapılır: küçük, anlamlı mesajlı commit'ler, işi adım adım ve denetleyerek yaptığınızı gösterir.

Bir ayrım daha: commit kendi bilgisayarınızda alınan kayıttır; push edene kadar GitHub'da görünmez. Bilgisayarınız bozulursa push edilmemiş commit'ler de gider. Bu yüzden günün sonunda, özellikle ödev teslim etmeden önce, push etmeyi alışkanlık hâline getirin."

**Sahne 4 · [Asistan ekranı: VS Code Source Control paneli, diff, commit ve push]**
**[Eğitmen anlatır]** "Teknik asistanımızın ekranına geçelim. AI'dan katman paneline bir opaklık kaydırıcısı istemiştik. Soldaki Source Control panelinde değişen dosyalar listeleniyor. Bir dosyaya tıklayınca **diff** açılıyor: solda eski hâl, sağda yeni hâl; kırmızılar silinen, yeşiller eklenen satırlar.

Diff, AI'ın neyi değiştirdiğini görmenin en hızlı yolu. Kod okumadan da bakabileceğiniz şeyler var: kaç dosya değişti? Biz tek bir panel istedik; listede beş dosya görürsek bu bir kırmızı bayraktır, küçük adım kuralı bozulmuştur. Beklemediğimiz bir dosya, mesela paket listesi değişmiş mi? Değiştiyse AI'a soruyoruz: 'Bu paketi neden ekledin?' Diff'i kendiniz yorumlayamıyorsanız Ders 1'deki denetim promptunu kullanın: 'Bu adımda hangi dosyaları oluşturdun ya da değiştirdin? Her birini tek cümleyle açıkla. İstemediğim bir paket ya da özellik ekledin mi?' AI'ın cevabını diff'teki dosya listesiyle karşılaştırın; ikisi tutmuyorsa durun.

Burada sadece katman paneli dosyası değişmiş, beklediğimiz gibi. Tarayıcıda kaydırıcıyı denedik, çalışıyor. Asistan mesaj kutusuna 'Katman paneline opaklık kaydırıcısı eklendi' yazıyor, Commit'e basıyor, ardından Sync ya da Push ile GitHub'a gönderiyor. GitHub sayfasında commit artık görünüyor; K5 tam olarak bunu soruyor."

**Sahne 5 · [Asistan ekranı: terminal, ardından `.gitignore`]**
**[Eğitmen anlatır]** "Şimdi geri alma tuşunu görelim. Asistan AI'a bilerek riskli bir değişiklik yaptırdı ve sayfa boş açılıyor. Commit etmediğimiz bu değişikliği Source Control panelinden 'değişiklikleri geri al' ile atıyoruz ve uygulama son commit'teki hâline dönüyor. On saniye.

Bir de canlı derste B planı dediğimiz şey var. Derste üç dakikadan uzun takılırsanız bütün adımların hazır hâli starter deposunda dallar olarak duruyor. Asistan terminalde `git checkout lesson-1-done` yazıyor; bu, Ders 1'in bitmiş hâli. Ara adımlar için `lesson-1-step-3` gibi dallar var. Geride kaldığınızda o dersin dalından devam edebilirsiniz; hatanızı da Pazar kliniğinde birlikte çözeriz.

Son bir güvenlik kuralı. Asistan `.gitignore` dosyasını açıyor. İçinde `.env` satırı var. Supabase adresi ve anahtarlar Ders 2'den itibaren `.env` dosyasında duracak ve bu satır sayesinde dosya asla commit edilmeyecek. `.env` dosyasının içini ekranda açmıyoruz; siz de hiçbir zaman ekran paylaşımında açmayın. Bir anahtar yanlışlıkla GitHub'a giderse silmek yetmez, anahtar yenilenir."

**Sahne 6 · [Eğitmen]**
"Özet: depo, commit, push, dal. İki kural: kabul edilen her adımdan sonra ve AI ile denemeden önce commit. Diff'e bakarak AI'ın neye dokunduğunu görürüz, geride kalırsak hazır dala geçeriz, `.env` asla GitHub'a gitmez.

Kontrol sorusu: AI ile denemeden önce neden commit? Bir sonraki videoda AI'ın ürettiği React projesinin içine bakacağız."

### ✅ Kontrol sorusu

AI ile denemeden önce neden commit?

**Beklenen cevap:** Deneme bir şeyi bozarsa dönülecek sağlam bir nokta olsun diye. Commit yoksa AI'ın değişiklikleri önceki çalışan işle karışır; commit varsa tek adımda son çalışan hâle dönülür ve diff'te yalnızca AI'ın o denemede değiştirdikleri görünür.

### 📝 Video açıklaması (YouTube)

Sprint 1: Git ve GitHub, AI ile çalışırken geri alma tuşu. Repository, commit, push, branch; diff ile AI'ın değişikliğini görmek; B planı için hazır dallar; `.env` ve `.gitignore`.
Dallar: `lesson-1-step-3`, `lesson-1-done` · İlgili prompt: Ders 1 · "Adım 4 · Değişikliği denetle".
Kaynaklar: https://git-scm.com/doc · https://docs.github.com · https://code.visualstudio.com/docs/sourcecontrol/overview

---

## 1.4 React + Vite + MapLibre iskeleti (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici AI'ın ürettiği React projesinde hangi parçanın ne iş yaptığını bilir ve harita kodunda ilk bakılacak yeri (temizlikte `map.remove()`) tanır. |
| **Neden önemli (proje dili)** | Teslim edilen yazılımın "pafta düzenini" bilmek, sorun çıktığında doğru kişiye doğru soruyu sormayı sağlar. |
| **Canlı derste karşılığı** | Ders 1, Adım 2–3 (Prompt 1b, `npm install` · `npm run dev`) ve teknik kontrol listesi · **K1–K4** |
| **Kaydeden** | Anlatım ana eğitmen · Demo ekranı teknik asistan |

### 🎬 Hazırlık

- [ ] Şema: `paket-1-react-bilesenler.excalidraw`
- [ ] Asistan ekranında `lesson-1-done` dalı; VS Code'da dosya ağacı açık; harita bileşeni (`src/components/MapView.tsx`) sekmede hazır. Referans: el kitabındaki `sablonlar/frontend/MapView.tsx` (Ders 2'ye ait katman satırları bu dalda yoktur)
- [ ] Terminalde `npm run dev` çalışır; tarayıcıda localhost ve Kadıköy haritası
- [ ] `npm create vite@latest` komutu kayıttan önce boş bir klasörde çalıştırılmış ve kaydedilmiş (react-ts şablonu); videoda bu kayıt hızlandırılarak gösterilir
- [ ] Temizlik fonksiyonunun etkisini göstermek için ayrı bir deneme dalı (yalnızca kayıt için, sonra silinir)
- [ ] Teknik ayrıntı notu kartı: "İleri seviye için: bu bölümde teknik asistan kodu okuyor"

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Kamera | Neden: teslim edilen yazılımın yapısını tanımak, sahadan vaka |
| 3 | 3:30 | Eğitmen | Şema: React bileşenleri | Kavram: Vite, bileşen, state; MapLibre React'in dışında |
| 4 | 2:00 | Asistan ekranı | Terminal, dosya ağacı, tarayıcı | Demo: Vite projesi, `npm run dev`, dosya ağacının okunması |
| 5 | 3:30 | Asistan ekranı | `MapView.tsx`, tarayıcı | Demo: harita bileşenini okumak; `useRef`, `useEffect`, `map.remove()`, CSS, kap yüksekliği |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış: teknik kontrol listesi, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda AI'ın ürettiği React projesinin yapısını tanıyacaksınız: hangi parça ne iş yapar, sorun çıkınca nereye bakılır. Bu video Paket 1'in en teknik videosu; ileri seviye katılımcılar için ayrıntılar teknik asistanın ekranında. Siz kod bilmiyorsanız sadece şu üç şeyi aklınızda tutun: uygulama parçalardan oluşur, harita ayrı bir parçadır ve haritanın bir de 'kapatma' satırı vardır."

**Sahne 2 · [Eğitmen]**
"Neden kod yazmayacak birinin projenin yapısını bilmesi gerekiyor? Sahadan anlatayım. Bir projede yüklenici bir hata için 'harita servisinde sorun var' dedi; biz de bir hafta harita sunucusunu inceledik. Sorun aslında arayüzde, verinin çağrıldığı yerdeydi. Yapıyı bilseydik soruyu doğru kişiye, doğru yere sorardık.

AI ile de aynısı geçerli. 'Harita çalışmıyor' demek yerine 'harita bileşeninde, harita oluşturulurken bir sorun var mı?' diye sorduğunuzda AI'ın cevabı keskinleşir. Pafta düzenini bilmeyen biri haritada bir yeri bulamaz; projenin dosya düzenini bilmeyen de sorunu bulamaz."

**Sahne 3 · [Eğitmen · Ekran: React bileşenleri şeması]**
"Şemada uygulamamızın ekranı var. Bu ekran **bileşenlerden** oluşuyor: üstte arama alanı, solda katman paneli, ortada harita, sağda detay paneli. Her biri ayrı bir dosya, ayrı bir parça. Ana dosya, yani App, sadece bunları bir araya getirir. Ders 1'in teknik kontrolünde de bunu soruyoruz: bileşenler ayrı dosyalarda mı? Hepsi tek dosyaya yığılmışsa ileride bir paneli değiştirmek bütün ekranı riske atar. Prompt 1a'daki 'tek dosyada toplama' kısıtı bunun için.

**React** bu parçaları yöneten kütüphane. **State** ise bir bileşenin hatırladığı veri: hangi katman açık, hangi nesne seçili. State değişince React ekranın ilgili kısmını kendiliğinden yeniler.

**Vite** iki iş yapar: geliştirirken uygulamayı bilgisayarınızda, localhost'ta çalıştırır ve her kaydettiğinizde sayfayı anında günceller; son haftada da uygulamayı yayına hazır dosyalara derler.

Şimdi kritik nokta: **MapLibre React'in dışında yaşar.** Haritanın kendi motoru var; React'in her yenilemede ekranı yeniden çizme alışkanlığına uymaz. Bu yüzden haritayı React'e özel bir yöntemle tutuyoruz: bir kez oluşturuyoruz, bir yerde saklıyoruz ve bileşen kapanırken mutlaka kapatıyoruz. Şemanın altındaki üç etiket bunu anlatıyor: `useRef` haritayı sakladığımız kutu, `useEffect` haritayı bir kez oluşturduğumuz yer, `map.remove()` de kapatma satırı. Bu satırı Prompt 1b'ye önleyici gereksinim olarak zaten yazmıştık.

Haritayı ve React'i iki ayrı ekip gibi düşünebilirsiniz. React arayüz ekibi: panelleri, düğmeleri, listeleri yönetiyor. MapLibre harita ekibi: karoları indiriyor, çiziyor, yakınlaştırmayı yönetiyor. İki ekip arasında net bir arayüz olmazsa biri ötekinin işine karışır. `useRef` ve `useEffect` bu arayüzün sözleşmesi. Önümüzdeki haftalarda katman ekleyeceğiz, tıklama, filtre, 3D ekleyeceğiz; hepsi bu sözleşmenin üzerine kurulacak. Bu yüzden ilk derste temeli sağlam atmak önemli."

**Sahne 4 · [Asistan ekranı: terminal, dosya ağacı, tarayıcı]**
**[Eğitmen anlatır]** "Teknik asistanımızın ekranına geçelim. İlk kayıt hızlandırılmış: AI'ın önerdiği `npm create vite@latest` komutu çalışıyor, şablon olarak React ve TypeScript seçiliyor. Sonra `npm install` uygulamanın ihtiyaç duyduğu paketleri indiriyor, `npm run dev` de geliştirme sunucusunu başlatıyor. Terminalde bir localhost adresi çıkıyor; tarayıcıda açınca Kadıköy haritası geliyor. Burada `lesson-1-done` dalındayız, yani Ders 1'in bitmiş hâli.

Asistan şimdi dosya ağacını gösteriyor. `package.json` uygulamanın paket listesi; teknik kontrolde 'istenmeyen bir paket eklenmiş mi?' diye buraya bakılır. `src` klasöründe bileşenler: harita, katman paneli, arama, detay paneli; her biri ayrı dosya. `App` dosyası sadece bunları yerleştiriyor. Tam istediğimiz düzen.

Bir de geliştirme sunucusunun güzel bir özelliği: asistan katman panelindeki başlığı değiştirip kaydediyor ve tarayıcıyı yenilemeden sayfa güncelleniyor. Bu, canlı derste 'kaydettim ama değişmedi' dediğinizde ilk bakacağımız şeyi de söylüyor: terminalde `npm run dev` hâlâ çalışıyor mu? Terminali kapattıysanız localhost adresi de kapanır."

**Sahne 5 · [Asistan ekranı: `MapView.tsx`, ardından tarayıcı]**
**[Eğitmen anlatır]** "Şimdi harita bileşenini açıyoruz. Asistan kodu yazmıyor, satır satır okuyor; ben de proje dilinde karşılığını söylüyorum.

En üstte bir CSS dosyası içe aktarılıyor: `maplibre-gl.css`. Bu unutulursa zoom düğmeleri dağınık görünür; Ders 1'in sık hatalarından biri.

Sonra `useRef` ile iki kutu: biri haritanın yerleşeceği alan, biri haritanın kendisi. Ardından `useEffect` içinde `new maplibregl.Map`: harita burada bir kez oluşturuluyor. İçinde üç ayar var. `style`, OpenFreeMap'in liberty altlığının adresi; API anahtarı gerekmiyor ve sağ altta OpenStreetMap atfı geliyor, K2. `center`, 29,03 ve 40,99: önce boylam, sonra enlem. Bu sıraya dikkat; CBS'cilerin çok iyi bildiği bir tuzak, tersine yazılırsa harita başka bir yerde açılır. Bildiğimiz bir yere bakarak kontrol ediyoruz: Moda ve Kadıköy iskelesi ekranda, K1. `zoom` 13. Bir de sağ üste zoom düğmeleri ekleniyor.

Şimdi en önemli satır. Fonksiyonun sonunda `return` ile başlayan bir bölüm var ve içinde `map.remove()`. Buna temizlik fonksiyonu diyoruz: bileşen ekrandan kalktığında haritayı kapatır. Bu satır olmazsa ne olur? Asistan deneme dalında satırı sildi ve sayfayı birkaç kez yeniledi. Bakın, geliştirme sırasında haritalar üst üste oluşuyor; tarayıcı yavaşlıyor, bellek doluyor, olaylar iki kez tetikleniyor. AI'ın harita kodunda ilk bakacağınız yer burası. Kod okumuyorsanız AI'a sorun: 'Harita bileşeninde temizlik fonksiyonu ve `map.remove()` var mı?'

Son olarak en alttaki satır, haritanın yerleştiği kap. Kabın yüksekliği tanımlı olmalı; yoksa sayfa boş açılır, harita sıfır yükseklikte bir kutuya sıkışır. Asistan tarayıcıyı daraltıyor: harita kaybolmuyor, paneller yerinde, K4."

**Sahne 6 · [Eğitmen]**
"Özetleyelim. Uygulama bileşenlerden oluşur ve her bileşen ayrı dosyadadır. Vite uygulamayı çalıştırır. Harita React'in dışında yaşar: `useRef` ile saklanır, `useEffect` ile bir kez oluşturulur, temizlikte `map.remove()` ile kapatılır. Teknik asistanın Ders 1 kontrol listesindeki dört soru da bu videodan geliyor: temizlik fonksiyonu var mı, kabın yüksekliği tanımlı mı, bileşenler ayrı dosyada mı, istenmeyen paket var mı?

Kontrol sorusu: `map.remove()` silinirse ne olur? Salı günkü derste bu iskeleti canlı olarak üreteceğiz. Görüşmek üzere."

### ✅ Kontrol sorusu

`map.remove()` silinirse ne olur?

**Beklenen cevap:** Bileşen kapanırken harita kapatılmaz; geliştirme sırasında her yenilemede yeni bir harita eskisinin üstüne oluşur. Sonuç üst üste haritalar, iki kez tetiklenen olaylar, yavaşlama ve bellek şişmesidir. Bu yüzden AI'ın harita kodunda ilk kontrol edilen yer temizlik fonksiyonudur.

### 📝 Video açıklaması (YouTube)

Sprint 1: React + Vite + MapLibre iskeleti. Bileşenler, state, Vite geliştirme sunucusu; MapLibre'nin React dışında yaşaması, `useRef` + `useEffect`, temizlikte `map.remove()`, CSS importu ve kap yüksekliği.
Dal: `lesson-1-done` · İlgili prompt: Ders 1 · "Adım 2 · Kodu üret (Prompt 1b)".
Altlık: OpenFreeMap liberty (anahtarsız, © OpenStreetMap katkıcıları).
Kaynaklar: https://maplibre.org/maplibre-gl-js/docs/ · https://react.dev · https://vite.dev · https://openfreemap.org
