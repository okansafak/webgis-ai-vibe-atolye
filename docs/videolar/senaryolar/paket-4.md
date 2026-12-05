# 🎬 Paket 4 · Dashboard ve Turf.js

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: 1 hafta önce · Yayın: Hafta 2 Pazartesi
> Canlı ders: [Ders 4](../../dersler/ders-4.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] **Kayıt ortamı:** OBS 1920×1080, 30 fps, MKV kayıt; mikrofonda Noise Suppression açık
- [ ] VS Code yazı boyutu 18–20 pt, tarayıcı yakınlaştırması %125, işletim sistemi ve sohbet bildirimleri kapalı
- [ ] **Demo projesi:** Kadıköy Kent Platformu deposu; dallar `lesson-4-step-1`, `lesson-4-step-2`, `lesson-4-step-3`, `lesson-4-step-4`, `lesson-4-done` yerelde hazır ve `npm run dev` ile açılıyor
- [ ] **Supabase:** Yalnızca geliştirme projesi (MCP de buna bağlı). `events` tablosu dolu (Marmara, son 5 yıl, M ≥ 2,5). `.env` dosyası ve Project Settings → API ekranı kayıtta hiç açılmaz; görünürse kurguda bulanıklaştırılır ve anahtar yenilenir
- [ ] Referans SQL: `sablonlar/sql/02_mvt_fonksiyonlari.sql` içindeki `event_stats`, `events_by_month`, `events_within` geliştirme projesinde kurulu
- [ ] **Excalidraw şemaları** (yalnızca ad ve içerik; çizimi eğitmen ya da asistan hazırlar):
    - `docs/assets/semalar/paket-4-kpi-akisi.excalidraw`: Filtre kutusu → aynı `min_mag` değeri iki yere gider: KPI kartları ve grafik (deprem katmanı haritaya Ders 5'te gelir; kesikli üçüncü ok). Yanında "tek filtre, tek gerçek" notu
    - `docs/assets/semalar/paket-4-saymak-nerede.excalidraw`: Solda "10.000 satırı indir, tarayıcıda say" (kalın ok), sağda "veritabanında say, 3 sayı gönder" (ince ok)
    - `docs/assets/semalar/paket-4-gruplama.excalidraw`: Deprem listesi → `date_trunc('month')` huni → "ay + sayı" tablosu → çubuk grafik
    - `docs/assets/semalar/paket-4-buffer-birim.excalidraw`: Aynı nokta etrafında iki daire: "500 m = birkaç sokak" ve "500 km = Ankara'yı bile içine alır"; ortada `units: 'meters'`
    - `docs/assets/semalar/paket-4-analiz-katmani.excalidraw`: Altta pafta (gerçek veri: `events`), üstte aydınger (analiz kaynağı: buffer + vurgular), yanında "Temizle = aydıngeri at"
    - `docs/assets/semalar/paket-4-turf-postgis.excalidraw`: İki sütun: Turf (tarayıcı, tarayıcıya indirilen veri, anında, daire = çokgen) ve PostGIS (veritabanı, bütün veri, `ST_DWithin` + `geography`)
- [ ] **Eğitmen–asistan 20 dk ön prova:** Her videonun demo sahnesi bir kez baştan sona; hangi dalda başlanacağı, eğitmenin "şimdi neye bakıyoruz" cümleleri ve olası hata (ör. grafik iki kez çizilmesi) konuşulur

---

## 4.1 Dashboard ve KPI kartları (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Bir KPI kartının tanımını, birimini ve neden haritadaki filtreyle birlikte değişmesi gerektiğini söyleyebilir, AI'ın yazdığı istatistik fonksiyonunu onaylamadan önce hangi soruları soracağını bilirsiniz. |
| **Neden önemli (proje dili)** | Yönetici haritaya tek tek bakmaz; kartta okuduğu sayı yanlış ya da haritayla çelişkiliyse kararı da yanlış olur. |
| **Canlı derste karşılığı** | Ders 4 · Adım 1 (İstatistik fonksiyonları, Prompt 4) · Kabul kriterleri K1–K2 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-4-step-1` (KPI kartları ve büyüklük filtresi çalışıyor)
- [ ] Ekranda açık: tarayıcıda uygulama (`localhost`), Supabase panelinde SQL Editor, VS Code'da `supabase/migrations/` klasörü ve KPI kartı bileşeni
- [ ] SQL Editor'da hazır iki sorgu: `select * from public.event_stats(2.5);` ve `select * from public.event_stats(4);`
- [ ] Şemalar: `paket-4-kpi-akisi`, `paket-4-saymak-nerede`
- [ ] Gösterilecek prompt: Ders 4 · Adım 1 (Prompt 4) metni slaytta, satır sonlarındaki K1–K2 işaretleriyle

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış: bu videonun sonunda ne yapabileceksiniz |
| 2 | 0:30 | Eğitmen | Slayt: kullanıcı hikâyesi + gösterge tanımları tablosu | Gereksinim: afet koordinasyon yöneticisinin talebi |
| 3 | 1:30 | Eğitmen | Kamera | Neden: haritada 10.000 nokta bilgi değildir; aynı göstergenin iki sonucu |
| 4 | 4:00 | Eğitmen | Şema: `paket-4-saymak-nerede`, `paket-4-kpi-akisi`; slayt: Prompt 4 | Kavram: KPI tanımı, saymayı veritabanına yaptırmak, tek filtre, onaydan önce dört soru |
| 5 | 3:00 | Asistan ekranı, eğitmen anlatır | Supabase SQL Editor → VS Code → tarayıcı | Demo: fonksiyonu test et, migration'ı gör, filtreyi değiştir, kartları izle |
| 6 | 0:30 | Eğitmen | Kamera | Kapanış: kontrol sorusu ve canlı ders habercisi |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba. Sprint 2'nin ikinci gününe hazırlanıyoruz. Bu videonun sonunda bir dashboard'daki gösterge kartının, yani KPI kartının nasıl tanımlandığını, neden haritadaki filtreyle birlikte değişmesi gerektiğini ve yapay zekânın yazdığı istatistik fonksiyonunu onaylamadan önce neye bakacağınızı bileceksiniz. Kod yazmayacağız; gereksinimi yazacağız ve teslim edileni denetleyeceğiz."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi ve gösterge tanımları tablosu]**

"Talep bu hafta belediye yönetiminden geliyor. Hikâyeyi okuyorum: *Bir belediye afet koordinasyon yöneticisi olarak, depremlerin genel durumunu birkaç sayı ve bir grafikte görmek istiyorum, böylece öncelik ve kaynak kararlarını haritaya tek tek bakmadan, veriye dayanarak verebilirim.* Altında üç gösterge var: toplam deprem, en büyük büyüklük ve son 30 gündeki deprem sayısı. Her birinin yanında tanımı ve birimi yazıyor. Bu tablo bu videonun asıl konusu."

**Sahne 3 · [Eğitmen]**

"Neden böyle bir tabloya ihtiyacımız var? Veritabanımızda yüzlerce deprem kaydı var. Bir uzman için bu çok değerli, ama toplantıya on dakika ayırabilen bir yönetici için o noktalar bilgi değil, gürültü. Yönetici şunu sorar: kaç tane, en büyüğü ne kadar, son dönemde artış var mı? KPI kartı tam bu soruların cevabıdır.

Sahadan bir örnek vereyim. Kent göstergeleri raporu hazırladığımız bir projede tutanakta tek bir satır vardı: 'Mahalle bazında kişi başına yeşil alan hesaplanacak.' İki birim aynı göstergeyi ayrı ayrı hesapladı. Biri sadece parkları saydı, sonucu metrekare verdi. Diğeri refüjleri de kattı, sonucu hektar yazdı. Rapor meclise iki çelişen tabloyla gitti, karar ertelendi. Sorun hesapta değildi, tanımdaydı. O yüzden bugün her göstergeyi tanımı, kapsamı ve birimiyle yazıyoruz. Yapay zekâ da o iki birimden farksızdır: tanımı vermezseniz kendi tanımını uydurur."

**Sahne 4 · [Eğitmen · Ekran: `paket-4-saymak-nerede` şeması]**

"Şimdi kavrama geçelim. İlk fikir: **saymayı veritabanına yaptırın.** Soldaki yola bakın: bütün deprem satırlarını tarayıcıya indirip orada saymak. İlk bakışta mantıklı, ama iki sorunu var. Birincisi yavaş: on bin satırı sadece üç sayı elde etmek için taşıyoruz. İkincisi daha sinsi: haritada gördüğümüz noktalar karolar hâlinde gelir, yani sadece ekranda görünen bölgenin verisi yüklüdür. Tarayıcıda sayarsanız 'bütün Marmara'yı' değil, 'şu an ekranda olanı' sayarsınız. Yakınlaştırınca sayı değişir. Sağdaki yol doğru olan: veritabanına 'bana sadece sonucu ver' diyoruz. Veritabanı bütün tabloyu sayar, bize üç sayı gönderir. Hızlıdır ve sonuç her zaman bütün veriye dayanır.

Bunu veritabanında küçük bir fonksiyonla yapıyoruz. Adı `event_stats`. Uygulama bu fonksiyonu çağırır, buna teknik dilde RPC denir: 'uzaktaki bir işi çağırmak'. Sizin bilmeniz gereken şu kadar: kartın arkasında veritabanında hazır duran, sadece okuyan bir soru var.

**[Eğitmen · Ekran: `paket-4-kpi-akisi` şeması]** İkinci fikir: **tek filtre, tek gerçek.** Uygulamada bir büyüklük filtresi var. Kullanıcı 'sadece 3 ve üstündeki depremleri göster' dediğinde ekrandaki her şey buna göre değişmeli. Kartlar değişmezse ne olur? Yönetici grafikte birkaç çubuk görür, kartta 'toplam 679' okur. Hangisine inanacak? İkisi de 'doğru' ama farklı soruların cevabı. Bu yüzden şemadaki gibi filtre değeri, teknik adıyla `min_mag`, aynı anda kartlara ve birazdan göreceğimiz grafiğe gider. Depremler Ders 5'te haritaya katman olarak geldiğinde aynı kural onlar için de geçerli olacak. K2 kabul kriteri bunu söylüyor: en küçük büyüklüğü artırınca kartlar ve grafik birlikte azalmalı.

**[Eğitmen · Ekran: Prompt 4 slaytı]** Promptumuza bakalım. Birinci satır `event_stats` fonksiyonunu istiyor; yanında K1 ve K2 yazıyor. İkinci satır aylık dağılımı istiyor; onu bir sonraki videoda konuşacağız. Sonra iki kelime var: `SECURITY INVOKER` ve `STABLE`. `SECURITY INVOKER` şu demek: fonksiyon, onu çağıran kullanıcının yetkisiyle çalışır; tablonun güvenlik kuralları fonksiyonun içinde de geçerli kalır. `STABLE` ise 'bu fonksiyon sadece okur, hiçbir şeyi değiştirmez' sözüdür.

AI SQL'i gösterdiğinde onaylamadan önce dört soruyu sesli soruyoruz. Bir: içinde `DROP`, `DELETE` ya da 'tabloyu yeniden oluştur' var mı? Olmamalı; bu adım sadece okuyan iki fonksiyon ekler. İki: `SECURITY DEFINER` var mı? Olmamalı. AI bazen bir izin hatasını 'çözmek' için bunu önerir; bu, güvenlik kurallarını atlamak demektir ve istatistik fonksiyonlarında asla kabul etmiyoruz. Üç: hangi tabloya dokunuyor? Sadece `events` tablosunu okumalı. Dört: değişiklik `supabase/migrations` klasörüne de kaydediliyor mu? Kayıt yoksa yarın kimse bu fonksiyonun nereden geldiğini bilmez. Biri bile şüpheliyse onaylamıyoruz ve 'Dur, bu satırı neden ekledin?' diye soruyoruz."

**Sahne 5 · [Asistan ekranı: Supabase SQL Editor, `select * from public.event_stats(2.5);` · Eğitmen anlatır]**

"Teknik asistanımızın ekranındayız, `lesson-4-step-1` dalı açık. Önce fonksiyonu veritabanında tek başına deniyoruz. Çıkan üç sütuna bakın: toplam, en büyük, son 30 gün. Şimdi kendimize CBS'çi sorusunu soruyoruz: sayılar mantıklı mı? Son 30 gün toplamdan büyük olamaz. En büyük büyüklük gerçekçi bir değer olmalı; 15 gibi bir sayı görseniz veri ya da sorgu bozuk demektir.

**[Asistan ekranı: aynı sorgu `event_stats(4)` ile]** Şimdi filtreyi 4'e çıkarıyoruz. Toplam belirgin biçimde düştü; olması gereken bu. Büyük depremler azdır.

**[Asistan ekranı: VS Code, `supabase/migrations/` klasörü ve migration dosyası]** Bu fonksiyon AI'ın MCP ile yazdığı migration dosyasında da duruyor. Asistan dosyayı açıyor; biz sadece dört soruya bakıyoruz: `DROP` yok, `DELETE` yok, `security invoker` yazıyor, okunan tek tablo `events`.

**[Asistan ekranı: KPI kartı bileşeni]** Arayüz tarafında kart bileşeni veritabanından bu fonksiyonu filtre değeriyle çağırıyor; asistan `min_mag` parametresinin gönderildiği satırı gösteriyor. K2'nin teknik karşılığı bu satır.

**[Asistan ekranı: tarayıcı, büyüklük filtresi 2,5 → 4]** Ve uygulamada: 'En küçük büyüklük' kutusunda değeri 2,5'ten 4'e çeviriyoruz. Üç kart da aynı anda değişiyor. Kod okumadan K1 ve K2'yi denetledik."

**Sahne 6 · [Eğitmen]**

"Özetleyelim: göstergeyi tanımı ve birimiyle yazıyoruz, saymayı veritabanına yaptırıyoruz, kartları haritayla aynı filtreye bağlıyoruz. Kontrol sorusu: **KPI neden filtreyle senkron olmalı?** Cevabınızı canlı derse getirin. Perşembe günü bu fonksiyonları AI'a birlikte yazdıracağız ve SQL'i onaylamadan önce dört soruyu hep birlikte soracağız."

### ✅ Kontrol sorusu

**KPI neden filtreyle senkron olmalı?**

**Beklenen cevap:** Kullanıcı haritada gördüğüyle kartta okuduğunun aynı veri kümesini anlattığını varsayar. Filtre değişip kart değişmezse yönetici çelişkili, yanlış bir sayıyla karar verir. Bu yüzden kartlar haritayla aynı filtre değerini (`min_mag`) veritabanı fonksiyonuna gönderir (K2).

### 📝 Video açıklaması (YouTube)

Dashboard'daki KPI kartlarını gösterge tanımı, birim ve filtre senkronu üzerinden anlatıyoruz; saymayı neden veritabanına yaptırdığımızı ve AI'ın yazdığı SQL'i onaylamadan önce sorulacak dört soruyu gösteriyoruz.
Dal: `lesson-4-step-1` · Prompt: Ders 4 · Adım 1 (Prompt 4)
Supabase RPC: https://supabase.com/docs/reference/javascript/rpc
Supabase veritabanı fonksiyonları: https://supabase.com/docs/guides/database/functions

---

## 4.2 Chart.js ile grafik (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Aylık deprem dağılımının neden veritabanında gruplanıp tarayıcıya sadece "ay + sayı" olarak geldiğini ve grafiğin filtreyle nasıl doğru biçimde güncellendiğini açıklayabilirsiniz. |
| **Neden önemli (proje dili)** | Grafik ile kart aynı veriyi anlatmazsa yönetim toplantısında ilk soru "hangisi doğru?" olur. |
| **Canlı derste karşılığı** | Ders 4 · Adım 1 (`events_by_month`) ve Adım 2 (Grafik) · Kabul kriterleri K2–K3 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-4-step-2` (çubuk grafik filtreyle güncelleniyor)
- [ ] Ekranda açık: Supabase SQL Editor'da `select * from public.events_by_month(2.5);`, VS Code'da grafik bileşeni, tarayıcıda uygulama ve konsol (F12)
- [ ] Şemalar: `paket-4-gruplama`, `paket-4-kpi-akisi` (4.1'den tekrar)
- [ ] Gösterilecek prompt: Ders 4 · Adım 1 (Prompt 4) ikinci satırı; "Sık hatalar" tablosundan "Canvas is already in use" satırı slaytta

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 0:30 | Eğitmen | Slayt: K3 kriteri | Gereksinim: aylara göre dağılım, toplam kartla tutarlı |
| 3 | 1:30 | Eğitmen | Kamera | Neden: grafik en hızlı okunan dil, ama yanlış gruplanırsa en hızlı yanıltan dil |
| 4 | 4:00 | Eğitmen | Şema: `paket-4-gruplama`; slayt: hata mesajı | Kavram: gruplama veritabanında, grafik türü seçimi, güncelle–yeniden yaratma |
| 5 | 3:00 | Asistan ekranı, eğitmen anlatır | SQL Editor → VS Code → tarayıcı | Demo: aylık tablo, grafik bileşeni, filtre değişince çubuklar, toplam kontrolü |
| 6 | 0:30 | Eğitmen | Kamera | Kapanış ve kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba. Önceki videoda üç KPI kartını konuştuk. Bu videonun sonunda depremlerin aylara göre dağılımını gösteren bir çubuk grafiğin nasıl beslendiğini, gruplamanın neden veritabanında yapıldığını ve grafiğin filtreyle birlikte nasıl doğru biçimde güncellendiğini bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: K3 kriteri]**

"Gereksinimimiz yine aynı yöneticiden. K3 kriterini okuyorum: *Depremlerin aylara göre dağılımı çubuk grafikte. Aylar sırayla, çubukların toplamı 'Toplam deprem' kartıyla tutarlı.* Bu son cümle önemli: grafik kendi başına güzel görünmekle yetinmiyor, karttaki sayıyla da hesap vermek zorunda."

**Sahne 3 · [Eğitmen]**

"Neden grafik? Bir yöneticiye yüz satırlık tablo verirseniz okumaz; bir grafik verirseniz üç saniyede 'şu ayda bir sıçrama var' der. Grafik en hızlı okunan dildir. Ama aynı sebeple en hızlı yanıltan dil de odur. Yanlış gruplanmış bir grafik, yanlış bir tablodan çok daha ikna edicidir.

Sahada bunu çok gördüm. Bir projede ilçelere göre başvuru sayısını gösteren bir grafik hazırlanmıştı. Grafiği hazırlayan arkadaş elindeki dosyayı açmış, satırları saymış. Ama o dosya sadece son güncellemede gelen kayıtlarmış, bütün veri değil. Grafik çok şık görünüyordu ve toplantıda kimse sorgulamadı. Ta ki biri 'bu toplam neden geçen yılın raporundan düşük?' diye sorana kadar. Ders şu: grafiğin ne kadar güzel olduğu değil, neyi saydığı önemli. Bizim kontrolümüz de bu yüzden basit: çubukların toplamı kartla tutuyor mu?"

**Sahne 4 · [Eğitmen · Ekran: `paket-4-gruplama` şeması]**

"Kavramla başlayalım. Bir aylık grafik için veriyi önce **gruplamak** gerekir: her depremi hangi aya düştüğüne göre bir kovaya atıp kovaları saymak. Bunu nerede yapacağız? Önceki videodaki kuralın aynısı: veritabanında. Şemada solda binlerce deprem satırı var. Ortadaki huni, teknik adıyla `date_trunc`, her tarihi ayın ilk gününe yuvarlar: 17 Mart da 3 Mart da 'Mart' olur. Sağda çıkan şey ay ve sayıdan oluşan küçük bir tablo. Beş yıllık veri için yaklaşık altmış satır. Tarayıcıya giden yalnızca bu altmış satır. Fonksiyonun adı `events_by_month`; o da `event_stats` gibi büyüklük filtresini alır, `SECURITY INVOKER` ve `STABLE`'dır. Yani 4.1'deki dört onay sorusu aynen geçerli.

Peki tarayıcıda gruplasak ne olurdu? Yine bütün satırları indirmek zorunda kalırdık ve yine karo sorunu çıkardı: ekranda ne yüklüyse onu sayardık. Grafik yakınlaştırınca değişirdi. Bu kabul edilemez.

**[Eğitmen · Ekran: `paket-4-kpi-akisi` şeması]** İkinci nokta: grafik de kartlar gibi **aynı filtreye** bağlı. Şemadaki üç oktan biri grafiğe gidiyor. Kullanıcı en küçük büyüklüğü artırdığında hem kartlar hem çubuklar azalmalı. Ders sayfasındaki sık hatalardan biri tam bu: 'çubukların toplamı kartla tutmuyor'. Nedeni neredeyse her zaman grafik ile kartın farklı filtre değeriyle çağrılmasıdır. Çözüm de proje yöneticisi cümlesi: AI'a iki sayıyı ve ekran görüntüsünü verip 'ikisi aynı filtreyi kullansın' demek.

Üçüncü nokta grafik türü. Aylık sayılar için çubuk grafik doğru seçim: her ay ayrı bir kova, yükseklikler karşılaştırılıyor. Çizgi grafik 'süreklilik' hissi verir, pasta grafik ise altmış dilimle okunmaz. Bu seçimi gereksinime yazdık: 'çubuk grafik'. Yazmasaydık AI kendi tercihini yapardı.

**[Eğitmen · Ekran: 'Canvas is already in use' slaytı]** Son nokta, ileri seviye için teknik bir not, ama siz de belirtisini tanıyın. Grafiği Chart.js adlı bir kütüphane çiziyor. Doğru kodda grafik bir kez oluşturulur, filtre değişince sadece verisi güncellenir. Sayfa kapanınca da grafik yok edilir; teknik adı `destroy`. AI bazen her filtre değişiminde grafiği baştan yaratır. O zaman ya ekranda grafik titrer ya da konsolda 'Canvas is already in use' hatası çıkar. Bunu görürseniz teknik asistana 'grafik güncellenmiyor, yeniden yaratılıyor' demeniz yeterli."

**Sahne 5 · [Asistan ekranı: SQL Editor, `select * from public.events_by_month(2.5);` · Eğitmen anlatır]**

"Asistanın ekranında `lesson-4-step-2` dalı. Önce veritabanının ürettiği tabloya bakalım: solda ay, sağda sayı. Aylar sıralı geliyor; fonksiyon kendisi sıralıyor. Burada bir CBS gözüyle bir şeye daha bakıyoruz: hiç deprem olmayan bir ay bu listede hiç görünmez. Filtre 2,5'teyken her ayda deprem var, ama 3,5'e çıkınca boş aylar oluşuyor. Grafik bunu düzeltmezse o aylar 'sıfır' olarak değil, 'yok' olarak kalır ve eksen atlar. Bizim grafik bileşenimiz boş ayları sıfır olarak ekliyor; kendi verinizle çalışırken bunu AI'a sormaya değer.

**[Asistan ekranı: VS Code, grafik bileşeni]** Asistan grafik bileşenini açıyor. Okuyacağımız üç yer var: grafiğin bir kez oluşturulduğu yer, filtre değişince sadece verinin yenilenip grafiğe 'güncelle' dendiği yer ve bileşen kapanırken grafiğin yok edildiği satır. Üçü de yerinde.

**[Asistan ekranı: tarayıcı, filtre 2,5 → 3,5, konsol açık]** Uygulamada filtreyi artırıyoruz. Çubuklar titremeden, yumuşakça kısalıyor; konsolda kırmızı satır yok. Kartlar da aynı anda değişti.

**[Asistan ekranı: grafik ve 'Toplam deprem' kartı yan yana]** Ve K3'ün son cümlesi: çubukların toplamı kartla tutuyor mu? Asistan aylık tablonun sayılarını topluyor: kartla aynı. Grafik hesap verdi."

**Sahne 6 · [Eğitmen]**

"Özetle: gruplama veritabanında, grafik ve kartlar aynı filtrede, grafik bir kez oluşturulup güncelleniyor. Kontrol sorusu: **Gruplama nerede yapılmalı?** Bir de ödev sorusu: aylık grafikte ay sınırına, gece yarısına denk gelen bir deprem hangi aya düşer? Bunu Paket 5'te zaman dilimiyle birlikte konuşacağız. Canlı derste grafiği birlikte ekleyeceğiz ve 'çubukların toplamı kartla tutuyor mu?' sorusunu herkese soracağım."

### ✅ Kontrol sorusu

**Gruplama nerede yapılmalı?**

**Beklenen cevap:** Veritabanında (`events_by_month`, `date_trunc` ile). Tarayıcıya sadece "ay + sayı" gelir; hem hızlıdır hem de sonuç ekranda yüklü karolara değil, bütün veriye dayanır. Grafik ve kart aynı filtre değeriyle çağrılırsa toplamları tutar (K3).

### 📝 Video açıklaması (YouTube)

Aylık deprem dağılımını Chart.js çubuk grafiğiyle gösteriyoruz: gruplama veritabanında, grafik kartlarla aynı filtrede, filtre değişince yeniden yaratılmadan güncelleniyor.
Dal: `lesson-4-step-2` · Prompt: Ders 4 · Adım 1 (Prompt 4) ve Adım 2
Chart.js dokümantasyonu: https://www.chartjs.org/docs/latest/
PostgreSQL tarih fonksiyonları (`date_trunc`): https://www.postgresql.org/docs/current/functions-datetime.html

---

## 4.3 Turf.js ve buffer (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Buffer analizinin ne işe yaradığını, mesafe biriminin neden promptta açıkça yazılması gerektiğini ve ekranda yanlış birimi kod okumadan nasıl yakalayacağınızı bilirsiniz. |
| **Neden önemli (proje dili)** | Birimi yazılmamış bir mesafe, şartnamedeki en pahalı belirsizliklerden biridir: 500 metre bir anda 500 kilometre olur. |
| **Canlı derste karşılığı** | Ders 4 · Adım 3 (Buffer, Prompt 5) · Kabul kriterleri K4–K6 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-4-step-3` (Analiz düğmesi, mesafe kutusu, buffer ve içindeki depremler)
- [ ] Ekranda açık: tarayıcıda uygulama (Kadıköy merkezli, zoom 13 civarı), VS Code'da `src/analysis/` klasörü
- [ ] **Hazır ekran görüntüsü:** Prova sırasında asistan, `units` satırı olmadan oluşan buffer'ın görüntüsünü alır (daire bütün Marmara'yı kaplar). Canlı kodda bu hata yeniden üretilmez, sadece görüntü gösterilir
- [ ] Şemalar: `paket-4-buffer-birim`
- [ ] Gösterilecek prompt: Prompt 5, satır sonlarındaki K4–K7 işaretleriyle; altına "Şimdilik KOD YAZMA, önce planı açıkla" satırı

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 0:30 | Eğitmen | Slayt: kullanıcı hikâyesinin ikinci yarısı, gösterge tablosunda "Buffer mesafesi" satırı | Gereksinim |
| 3 | 2:00 | Eğitmen | Kamera | Neden: buffer CBS'in en eski sorusu; birimsiz 500'ün hikâyesi |
| 4 | 4:30 | Eğitmen | Şema: `paket-4-buffer-birim`; slayt: Prompt 5 | Kavram: buffer, Turf.js, birim, Prompt 5 satır–kriter eşleştirmesi, plan soruları |
| 5 | 3:30 | Asistan ekranı, eğitmen anlatır | VS Code → tarayıcı → hazır ekran görüntüsü | Demo: `units: 'meters'` satırı, buffer çizimi, ölçek sağlaması, yanlış birimin görüntüsü |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış: kontrol sorusu, 4.4'e köprü |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba. Dashboard'umuz hazır; şimdi analize geçiyoruz. Bu videonun sonunda buffer analizinin ne olduğunu, tarayıcıda bunu yapan Turf.js kütüphanesinin bizden ne beklediğini ve en önemlisi mesafenin birimini neden açıkça yazmamız gerektiğini bileceksiniz. Ekranda yanlış birimi kod okumadan nasıl yakalayacağınızı da göstereceğim."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi ve 'Buffer mesafesi' satırı]**

"Kullanıcı hikâyemizin ikinci yarısını okuyorum: yönetici *haritada seçtiği bir noktanın belirli bir mesafe çevresinde kaç deprem olduğunu ölçmek* istiyor. Gösterge tablosunda da 'Buffer mesafesi' satırı var: seçilen noktadan yarıçap, birimi kalın harflerle **metre**, varsayılan değer 500. O kalın 'metre' kelimesi bu videonun özeti."

**Sahne 3 · [Eğitmen]**

"Buffer, Türkçesiyle tampon bölge, CBS'in en eski ve en çok sorulan sorusudur. 'Bu okula 500 metre mesafede kaç baz istasyonu var?' 'Dere yatağının 50 metre çevresinde kaç yapı var?' 'Bu parkın yürüme mesafesinde kaç kişi yaşıyor?' Hepimiz bu analizleri masaüstü CBS yazılımlarında yüzlerce kez yaptık. Şimdi aynısını web haritasında, kullanıcının bir tıklamasıyla yapacağız.

Peki risk nerede? Mesafe sorularında risk her zaman birimdedir. Ders sayfasındaki vakayı hatırlayın: bir raporda mahalle sınırına '500 birimlik' tampon eklenmişti, birimin metre mi kilometre mi olduğu hiçbir yerde yazmıyordu. Sonuç: meclise iki çelişen tablo. Kendi deneyimimden de söyleyeyim: koordinat sistemi derece olan bir katmanda 'buffer 100' yazıp bütün ilçeyi tampona alan çok arkadaş gördüm. Çünkü yazılım 100'ü derece sanmıştı. Makine size 'birimi sormayı unuttun' demez; elindeki varsayımla hesaplar ve sonucu güvenle önünüze koyar."

**Sahne 4 · [Eğitmen · Ekran: `paket-4-buffer-birim` şeması]**

"Kavrama geçelim. Turf.js tarayıcıda çalışan bir mekânsal analiz kütüphanesi. Masaüstü CBS'teki araç kutusunun küçük bir kardeşi gibi düşünün: buffer, mesafe, alan, nokta poligon içinde mi gibi işleri yapar. Ona bir geometri verirsiniz, size yeni bir geometri döndürür. Her şey haritanın kullandığı GeoJSON biçiminde.

Şimdi şemaya bakın. Aynı noktanın etrafında iki daire var. Küçüğü 500 metre: Kadıköy'de birkaç sokak, Moda sahilinden Bahariye'ye kadar. Büyüğü 500 kilometre: Ankara'yı bile içine alıyor. İkisinin arasındaki fark tek bir satır: `units: 'meters'`. Turf'e mesafeyi verip birimini söylemezseniz kilometre varsayar. Yani promptta 'mesafe 500' yazıp birimi yazmazsanız, AI da birimi koda yazmazsa, yöneticinin 500 metresi 500 kilometreye dönüşür. Ders sayfasındaki ikinci fikir tam bu: **birimi yaz.**

Bu hatayı kod okumadan nasıl yakalarsınız? Çok basit, CBS gözüyle: ölçeğe bakarak. 500 metrelik bir daire birkaç sokağı kaplar. Daire bütün ilçeyi, İstanbul'u ya da Marmara'yı kaplıyorsa birim yanlıştır. K5 kriteri bunu söylüyor: 'buffer yarıçapı ölçekle tutarlı.' Bu kontrol için tek satır kod okumanız gerekmiyor; haritayı yirmi yıldır okuyorsunuz.

**[Eğitmen · Ekran: Prompt 5 slaytı]** Promptumuzu satır satır kriterlerle eşleştirelim. Birinci satır: 'Analiz düğmesiyle kullanıcı haritada bir nokta seçsin' — K4. İkinci satır: 'Mesafe metre cinsinden girilsin, varsayılan 500' — yine K4. Üçüncü satır: 'turf.buffer'da units: meters kullan' — K5. Gördüğünüz gibi birimi iki kez yazdık: bir kez kullanıcı için, bir kez Turf için. Fazla değil, bilinçli. Dördüncü satır: 'Buffer'ı ayrı bir GeoJSON kaynağında yarı saydam göster' — K5 ve K7; bunun neden önemli olduğunu bir sonraki videoda konuşacağız. Beşinci satır: 'İçindeki depremleri bul, say ve vurgula' — K6. Altıncı satır: 'Temizle düğmesi analiz katmanını boşaltsın' — K7. Son satır da düzen kuralı: analiz fonksiyonları `src/analysis` klasöründe ayrı dosyalarda dursun.

Altın kuralı unutmuyoruz: promptun sonuna 'Şimdilik KOD YAZMA, önce planı açıkla' ekliyoruz. Plan gelince dört soru soruyoruz. Plan K4'ten K7'ye her kriteri karşılıyor mu? Mesafenin birimi planda açıkça 'metre' diye geçiyor mu? Analiz gerçek veri tablosuna bir şey yazıyor mu? Yazmamalı. Yeni bir paket ekleniyorsa hangisi ve neden? Turf zaten beklenen paket (modüler parçaları: `@turf/buffer`, `@turf/helpers`, `@turf/boolean-point-in-polygon`); başka bir şey geliyorsa sebebini soruyoruz.

Bir soru daha bırakıyorum, cevabını bir sonraki videoda vereceğim: buffer içindeki depremleri nereden saydık? Haritada yüklü olan karolardan mı, yoksa bütün veriden mi?"

**Sahne 5 · [Asistan ekranı: VS Code, `src/analysis/` klasörü · Eğitmen anlatır]**

"Asistanın ekranında `lesson-4-step-3` dalı. `src/analysis` klasöründe analiz dosyaları ayrı duruyor; promptun son satırı yerine gelmiş. Asistan buffer dosyasını açıyor. Aradığımız tek satır: `@turf/buffer` paketinden gelen `buffer(...)` çağrısı ve yanında `units: 'meters'`. Orada. Teknik kontrol listesinin ilk maddesi tamam.

**[Asistan ekranı: tarayıcı, Analiz düğmesi → Moda'da bir noktaya tıklama, mesafe kutusu 500]** Uygulamada 'Analiz' düğmesine basıyoruz, Moda'da bir noktaya tıklıyoruz. Mesafe kutusunda varsayılan 500 yazıyor; K4 tamam. Yarı saydam bir daire çizildi. Şimdi CBS sorusu: ölçekle tutarlı mı? Daire birkaç sokak kadar, sahilden içeri doğru birkaç yüz metre. Evet, K5 tamam. Panelde sayı 0: Marmara depremlerinin merkez üssü denizde, Kadıköy'ün 500 metre çevresinde deprem yok. Sıfır da doğru bir sonuçtur.

**[Asistan ekranı: mesafe 25000]** Mesafeyi 25 000 metreye çıkarıyoruz: daire Adalar'ın ötesine, denize uzanıyor; içindeki depremler vurgulanıyor ve sayısı panelde yazıyor (yirmi küsur). K6'nın ilk yarısı tamam.

**[Asistan ekranı: hazır ekran görüntüsü, units olmadan buffer]** Ve şimdi provada aldığımız bir görüntü: aynı kod, sadece `units` satırı silinmiş. 500 yazdık ve daire bütün Marmara'yı, Bursa'yı, Edirne'yi kaplıyor. Kod okumayı bilmeyen biri bile bu ekrana bakıp 'bu 500 metre olamaz' der. Ders sayfasındaki sık hataların ilk satırı bu: belirtisi 'buffer tüm İstanbul'u kaplıyor', nedeni 'birim verilmemiş'. Eğitmen fark eder, asistan düzeltir."

**Sahne 6 · [Eğitmen]**

"Özetleyelim: buffer, bir noktanın çevresindeki tampon bölgedir; Turf bunu tarayıcıda hesaplar; birimi hem promptta hem kodda açıkça yazarız ve sonucu ölçeğe bakarak denetleriz. Kontrol sorusu: **Buffer hangi birimde verilir?** Bir sonraki videoda bu analizi ayrı bir katmanda neden tuttuğumuzu, alan ve uzunluk ölçümlerini ve Turf'ün sonucunu veritabanıyla nasıl karşılaştırdığımızı göreceğiz. Canlı derste Prompt 5'i birlikte çalıştıracağız ve planı sesli okuyacağım; ilk sorum 'birim nerede yazıyor?' olacak."

### ✅ Kontrol sorusu

**Buffer hangi birimde verilir?**

**Beklenen cevap:** Gereksinimde tanımlanan birimde, bizim projemizde metre. Turf'e bu açıkça `units: 'meters'` ile söylenir; söylenmezse kilometre varsayar ve 500 metre 500 kilometre olur. Ekranda kontrolü: 500 m'lik daire birkaç sokak kadar olmalı (K5).

### 📝 Video açıklaması (YouTube)

Turf.js ile buffer analizini kavram düzeyinde anlatıyoruz: tampon bölge, mesafe birimi (`units: 'meters'`) ve yanlış birimi ölçeğe bakarak yakalamak.
Dal: `lesson-4-step-3` · Prompt: Ders 4 · Prompt 5
Turf.js dokümantasyonu: https://turfjs.org
MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/

---

## 4.4 Alan, uzunluk, analiz katmanı (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Analiz sonucunu neden gerçek veriden ayrı bir katmanda tuttuğumuzu, alan ve uzunluk ölçümlerini birimiyle nasıl sağlayacağınızı ve Turf ile PostGIS sonuçlarındaki farkı nasıl yorumlayacağınızı bilirsiniz. |
| **Neden önemli (proje dili)** | Kullanıcının geçici çizimi kurumun verisine karışırsa "Temizle" düğmesi veri siler; iki aracın farklı sayı vermesi de açıklanamazsa güven kaybolur. |
| **Canlı derste karşılığı** | Ders 4 · Adım 3 (Temizle) ve Adım 4 (PostGIS ile karşılaştır) · Kabul kriterleri K6–K8 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-4-done` (Turf ve PostGIS sonucu yan yana)
- [ ] Alan ve çevre satırı için: Analiz panelinde buffer'ın alanını (ha) ve çevresini (km) gösteren satır ders dallarında yoksa, asistan provada bunu ayrı bir kayıt dalına (ör. `video-4-4`) ekler; canlı ders dallarına karışmaz
- [ ] Ekranda açık: tarayıcıda uygulama, VS Code'da analiz kaynağının tanımlandığı dosya ve Temizle fonksiyonu, Supabase SQL Editor'da `select public.events_within(29.03, 40.99, 25000);`
- [ ] Şemalar: `paket-4-analiz-katmani`, `paket-4-turf-postgis`
- [ ] Gösterilecek prompt: Ders 4 · Adım 4 metni ve "SQL'i onaylamadan önce sor" ek sorusu ("mesafe parametresi gerçekten metre mi?")

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 0:30 | Eğitmen | Slayt: K6, K7, K8 | Gereksinim |
| 3 | 1:30 | Eğitmen | Kamera | Neden: pafta ve aydınger; yanlış katmana yazılan çizim |
| 4 | 5:00 | Eğitmen | Şema: `paket-4-analiz-katmani`, `paket-4-turf-postgis`; slayt: Adım 4 promptu | Kavram: analiz katmanı, alan ve uzunluk sağlaması, Turf ile PostGIS farkı |
| 5 | 3:30 | Asistan ekranı, eğitmen anlatır | VS Code → tarayıcı → SQL Editor → tarayıcı | Demo: ayrı kaynak, Temizle, alan sağlaması, zoom testi, iki sayı yan yana |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış, kontrol sorusu, Hafta 2 ödevi |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba, Paket 4'ün son videosundayız. Bu videonun sonunda analiz sonucunu neden gerçek veriden ayrı bir katmanda tuttuğumuzu, alan ve uzunluk ölçümlerini birimleriyle nasıl sağlayacağınızı ve Turf ile veritabanının, yani PostGIS'in, farklı sayı verdiğinde bunu nasıl yorumlayacağınızı bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: K6, K7, K8]**

"Üç kabul kriterimiz var. K6: *Buffer içindeki depremler sayılıyor ve vurgulanıyor; sayı yakınlaşıp uzaklaşınca değişmiyor.* K7: *'Temizle' düğmesi analizi kaldırıyor, gerçek veri yerinde kalıyor.* K8: *Turf ve PostGIS sonucu yan yana; iki sayı aynı ya da fark açıklanabiliyor.* Dikkat edin, K8 'iki sayı aynı olmalı' demiyor. 'Fark açıklanabiliyor' diyor. Bu, iyi bir kabul kriterinin dürüstlüğüdür."

**Sahne 3 · [Eğitmen]**

"Kâğıt pafta döneminden gelenler hatırlar: paftanın üstüne aydınger koyardık. Analizi, taslağı, 'şurası olabilir mi' çizimlerini aydıngere yapardık. İş bitince aydıngeri kaldırırdık, pafta tertemiz kalırdı. Kimse paftanın kendisine kurşun kalemle tampon çizmezdi.

Dijitalde bu disiplin bazen kayboluyor. Bir projede kullanıcıların analiz için çizdiği poligonlar, kolaylık olsun diye asıl parsel katmanına kaydedilmişti. Birkaç ay sonra o katmandan resmî bir rapor alındığında içinde 'deneme', 'tampon 2', 'sil bunu' adlı poligonlar vardı. Temizlemek haftalar sürdü. Bugünkü kural bu yüzden var: **analiz ayrı katmanda.**"

**Sahne 4 · [Eğitmen · Ekran: `paket-4-analiz-katmani` şeması]**

"Şemaya bakalım. En altta pafta: gerçek veri, yani veritabanındaki `events` tablosundan gelen depremler. Üstünde aydınger: analiz katmanı. Buffer dairesi ve vurgulanan depremler burada duruyor. Teknik olarak bu, haritada ayrı bir GeoJSON kaynağıdır ve sadece tarayıcıda yaşar. Veritabanına hiçbir şey yazmaz. 'Temizle' düğmesine basınca aydıngeri boşaltıyoruz; deprem katmanına dokunulmuyor. Prompt 5'in dördüncü ve altıncı satırları tam bunu istiyordu: 'ayrı bir GeoJSON kaynağı' ve 'Temizle analiz katmanını boşaltsın'. Planı okurken sorduğumuz 'analiz gerçek veri tablosuna bir şey yazıyor mu?' sorusunun nedeni de bu. Cevap her zaman 'hayır' olmalı.

Şimdi ölçümlere geçelim. Turf yalnızca buffer yapmaz; alan ve uzunluk da ölçer. Kural buffer'daki kuralın aynısı: **birimi yazın ve sonucu sağlayın.** Bir CBS uzmanı olarak sağlamanın en kolay yolu, sonucu bildiğiniz bir şekille karşılaştırmaktır. 500 metre yarıçaplı bir dairenin alanı pi çarpı yarıçapın karesidir: yaklaşık 785 bin metrekare, yani yaklaşık 78,5 hektar. Çevresi iki pi r: yaklaşık 3,14 kilometre. Ekranda buffer'ın alanı 78 hektar civarında çıkıyorsa her şey yolunda. 78 bin hektar ya da 0,08 çıkıyorsa birim karışmıştır. Alan için Turf'ün varsayılanı metrekaredir; uzunluk için varsayılanı yine kilometredir. Bu yüzden ekrandaki her sayının yanında birimi yazmalı. Ders sayfasındaki ileri görevin başarı ölçütü de bu: 'birimi ekranda yazıyor'.

**[Eğitmen · Ekran: `paket-4-turf-postgis` şeması]** Ve son kavram: Turf ile PostGIS. Önceki videoda bir soru bırakmıştım: buffer içindeki depremleri nereden saydık? Turf tarayıcıda çalışır, yani sadece tarayıcının elindeki veriyi görebilir. AI depremleri haritada yüklü karolardan sayarsa, uzaklaştığınızda ya da dairenin bir kısmı ekranın dışında kaldığında bazı depremler 'görünmez' olur ve sayı zoom'a göre değişir. Sık hatalar tablosunda bu satır var: 'Sayım zoom'a göre değişiyor; neden: sadece yüklü karolar sayılıyor.' Bizim uygulamamızda analiz için depremlerin tamamı Supabase'den bir kez indiriliyor; 679 kayıtta bu sorun değil ve K6'nın 'zoom'la değişmiyor' kısmı böyle karşılanıyor.

Şemanın sağ sütunu PostGIS. Veritabanına aynı soruyu soruyoruz: 'bu noktanın 500 metre çevresinde kaç deprem var?' Fonksiyonun adı `events_within`. İçinde `ST_DWithin` kullanılıyor ve koordinatlar `geography` tipine çevriliyor. Kod bilmeyen için hatırlatma: `geography` gördüğünüz yerde mesafe metredir. Veritabanı bütün tabloya bakar; sonuç zoom'dan bağımsızdır.

**[Eğitmen · Ekran: Adım 4 promptu]** Adım 4 promptu bu fonksiyonu istiyor ve uygulamada iki sayıyı yan yana gösteriyor. SQL geldiğinde 4.1'deki dört soru aynen geçerli: `DROP` ve `DELETE` yok, `SECURITY DEFINER` yok, sadece `events` okunuyor, migration kaydı var. Beşinci soru: mesafe parametresi gerçekten metre mi? İçinde `geography` geçiyorsa evet.

İki sayı farklı çıkarsa paniğe gerek yok; K8 'fark açıklanabiliyor' diyor. Olası üç neden var. Bir: Turf bütün veriyi değil, sadece yüklü karoları saydı (bizim uygulamada bu yok, ama AI'ın kodunda olabilir). İki: Turf'ün dairesi aslında çok kenarlı bir çokgendir, kenarına çok yakın bir deprem birinde içeride, diğerinde dışarıda kalabilir. Üç: tam sınırda duran noktalar. Bu farkı açıklayabilen ekip, yöneticinin güvenini kazanır. Hangi sayıyı rapora yazacağız? Bütün veriye dayanan PostGIS sayısını."

**Sahne 5 · [Asistan ekranı: VS Code, analiz kaynağının tanımı · Eğitmen anlatır]**

"Asistanın ekranında `lesson-4-done` dalı. Önce aydıngeri bulalım: asistan analiz kaynağının tanımlandığı yeri gösteriyor. Deprem kaynağından ayrı, kendi adı olan bir GeoJSON kaynağı. Sonra Temizle fonksiyonu: bu kaynağı boş bir koleksiyonla değiştiriyor, başka hiçbir şeye dokunmuyor. Teknik kontrol listesinin son maddesi tamam: analiz sonucu ayrı bir kaynakta.

**[Asistan ekranı: tarayıcı, Analiz → nokta → 500 m, panelde alan ve çevre]** Uygulamada Moda'da 500 metrelik bir buffer çiziyoruz. Panelde alan yaklaşık 78 hektar, çevre yaklaşık 3,1 kilometre. Hesapladığımız sağlamayla tutuyor. Ufak fark, dairenin çokgen olmasından.

**[Asistan ekranı: mesafe 25000, yakınlaştır, uzaklaştır]** Şimdi K6'nın ikinci yarısı. İçinde deprem olsun diye mesafeyi 25 000 metreye çıkarıyoruz. Asistan yakınlaştırıyor, uzaklaştırıyor. Turf sayısı ve PostGIS sayısı panelde yan yana; ikisi de kıpırdamıyor, çünkü ikisi de bütün veriyi sayıyor. İki sayı farklıysa nedeni az önce konuştuğumuz çokgen kenarı.

**[Asistan ekranı: SQL Editor, `select public.events_within(29.03, 40.99, 25000);`]** Aynı soruyu doğrudan veritabanına soruyoruz, Kadıköy merkezinden 25 kilometre. Tek bir sayı dönüyor. Uygulamadaki PostGIS sayısı da aynı kaynaktan geliyor.

**[Asistan ekranı: tarayıcı, Temizle]** Ve son olarak K7: Temizle'ye basıyoruz. Daire gitti, vurgular gitti; yeşil alanlar, KPI kartları ve tablo yerinde duruyor. Pafta sağlam, aydınger boş."

**Sahne 6 · [Eğitmen]**

"Özetleyelim: analiz aydıngerde, yani ayrı bir katmanda; ölçümleri birimiyle yazıp bilinen bir şekille sağlıyoruz; rapora bütün veriye dayanan PostGIS sayısını yazıyor, Turf ile farkı açıklayabiliyoruz. Kontrol sorusu: **Sonuç neden ayrı katmanda?** Hafta 2 ödevinde aynısını kendi verinizle yapacaksınız: en az üç KPI, bir grafik ve kullanıcının belirlediği mesafeyle buffer. Canlı derste son on dakikada iki sayıyı yan yana koyacağız ve size soracağım: aynı mı, farklıysa neden?"

### ✅ Kontrol sorusu

**Sonuç neden ayrı katmanda?**

**Beklenen cevap:** Analiz kullanıcıya özgü, geçici bir üründür; gerçek veriye karışırsa veriyi bozar ve "Temizle" gerçek veriyi de silebilir. Ayrı bir GeoJSON kaynağı tek hamlede boşaltılır, `events` tablosuna hiçbir şey yazılmaz (K7).

### 📝 Video açıklaması (YouTube)

Analiz sonucunu ayrı bir katmanda tutmayı (pafta ve aydınger), alan ve uzunluk ölçümlerini birimiyle sağlamayı ve Turf.js sonucunu PostGIS `ST_DWithin` ile karşılaştırmayı anlatıyoruz.
Dal: `lesson-4-done` · Prompt: Ders 4 · Prompt 5 ve Adım 4
Turf.js dokümantasyonu: https://turfjs.org
PostGIS `ST_DWithin`: https://postgis.net/docs/ST_DWithin.html
Supabase veritabanı fonksiyonları: https://supabase.com/docs/guides/database/functions
