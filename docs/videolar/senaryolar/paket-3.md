# 🎬 Paket 3 · Etkileşim ve öznitelik tablosu

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: Program başlangıcından 1 hafta önce · Yayın: Hafta 2 Pazartesi
> Canlı ders: [Ders 3](../../dersler/ders-3.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] **Kayıt ortamı:** OBS 1920×1080, 30 fps, MKV kayıt (sonra MP4'e remux), mikrofonda Noise Suppression açık
- [ ] **Ekran:** VS Code yazı boyutu 18–20 pt, tarayıcı yakınlaştırması %125, işletim sistemi ve sohbet bildirimleri kapalı
- [ ] **Depo ve dallar:** starter deposunun yerel kopyası; `lesson-2-done`, `lesson-3-step-1`, `lesson-3-step-2`, `lesson-3-step-3`, `lesson-3-done` dalları indirilmiş ve provada çalıştırılmış
- [ ] **Supabase:** yalnızca atölyenin **geliştirme projesi**; kişisel veri yok. 3.2 için bu projede açıklaması `<b>deneme</b>` olan bir test kaydı **kayıttan önce** hazırlanmış (canlı yazılmaz). Anahtarlar ekranda görünmez; görünürse kurguda bulanıklaştırılır ve anahtar yenilenir
- [ ] **Tarayıcı:** F12 konsolu ve Network sekmesi hazır; istek başlıklarında `apikey` değeri bulanık
- [ ] **Excel:** 3.4 için Türkçe bölge ayarlı bir bilgisayarda Excel (ya da LibreOffice Calc) hazır
- [ ] **Excalidraw şemaları** (yalnızca ad ve içerik; dosyaları şema sorumlusu hazırlar):
    - `docs/assets/semalar/paket-3-olaylar.excalidraw` — fare ile harita arasında üç olay oku: `mousemove` ("üstüne geldi"), `mouseleave` ("ayrıldı"), `click` ("tıkladı"); her olay `locations` katmanına bağlı; altta "bileşen kapanınca dinleyiciler kaldırılır" notu
    - `docs/assets/semalar/paket-3-feature-state.excalidraw` — solda "bütün katmanı yeniden çiz" (çok sayıda kalem), sağda "tek nesneye etiket: hover = true" (tek kalem); etiketin `id` ile bulunduğu gösterilir (`promoteId: 'id'`)
    - `docs/assets/semalar/paket-3-popup-panel.excalidraw` — haritada küçük popup (ad · kategori) ve sağda detay paneli (bütün alanlar); ikisini besleyen ortadaki "seçili id" kutusu
    - `docs/assets/semalar/paket-3-sethtml-risk.excalidraw` — veritabanı → metin → popup; üst yol `setHTML`: metnin içindeki kod çalışır (kırmızı); alt yol `setText`/React: metin metin olarak görünür (yeşil)
    - `docs/assets/semalar/paket-3-ifadeler.excalidraw` — Excel formülü benzetmesi: `=EĞER(...)` ↔ `['match', ['get','category'], ...]`; üç kutu: `get` (alanı oku), `in`/`match` (karşılaştır), `all` (hepsi doğru olsun)
    - `docs/assets/semalar/paket-3-filtre-nerede.excalidraw` — iki yol: "haritada filtre" (veri tarayıcıda, anında, yeni istek yok) ve "veritabanında filtre" (yeni istek, yalnız gereken veri iner); altta "az veri / büyük veri" ölçeği; köşede "harita filtresi güvenlik değildir → Ders 7 RLS"
    - `docs/assets/semalar/paket-3-tek-secim.excalidraw` — ortada tek "seçili id" ve "filtre" kutusu; harita ve tablo ikisini de okuyor; oklar: tablo satırı tıkla → id → harita `flyTo`; harita tıkla → id → satır vurgusu
    - `docs/assets/semalar/paket-3-csv-bom.excalidraw` — CSV dosyasının başında küçük görünmez "BOM" etiketi; Excel'in "bu dosya UTF-8" diye okuması; BOM'suz dosyada "Ãœsküdar" gibi bozuk karakter örneği
- [ ] **Eğitmen–asistan 20 dk ön prova:** her videonun sahne akışı birlikte okunur; asistan demo sahnelerini bir kez sessiz oynatır, eğitmen hangi cümlede ekrana geçileceğini işaretler. Sonradan seslendirme yapılacaksa asistan her demo kaydına 3–4 satırlık "burada ne oluyor" notu ekler

---

## 3.1 Click, hover, identify (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici haritanın tıklama ve fare hareketlerine nasıl cevap verdiğini ve hover vurgusunun neden `feature-state` ile yapıldığını açıklayabilir. |
| **Neden önemli (proje dili)** | Kullanıcının "tıklayınca hiçbir şey olmuyor" geri bildirimi, haritanın veriyle konuşmadığı anlamına gelir; etkileşim kabulün ilk maddesidir. |
| **Canlı derste karşılığı** | Ders 3 · Adım 1 (click, hover, popup) · K1, K3 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dallar: `lesson-2-done` (etkileşimsiz hâl) ve `lesson-3-step-1` (etkileşimli hâl)
- [ ] VS Code: harita bileşeni (`MapView.tsx` ya da AI'ın verdiği ad), olay dinleyicilerinin ve temizlik satırlarının olduğu bölüm; karşılaştırma için `sablonlar/frontend/MapView.tsx` ve `sablonlar/frontend/supabaseMvt.ts` (`promoteId` satırı)
- [ ] Tarayıcı: uygulama, Kadıköy zoom 14 civarı
- [ ] Şemalar: `paket-3-olaylar`, `paket-3-feature-state`
- [ ] Gösterilecek prompt: Ders 3 · Ana prompt · Adım 1

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Kullanıcı hikâyesi slaytı | Gereksinim ve neden: belediyenin geri bildirimi; masaüstü CBS'teki Identify aracı |
| 3 | 2:00 | Eğitmen | Şema `paket-3-olaylar` | Kavram: olay ve dinleyici; katmana bağlı tıklama; temizlik |
| 4 | 2:00 | Eğitmen | Şema `paket-3-feature-state` | Kavram: hover vurgusu `feature-state` ile; kimlik (`promoteId`) şartı |
| 5 | 3:00 | Asistan ekranı | Tarayıcı → VS Code | Demo: önce/sonra; dinleyiciler, `setFeatureState`, imleç, temizlik |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Sprint 2'ye hoş geldiniz. Bu videonun sonunda haritanın tıklamaya ve fare hareketine nasıl cevap verdiğini, ve fareyle üzerine gelinen noktanın nasıl vurgulandığını anlayacaksınız. Bu sprintin adı 'kullanıcı etkileşimi'."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi slaytı]**
"İlk sprinti kapattık: harita açılıyor, veri Supabase'den geliyor. Belediyeden gelen ilk geri bildirim çok net: 'Haritada noktaları görüyoruz ama üzerlerine tıklayınca hiçbir şey olmuyor.'

Bu hafta kullanıcımız park ve bahçeler müdürlüğünde çalışıyor. Hikâyesinin ilk parçası şu: haritada bir yeşil alana tıklayıp bilgilerini görmek istiyor. Masaüstü CBS yazılımlarında bunun bir adı var: Identify, yani tanımla aracı. QGIS'te o küçük 'i' simgesi. Bir nesneye tıklarsınız, öznitelikleri açılır. Web haritasında bu araç kendiliğinden gelmez; bizim tarif etmemiz gerekir.

Bu videoda iki kriterle ilgileniyoruz. K1: tıklayınca ad ve kategori görünüyor. K3: fareyle üzerine gelince nesne vurgulanıyor ve imleç el işaretine dönüyor. Popup'ın içeriğini bir sonraki videoda ayrıca konuşacağız."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-3-olaylar`]**
"Haritada kullanıcının yaptığı her hareket bir olaydır. Fare bir noktanın üstüne geldi: bir olay. Noktadan ayrıldı: başka bir olay. Tıkladı: üçüncü olay. Uygulama bu olayları dinler ve her birine ne yapacağını bilir. Koddaki adı 'dinleyici'.

Önemli bir ayrıntı: dinleyiciyi bütün haritaya değil, `locations` katmanına bağlıyoruz. Böylece boş bir yere ya da altlıktaki bir binaya tıklayınca bir şey olmaz; yalnızca bizim yeşil alanlarımız cevap verir. Masaüstünde Identify aracını 'yalnızca seçili katman' moduna almak gibi.

Bir de temizlik. Promptumuzda 'Olay dinleyicilerini bileşen kapanınca kaldır' diye bir satır var. Bu satır bir kabul kriterine bağlı değil; teknik asistanın deneyimiyle eklenmiş önleyici bir gereksinim. Kaldırılmayan dinleyiciler birikir: bir tıklamaya iki popup açılır, uygulama zamanla ağırlaşır. Ders 1'deki `map.remove()` satırını hatırlayın; aynı mantık."

**Sahne 4 · [Eğitmen · Ekran: şema `paket-3-feature-state`]**
"Şimdi hover vurgusu. Fare bir noktanın üstüne geldiğinde o noktanın büyümesini istiyoruz. Bunu yapmanın kaba yolu bütün katmanı yeniden çizmek: soldaki resim, bir sürü kalem aynı anda çalışıyor. Fare her kıpırdadığında bunu yapmak haritayı titretir.

İnce yolu sağda: `feature-state`. Tek bir nesneye küçük bir etiket yapıştırıyoruz: 'şu an fare senin üstünde'. Katmanın stili 'etiketi olan nokta büyük görünsün' diye önceden tarif edilmiş. Fare ayrılınca etiketi söküyoruz. Katman yeniden çizilmiyor, sadece bir nesnenin görünüşü değişiyor.

Bu etiketin yapışması için her nesnenin bir kimliği olmalı. Paket 2'de söylemiştik: bizim kimliklerimiz uzun metin, yani uuid; karonun kendi kimlik alanı yalnızca tam sayı kabul ediyor. Çözüm harita kaynağındaki `promoteId: 'id'` ayarı: 'kimlik olarak id alanını kullan'. Bu ayar yoksa vurgu sessizce çalışmaz. Canlı dersin sık hatalar tablosunda ilk satır budur."

**Sahne 5 · [Asistan ekranı: tarayıcı, önce `lesson-2-done`, sonra `lesson-3-step-1` · Eğitmen anlatır]**
"Asistanın ekranında önce geçen haftanın hâli var. Fareyi noktaların üstünde gezdiriyor: hiçbir şey olmuyor, imleç değişmiyor. Tıklıyor: yine bir şey yok. Belediyenin şikâyeti tam olarak bu.

**[Asistan ekranı: `lesson-3-step-1`, fare noktaların üstünde]** Şimdi Adım 1'in sonundaki dal. Fare bir noktaya geliyor: nokta büyüyor, imleç el oluyor. Ayrılınca eski hâline dönüyor. K3 tamam. Tıklıyor: küçük bir pencere açılıyor, parkın adı ve kategorisi. Bildiğimiz bir parka tıklıyoruz; adı doğru mu, haritada doğru yerde mi? Evet. K1 tamam.

**[Asistan ekranı: VS Code, harita bileşeni · olay dinleyicileri]** Koda kısaca bakalım; yazmıyoruz, okuyoruz. Asistan üç bloğu işaretliyor: `mousemove`, `mouseleave` ve `click`. Üçünün yanında da 'locations' yazıyor; dinleyiciler katmana bağlı. `mousemove` içinde `setFeatureState` ile etiket yapıştırılıyor ve imleç 'pointer', yani el yapılıyor. `mouseleave` içinde etiket sökülüyor.

**[Asistan ekranı: `supabaseMvt.ts`, `promoteId: 'id'` satırı]** Kimlik ayarı burada.

**[Asistan ekranı: temizlik bölümü]** Ve en altta temizlik. Kodun her satırını anlamanız gerekmiyor; emin değilseniz AI'a 'Bu adımda olay dinleyicileri nerede kaldırılıyor?' diye sorabilirsiniz. Ekranınızdaki kod buradakinden farklı görünebilir; AI her seferinde biraz farklı yazar. Sonuç aynıysa, yani vurgu, imleç ve tıklama çalışıyorsa sorun yok. Teknik kontrol listesindeki 'Olay dinleyicileri temizleniyor mu?' maddesi bu."

**Sahne 6 · [Eğitmen]**
"Canlı derste bu adımı nasıl denetleyeceğinizi de söyleyeyim. Promptun sonuna 'Şimdilik KOD YAZMA, önce planı açıkla' ekleyeceğiz. Planda üç şey arayın: tıklama ve hover nasıl yapılacak, hangi dosyalara dokunulacak, kapsam dışı bir şey var mı? Yeni bir paket, veritabanı değişikliği ya da bir düzenleme formu görürseniz 'bunu plandan çıkar' deyin. Bu hafta kullanıcı veriyi yalnızca görüyor; düzenlemek başka bir sprintin işi.

Özetle: olayları katmana bağlıyoruz, vurguyu etiketle yapıyoruz, işimiz bitince dinleyicileri kaldırıyoruz. Kontrol sorumuz: **Hover neden `feature-state` ile?** Sıradaki videoda tıklayınca açılan pencerenin içine ne yazdığımızı ve bunun neden bir güvenlik konusu olduğunu konuşacağız."

### ✅ Kontrol sorusu

**Hover neden `feature-state` ile?**

**Beklenen cevap:** `feature-state` katmanı yeniden çizmeden yalnızca tek bir nesneye "vurgulu" etiketi koyar; harita titremez ve hızlı kalır. Bunun için her nesnenin bir kimliği olmalı; uuid kullandığımız için kaynağa `promoteId: 'id'` verilir.

### 📝 Video açıklaması (YouTube)

Haritada tıklama, hover ve identify: olay dinleyicileri, `feature-state` ile vurgulama ve dinleyicilerin temizlenmesi.
Dallar: `lesson-2-done`, `lesson-3-step-1` · İlgili prompt: Ders 3 · Ana prompt · Adım 1
MapLibre GL JS API: https://maplibre.org/maplibre-gl-js/docs/API/
MapLibre stil ifadeleri (`feature-state`): https://maplibre.org/maplibre-style-spec/expressions/

---

## 3.2 Popup ve detay paneli (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici popup ile detay panelinin görev farkını ve veriden gelen metnin neden `setHTML` ile yazılmaması gerektiğini açıklayabilir. |
| **Neden önemli (proje dili)** | Veritabanındaki metin bir gün kötü niyetli bir kod taşıyabilir; ekrana yazarken onu kod gibi çalıştırmamak bir güvenlik gereksinimidir. |
| **Canlı derste karşılığı** | Ders 3 · Adım 1 (popup ve detay paneli) · K1, K2 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-3-step-1`
- [ ] Geliştirme projesinde açıklaması `<b>deneme</b>` olan test kaydı (Paket hazırlığında oluşturuldu); haritada konumu not edilmiş
- [ ] VS Code: popup'ın yazıldığı satır (`setDOMContent` ve `textContent`), detay paneli bileşeni; karşılaştırma için `sablonlar/frontend/MapView.tsx`
- [ ] Şemalar: `paket-3-popup-panel`, `paket-3-sethtml-risk`
- [ ] Gösterilecek prompt: Ders 3 · Ana prompt · Adım 1 (`setHTML` ile DEĞİL satırı vurgulu)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Kamera | Neden: kısa bilgi ve tam kayıt ayrı ihtiyaçlar; sahadan kalabalık bilgi balonu |
| 3 | 2:00 | Eğitmen | Şema `paket-3-popup-panel` | Kavram: popup = özet, panel = tam kayıt; ikisini seçili kimlik besler |
| 4 | 2:30 | Eğitmen | Şema `paket-3-sethtml-risk` | Kavram: veriden gelen metin kod gibi çalışmamalı |
| 5 | 2:30 | Asistan ekranı | Tarayıcı → VS Code | Demo: popup ve panel; test kaydında `<b>` düz metin; `setText` satırı |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda tıklayınca açılan küçük pencereyle sağdaki detay panelinin farkını ve bu pencerelere metin yazarken neden dikkatli olmamız gerektiğini bileceksiniz."

**Sahne 2 · [Eğitmen]**
"Park ve bahçeler müdürlüğündeki kullanıcımız bir parka tıkladığında iki şey istiyor. Önce hızlıca 'bu hangi park' sorusunun cevabı: adı ve kategorisi. Sonra, vatandaşa cevap yazacaksa, kaydın tamamı: açıklama, kayıt tarihi, diğer bilgiler. Bunlar iki ayrı ihtiyaç.

Sahadan tanıdık bir durum: bir projede bütün öznitelikleri tıklama penceresine koymuştuk. Yirmi alanlı bir balon haritanın yarısını kapattı, kullanıcı balonu kapatmadan komşu nesneyi göremedi. Kabul toplantısında ilk istek 'bunu sadeleştirin' oldu. Bu yüzden bu hafta işi baştan ikiye ayırıyoruz: popup kısa, panel ayrıntılı. Kriterlerimiz K1 ve K2.

Bu ayrımı AI kendiliğinden yapmaz. 'Tıklayınca bilgileri göster' derseniz büyük ihtimalle her şeyi tek pencereye doldurur. Promptta popup için 'ad ve kategori', panel için 'tüm alanlar' diye ayrı ayrı yazmamız bundan. Şartnamede belirsiz bıraktığınız her şeyi yüklenici kendi bildiği gibi yapar; AI da öyle."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-3-popup-panel`]**
"Şemada solda haritanın üstünde küçük bir popup: yalnızca ad ve kategori. Sağda detay paneli: kaydın bütün alanları. Ortada ikisini besleyen bir kutu var: 'seçili kimlik'.

Kullanıcı bir noktaya tıkladığında uygulama o nesnenin kimliğini hatırlar. Popup bu bilgiyi hemen gösterir. Panel ise aynı kimlikle kaydın tamamını okur. Hatırlayın, harita karoları hafiftir; içlerinde yalnızca kimlik, ad ve kategori var. Bu yüzden AI'ın planında 'panel için kaydın tamamını id ile Supabase'den okuyacağım' gibi bir cümle görmek normaldir. Bu bir okuma işlemidir; veritabanında hiçbir şey değiştirmez. Planda 'yeni tablo' ya da 'yeni sütun' görürseniz durun: bu adımda veritabanına yazılmaz.

Bu 'seçili kimlik' kutusunu aklınızda tutun. Bu paketin son videosunda tablo da aynı kutudan okuyacak."

**Sahne 4 · [Eğitmen · Ekran: şema `paket-3-sethtml-risk`]**
"Şimdi bu videonun asıl konusu. Popup'a yazdığımız metin nereden geliyor? Veritabanından. Bugün o veriyi biz yükledik. Ama Ders 7'den sonra kullanıcılar kendi kayıtlarını ekleyebilecek. Birisi bir parkın açıklamasına metin yerine küçük bir kod parçası yazarsa ne olur?

Şemanın üst yolunda bu metin `setHTML` adlı yöntemle ekrana yazılıyor. `setHTML`, metnin içindeki her şeyi sayfanın bir parçası olarak yorumlar. Metnin içine gizlenmiş bir kod varsa, o kod haritayı açan herkesin tarayıcısında çalışır. Bu, web güvenliğinin en bilinen açıklarından biridir.

Alt yolda aynı metin `setText` ile ya da bir React bileşeniyle yazılıyor. Bu yöntemler metni sadece metin olarak gösterir; içinde ne olursa olsun çalıştırmaz. Bu haftanın ilkesi: **veriden gelen metin kod gibi çalışmamalı.**

Bu, MCP güvenliğinde konuştuğumuz prompt injection'ın kardeşidir. Orada verideki metin AI'a talimat gibi görünüyordu; burada tarayıcıya kod gibi görünüyor. İkisinde de kural aynı: veriye talimat muamelesi yapılmaz. Promptumuzda 'içeriği setHTML ile DEĞİL, setText ya da React bileşeniyle yaz' satırı bu yüzden var. AI'ın kodunda `setHTML` ya da `dangerouslySetInnerHTML` görürseniz, bu bir kırmızı bayrak; teknik asistana sorun."

**Sahne 5 · [Asistan ekranı: tarayıcı, `lesson-3-step-1` · Eğitmen anlatır]**
"Asistanın ekranında Adım 1'in sonu. Bir parka tıklıyor: popup'ta ad ve kategori; sağdaki panelde açıklama, kayıt tarihi ve diğer alanlar. Alanlar boş değil, 'undefined' yazmıyor. K2 tamam.

**[Asistan ekranı: test kaydına tıklama]** Şimdi bir test. Geliştirme projesinde, kayıttan önce, bir kaydın açıklamasına bilerek `<b>deneme</b>` yazdık. Bu, metni kalın yapmaya yarayan zararsız bir etiket. Tıklıyoruz: panelde `<b>deneme</b>` aynen, köşeli parantezleriyle görünüyor. İlk bakışta hata gibi duruyor, ama tam tersine doğru davranış. Uygulama veriden gelen etiketi yorumlamadı, sadece gösterdi. Zararsız bir etiket yorumlanmıyorsa zararlı bir kod da çalışmaz. Canlı dersin sık hatalar tablosunda bu satırın çözümü 'doğru' diye yazılı.

**[Asistan ekranı: VS Code, popup satırı ve panel bileşeni]** Kodda popup içeriği küçük bir kutu olarak kuruluyor ve ad ile kategori `textContent` ile, yani düz metin olarak yazılıyor; popup'a `setDOMContent` ile veriliyor. Bu, `setText` ile aynı derecede güvenli; `setHTML` yok. Panel bir React bileşeni ve alanları normal metin olarak basıyor; `dangerouslySetInnerHTML` yok. Teknik kontrol listesindeki ilk madde bu."

**Sahne 6 · [Eğitmen]**
"Bir soru gelebilir: 'Peki popup'ta adı kalın yazmak istersem?' Biçimlendirme isteniyorsa bunun güvenli yolu React bileşenidir: adı kalın gösteren kalıbı biz tanımlarız, veri yalnızca içine metin olarak yerleşir. Biçimi kod belirler, veri değil. Canlı derste AI 'kalın yazı için setHTML kullanalım' derse cevabınız bu cümle olsun.

Bir de panelin dolu olup olmadığını nasıl denetleyeceğiniz: kod okumadan, birkaç farklı parka tıklayın. Alanlardan biri sürekli boş geliyorsa, 'undefined' ya da 'null' yazıyorsa, kriter karşılanmamıştır. Bunu AI'a hatayı aldığınız parkın adıyla birlikte verin.

Özetle: popup kısa, panel tam; ikisi aynı seçili kimlikten beslenir; veriden gelen metin her zaman metin olarak yazılır. Kontrol sorumuz: **`setHTML`'in riski ne?** Sıradaki videoda kullanıcıya haritayı süzme imkânı veriyoruz: arama ve kategori filtresi."

### ✅ Kontrol sorusu

**`setHTML`'in riski ne?**

**Beklenen cevap:** `setHTML` veriden gelen metni sayfanın bir parçası olarak yorumlar; metnin içine kötü niyetli bir kod gizlenmişse haritayı açan herkesin tarayıcısında çalışır. Bu yüzden popup ve panel içeriği `setText` ya da React bileşeniyle, yani metin olarak yazılır.

### 📝 Video açıklaması (YouTube)

Popup ve detay paneli: kısa özet ile tam kaydın ayrılması, seçili kimlik ve veriden gelen metnin neden `setHTML` ile yazılmadığı.
Dal: `lesson-3-step-1` · İlgili prompt: Ders 3 · Ana prompt · Adım 1
MapLibre GL JS API (Popup): https://maplibre.org/maplibre-gl-js/docs/API/
React dokümantasyonu: https://react.dev

---

## 3.3 Filtreleme ve MapLibre ifadeleri (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici bir MapLibre filtre ifadesini okuyabilir ve filtrenin haritada mı veritabanında mı yapılacağına veri miktarına göre karar verebilir. |
| **Neden önemli (proje dili)** | Filtre kullanıcıya göre ya anında ya da kısa bir beklemeyle çalışır; hangisinin seçileceği bir mimari karardır ve kullanıcı farkı hisseder. |
| **Canlı derste karşılığı** | Ders 3 · Adım 2 (arama ve filtre) · K4, K5 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-3-step-2`
- [ ] Tarayıcı: uygulama; Network sekmesi açık, filtre `locations_mvt`; arama için Türkçe harfli bir park adı önceden seçilmiş (ör. adında "Ç", "İ" ya da "ı" geçen bir kayıt)
- [ ] VS Code: `setFilter` çağrısının ve filtre ifadesinin olduğu satırlar, debounce (300 ms) satırı
- [ ] Şemalar: `paket-3-ifadeler`, `paket-3-filtre-nerede`
- [ ] Gösterilecek prompt: Ders 3 · Adım 2 · Arama ve filtre

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Kullanıcı hikâyesi slaytı | Gereksinim ve neden: ara ve süz; K4, K5 |
| 3 | 2:30 | Eğitmen | Şema `paket-3-ifadeler` | Kavram: ifade = operatör + argümanlar; `get`, `match`, `in`, `all` |
| 4 | 2:30 | Eğitmen | Şema `paket-3-filtre-nerede` | Kavram: filtre haritada mı, veritabanında mı; kullanıcı farkı |
| 5 | 1:30 | Eğitmen | Kamera → Adım 2 prompt slaytı | Kavram: arama; 300 ms bekleme ve Türkçe harf kuralı |
| 6 | 2:30 | Asistan ekranı | Tarayıcı + Network → VS Code | Demo: kategori kutuları, Türkçe harfle arama, istek yok; ifadeyi okumak |
| 7 | 1:00 | Eğitmen | Kamera | Kapanış, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda haritadaki bir filtre kuralını okuyabilecek ve 'bu filtre haritada mı yapılmalı, veritabanında mı?' sorusuna gerekçeli bir cevap verebileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi slaytı]**
"Kullanıcımızın hikâyesinin ikinci parçası: adına göre aramak ve kategoriye göre süzmek. Vatandaş 'Şu parkın bilgisini alabilir miyim?' diye aradığında onlarca nokta arasında göz gezdirmek yerine adını yazmak istiyor. Aylık raporda yalnızca oyun alanlarına bakmak istiyor.

İki kriterimiz var. K4: arama kutusu ada göre süzüyor ve Türkçe harflerde şaşırmıyor; 'çamlık' ile 'ÇAMLIK' aynı sonucu veriyor. K5: kategori kutuları haritayı ve tabloyu birlikte süzüyor. Tablo bu paketin son videosunda gelecek; bugün harita tarafını konuşuyoruz, ama K5'in 'birlikte' kelimesini unutmayın."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-3-ifadeler`]**
"MapLibre'de filtreler 'ifade' denen küçük kurallarla yazılır. Görünüşü ilk anda yabancı gelebilir: köşeli parantezler, tırnaklar. Ama mantığı Excel formülüyle aynı. Excel'de `=EĞER(...)` yazdığınızda önce işlemin adı gelir, sonra argümanları. MapLibre ifadesinde de ilk kelime işlemin adı, gerisi argümanlar.

Dört işlemi tanımanız yeterli. `get`: 'bu nesnenin şu alanını oku', örneğin kategori. `in`: 'bu değer şu listede var mı?' Örneğin 'bu kimlik aramaya uyanlar listesinde mi?' `match`: 'değer şuysa bunu, buysa şunu yap'; kategori kutularında 'kapatılan kategorilerdense çizme' demek için de kullanılır. Paket 2'de noktaları kategoriye göre renklendirirken bunu zaten kullandık: park yeşil, koru koyu yeşil, diğerleri turuncu. `all`: 'bu koşulların hepsi doğru olsun'. Arama ve kategori filtresi birlikte çalışacaksa ikisi bir `all` içinde birleşir.

Uygulama bu ifadeyi `setFilter` ile katmana verir: 'yalnızca bu kurala uyanları çiz'. Kodu ezberlemenize gerek yok; AI'ın kodunda bu dört kelimeyi gördüğünüzde kuralı sesli okuyabiliyorsanız yeter: 'kategorisi işaretli listede olan ve adında aranan kelime geçenler'."

**Sahne 4 · [Eğitmen · Ekran: şema `paket-3-filtre-nerede`]**
"Şimdi bir mimari karar. Filtre nerede yapılmalı? İki yol var.

Birincisi haritada. Veri karolarla zaten tarayıcıya geldi; filtre sadece hangilerinin çizileceğine karar verir. Kullanıcı bir kutuyu kapattığı anda noktalar kaybolur, sunucuya yeni istek gitmez. Bizim gibi yüz kaydı bile bulmayan bir katmanda (79 yeşil alan) doğru seçim bu.

İkincisi veritabanında. Filtre, MVT fonksiyonuna ya da tablo sorgusuna bir koşul olarak gider; sunucu yalnızca kurala uyan kayıtları gönderir. Her değişiklikte yeni bir istek gider, kullanıcı kısa bir bekleme hisseder. Ama yüz binlerce kayıtta tarayıcıya gereksiz veri inmez. Büyük veride doğru seçim bu.

Kullanıcı farkı nasıl görür? Haritada filtre anında tepki verir; veritabanında filtre kısa bir yüklenme anı yaşatır ama ağır veride uygulamayı ayakta tutar.

İki uyarı. Birincisi: haritadaki filtre bir güvenlik önlemi değildir. Veri tarayıcıya inmiştir, sadece çizilmez. 'Bu kaydı yalnızca yetkilisi görsün' gibi bir kuralın yeri veritabanıdır; Ders 7'de RLS ile kuracağız. İkincisi: tablo veriyi sayfa sayfa veritabanından çekecek. Haritadaki filtre ile tablodaki filtre aynı kuraldan beslenmezse ekranda iki farklı sayı görürsünüz. K5'in 'birlikte' kelimesi bunu yakalamak için orada."

**Sahne 5 · [Eğitmen · Ekran: Ders 3 · Adım 2 prompt slaytı]**
"Aramada iki önleyici gereksinim var. Birincisi '300 ms bekle'. Kullanıcı 'Moda' yazarken her harfte filtre yeniden kurulursa harita titrer, veritabanı kullanıyorsak her tuşta bir sorgu gider. Bunun yerine yazım bitene kadar kısa bir süre bekliyoruz. Bu tekniğin adı debounce. Asansörün kapısının, son kişi binene kadar biraz beklemesi gibi.

İkincisi Türkçe harfler. Bilgisayarların standart küçük harfe çevirme kuralı İngilizce'ye göredir: büyük I'yı noktalı i'ye çevirir. Türkçede büyük I'nın küçüğü ı, büyük İ'nin küçüğü i'dir. Bu kural söylenmezse 'ÇAMLIK' araması 'çamlık' kaydını bulamayabilir. Promptta 'Türkçe büyük/küçük harf farkını göz önünde tut' satırı bu yüzden var. Çözümün ayrıntısını asistan seçer; bizim işimiz testte iki yazımı da denemek. Kabul testinde yalnızca kolay bir adı değil, içinde I, ı, İ ya da i geçen bir adı seçin. Hata en çok orada saklanır; sahada da sorun hep test edilmeyen kayıtta çıkar."

**Sahne 6 · [Asistan ekranı: tarayıcı, `lesson-3-step-2`, Network açık · Eğitmen anlatır]**
"Asistanın ekranında Adım 2'nin sonu. Katman panelinde kategori kutuları var. 'Park' kutusunu kapatıyor: parklar haritadan anında kayboluyor, geriye bahçe, koru ve oyun alanları kalıyor. Network sekmesine bakın: yeni bir `locations_mvt` isteği yok. Filtre haritada yapıldı.

**[Asistan ekranı: arama kutusu]** Şimdi arama. Asistan önceden seçtiğimiz parkın adını küçük harfle yazıyor; yazarken harita titremiyor, kısa bir beklemeden sonra yalnızca o park kalıyor. Aramayı silip aynı adı büyük harflerle yazıyor: sonuç aynı. K4 tamam.

**[Asistan ekranı: VS Code, `setFilter` satırı ve ifade]** Koda bakalım. Asistan `setFilter` satırını gösteriyor. İfadeyi sesli okuyoruz: en dışta `all`, yani iki koşul birden. İlkinde `match` ve `get category`: kategori kapatılanlar arasındaysa çizme, değilse çiz. İkincisinde `in` ve `get id`: kimlik, aramaya uyan kimlikler listesinde mi. Arama Türkçe harf kuralıyla önce bu listeyi süzüyor, harita yalnızca listeyi okuyor. Okuyabildik; kod yazmadık.

Filtreden sonra harita bomboş kalırsa ne olur? Çoğu zaman ifadede bir yazım hatası vardır ve tarayıcı konsolunda kırmızı bir mesaj çıkar. Canlı derste o mesajı olduğu gibi kopyalayıp AI'a vereceğiz: hatanın tam metni, ne yaptık, ne bekliyorduk. 'Çalışmıyor' demek yerine bu üç bilgi, düzeltmeyi dakikalarca kısaltır.

**[Asistan ekranı: 300 ms satırı]** Bekleme süresi de burada. Teknik kontrol listesindeki 'Arama her tuşta sorgu atıyor mu?' sorusunun cevabı: hayır."

**Sahne 7 · [Eğitmen]**
"Özetle: ifade bir işlem adı ve argümanlardır; az veride filtre haritada, büyük veride veritabanında; haritadaki filtre güvenlik değildir. Kontrol sorumuz iki parçalı: **Filtre haritada mı, veritabanında mı? Kullanıcı farkı nasıl görür?** Sıradaki videoda aynı veriyi tablo olarak göreceğiz ve harita ile tabloyu birbirine bağlayacağız."

### ✅ Kontrol sorusu

**Filtre haritada mı, veritabanında mı? Kullanıcı farkı nasıl görür?**

**Beklenen cevap:** Az veride haritada (`setFilter`): veri zaten tarayıcıda, filtre anında çalışır, yeni istek gitmez. Büyük veride veritabanında (MVT fonksiyonu ya da tablo sorgusu): her değişiklikte yeni istek gider, kullanıcı kısa bir bekleme görür ama gereksiz veri inmez. Haritadaki filtre güvenlik önlemi değildir; gizlilik kuralı veritabanında (RLS) kurulur.

### 📝 Video açıklaması (YouTube)

MapLibre filtre ifadeleri (`get`, `match`, `in`, `all`) ve `setFilter`; filtre haritada mı, veritabanında mı; 300 ms debounce ve Türkçe harflerle arama.
Dal: `lesson-3-step-2` · İlgili prompt: Ders 3 · Adım 2 · Arama ve filtre
MapLibre stil ifadeleri: https://maplibre.org/maplibre-style-spec/expressions/
MapLibre GL JS API: https://maplibre.org/maplibre-gl-js/docs/API/

---

## 3.4 Öznitelik tablosu ve CSV (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici harita ile tablonun aynı seçimi nasıl paylaştığını açıklayabilir ve CSV'nin Excel'de Türkçe karakterlerle doğru açıldığını kendisi test edebilir. |
| **Neden önemli (proje dili)** | Harita ve tablo farklı şey gösterirse kullanıcı ikisine de güvenmez; "Excel'e aktarılabilir" maddesi son kullanıcının bilgisayarında denenmeden kabul edilmez. |
| **Canlı derste karşılığı** | Ders 3 · Adım 3 (öznitelik tablosu) ve Adım 4 (CSV) · K5, K6, K7, K8 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dallar: `lesson-3-step-3` (tablo) ve `lesson-3-done` (CSV dahil)
- [ ] Tarayıcı: uygulama, tablo kapalı başlıyor; bir kategori önceden seçilmiş olarak not edilmiş (satır sayısı değişimini göstermek için)
- [ ] VS Code: seçili kimliğin tutulduğu tek state satırı; CSV düğmesinin BOM satırı
- [ ] Excel (Türkçe bölge ayarlı) ve İndirilenler klasörü; eski CSV dosyaları silinmiş
- [ ] Şemalar: `paket-3-tek-secim`, `paket-3-csv-bom`
- [ ] Gösterilecek promptlar: Ders 3 · Adım 3 · Öznitelik tablosu; Adım 4 · CSV

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 1:30 | Eğitmen | Kamera | Gereksinim ve neden; sahadan "Tablo teslim edildi" vakası |
| 3 | 2:30 | Eğitmen | Şema `paket-3-tek-secim` | Kavram: tek seçim, tek filtre; harita ve tablo aynı kimliği okur |
| 4 | 2:00 | Eğitmen | Kamera → Adım 3 prompt slaytı | Kavram: sayfalama (50 satır), sıralama, filtrenin tabloya ulaşması |
| 5 | 1:30 | Eğitmen | Şema `paket-3-csv-bom` | Kavram: CSV, filtrelenmiş bütün satırlar, UTF-8 BOM |
| 6 | 3:00 | Asistan ekranı | Tarayıcı → Excel → VS Code | Demo: tablo, sıralama, iki yönlü seçim, filtre sayıları, CSV'yi Excel'de açmak |
| 7 | 1:00 | Eğitmen | Kamera | Kapanış, kontrol sorusu, canlı ders habercisi |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Bu videonun sonunda harita ile tablonun neden her zaman aynı şeyi gösterdiğini açıklayabilecek ve bir CSV dosyasını kabul testinden kendiniz geçirebileceksiniz. Bu paketin son ve belki de en 'proje yöneticisi' videosu."

**Sahne 2 · [Eğitmen]**
"Kullanıcı hikâyemizin son parçası: aynı listeyi tablo olarak görmek ve Excel'e almak, böylece aylık raporlara haritayla tablo arasında gidip gelmeden cevap vermek.

Size bir vaka anlatayım. Bir büyükşehir belediyesinin envanter uygulamasında şartnamede 'Öznitelik tablosu Excel'e aktarılabilmelidir' yazıyordu. Kabul toplantısında düğmeye basıldı, dosya indi, madde onaylandı. Bir hafta sonra müdürlükten telefon geldi: Excel'de 'Şişli', 'Üsküdar', 'Ağaç' gibi bütün Türkçe karakterler anlamsız işaretlere dönmüştü. Kabul testini son kullanıcı değil, yüklenici kendi bilgisayarında yapmıştı. Düzeltme yeni bir sürüm ve ek bir kabul turu demekti. 'Dışa aktarılabilir' yetmez; kabul kriterine 'Excel'de Türkçe karakterlerle doğru açılıyor' yazılır. Bizim K8 kriterimiz tam olarak bu."

**Sahne 3 · [Eğitmen · Ekran: şema `paket-3-tek-secim`]**
"Şemanın ortasında iki kutu var: 'seçili kimlik' ve 'filtre'. Önceki videolardan tanıyorsunuz. Harita da tablo da bu iki kutudan okur. Kendi ayrı kopyalarını tutmazlar.

Akışı takip edelim. Kullanıcı tabloda bir satıra tıklar: seçili kimlik değişir. Harita bu değişikliği görür ve o noktaya uçar; bunun adı `flyTo`. Kullanıcı haritada başka bir noktaya tıklar: seçili kimlik yine değişir, tablo bunu görür ve o satırı vurgular. Kimse kimseye haber vermiyor; ikisi de aynı kutuya bakıyor.

Neden bu kadar önemli? Çünkü iki ayrı kopya er geç birbirini tutmaz. Paket 2'de veritabanı için söylediğimizi hatırlayın: aynı verinin iki kopyası, birbirini tutmayan iki kopya demektir. Arayüz için de aynısı geçerli. Kâğıt paftayla tablo listesinin ayrı ayrı güncellendiği projeleri hatırlayın: bir yerde silinen kayıt öbüründe yaşamaya devam ederdi.

Filtre de aynı mantıkla çalışır. Kullanıcı bir kategoriyi kapattığında hem haritadaki nokta sayısı hem tablodaki satır sayısı azalmalıdır. Sayılar birlikte değişmiyorsa K5 karşılanmamıştır; bu, canlı derste kod okumadan yakalayabileceğiniz bir hata."

**Sahne 4 · [Eğitmen · Ekran: Ders 3 · Adım 3 prompt slaytı]**
"Promptta tablo için üç gereksinim daha var.

'Veriyi Supabase'den sayfalı çek, 50 satır.' Tablo bütün kayıtları bir kerede indirmez; her sayfada 50 satır gelir. Paket 2'deki karo mantığının tablodaki karşılığı bu: yalnızca gösterdiğin kadarını iste.

'Sütun başlığına tıklayınca sıralasın.' Ada göre, kategoriye göre, açıklamaya göre. Masaüstü CBS'teki öznitelik tablosundan beklediğimiz davranış.

'Haritadaki filtre tabloya da uygulansın.' K5'in tablo tarafı bu satır.

Planı onaylamadan önce iki soru sorun: tablo veriyi nereden alıyor, haritayla aynı kaynaktan mı? Filtre tabloya nasıl ulaşıyor? Plan veritabanında yeni bir tablo ya da sütun öneriyorsa durun; bu adımda veritabanına yazılmaz."

**Sahne 5 · [Eğitmen · Ekran: şema `paket-3-csv-bom`]**
"Son olarak CSV. CSV, sütunları ayırıcıyla bölünmüş düz bir metin dosyasıdır; Excel onu tablo olarak açar. İki kuralımız var.

Birincisi: CSV, ekrandaki sayfayı değil, filtrelenmiş **bütün** satırları içerir. Tablo sayfada 50 satır gösterse bile filtre 79 kaydın hepsini bırakıyorsa dosyada 79 satır olmalı. K8'in 'satır sayısı filtreyle aynı' kısmı bu.

İkincisi: dosyanın başında küçük, görünmez bir işaret olmalı: UTF-8 BOM. Excel'e 'bu dosya UTF-8 kodlamasında, Türkçe karakterleri buna göre oku' der. Bu işaret yoksa Excel dosyayı başka bir kodlamayla açar ve 'Üsküdar' şemadaki gibi anlamsız işaretlere döner. Promptta 'dosyanın başına UTF-8 BOM ekle' satırı vakadaki o telefonu önlemek için var."

**Sahne 6 · [Asistan ekranı: tarayıcı, `lesson-3-step-3` ve `lesson-3-done` · Eğitmen anlatır]**
"Asistanın ekranında tablo kapalı. Açıyor: haritanın altında 50 satırlık bir sayfa. Ad sütununun başlığına tıklıyor: sıra değişiyor. Sonraki sayfaya geçiyor. K6 tamam.

**[Asistan ekranı: tabloda satıra tıklama → harita uçuyor]** Bir satıra tıklıyor: harita o parka uçuyor ve nokta vurgulanıyor. **[Asistan ekranı: haritada başka noktaya tıklama → satır vurgusu]** Şimdi tersini yapıyor: haritada başka bir parka tıklıyor, tabloda o satır vurgulanıyor. K7 tamam.

**[Asistan ekranı: kategori kutusunu kapatma]** Bir kategoriyi kapatıyor. Haritadaki noktalar azalıyor, tablo başlığındaki kayıt sayısı da azalıyor. İki sayı birlikte değişti. K5 tamam.

**[Asistan ekranı: CSV düğmesi → Excel'de açma]** Şimdi CSV. Düğmeye basıyor, dosya iniyor. Excel'de açıyor. Türkçe harflere bakın: ğ, ş, ı, İ, ö, ü, ç yerli yerinde. Satır sayısı ekrandaki filtreyle aynı. K8 tamam. Bir not: Türkçe bölge ayarlı bazı bilgisayarlarda Excel, ayırıcı farklı olduğu için bütün sütunları tek sütunda toplayabilir. Görürseniz teknik asistana söyleyin; bu Türkçe karakter sorunundan farklı bir sorundur ve aynı şekilde son kullanıcının bilgisayarında denenerek yakalanır.

**[Asistan ekranı: VS Code, seçili kimlik state'i ve BOM satırı]** Koda iki bakış. Seçili kimlik tek bir yerde tutuluyor; harita da tablo da onu okuyor. CSV kodunun başında BOM ekleyen satır var. Teknik kontrol listesindeki 'Seçim tek bir state'te mi tutuluyor?' sorusunun cevabı evet.

Son olarak AI'a dersin her adımının sonunda sorduğumuz soruyu soruyoruz: 'Bu adımda hangi dosyaları oluşturdun ya da değiştirdin? İstemediğim bir paket ya da özellik ekledin mi?' Cevapta kapsam dışı bir şey yoksa adımı kabul edip commit ediyoruz."

**Sahne 7 · [Eğitmen]**
"Özetle: tek seçim, tek filtre, iki görünüm; ve kabul testi son kullanıcının bilgisayarında yapılır. Kontrol sorumuz: **Tablo ve harita nasıl senkron olur?** Salı günkü canlı derste bu dört videonun hepsini kendi projenizde uygulayacaksınız. Dersin sonunda CSV'yi kendi Excel'inizde açacak ve K8'i kendi gözünüzle onaylayacaksınız."

### ✅ Kontrol sorusu

**Tablo ve harita nasıl senkron olur?**

**Beklenen cevap:** Seçili nesnenin kimliği (ve filtre) tek bir yerde, tek bir state'te tutulur; harita da tablo da oradan okur. Tabloda satıra tıklanınca kimlik değişir ve harita `flyTo` ile oraya gider; haritada tıklanınca aynı kimlik değişir ve tablo o satırı vurgular. İkisi ayrı kopya tutmadığı için asla farklı şey göstermez.

### 📝 Video açıklaması (YouTube)

Öznitelik tablosu: sayfalama, sıralama, harita ile tek seçim state'i üzerinden senkron; filtrelenmiş verinin UTF-8 BOM'lu CSV olarak Excel'de doğru açılması.
Dallar: `lesson-3-step-3`, `lesson-3-done` · İlgili promptlar: Ders 3 · Adım 3 · Öznitelik tablosu; Adım 4 · CSV
Supabase JavaScript istemcisi: https://supabase.com/docs/reference/javascript
MapLibre GL JS API (`flyTo`): https://maplibre.org/maplibre-gl-js/docs/API/
React dokümantasyonu: https://react.dev
