# 🎬 Paket 5 · Zaman serisi

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: Hafta 1 sonu · Yayın: Hafta 3 Pazartesi
> Canlı ders: [Ders 5](../../dersler/ders-5.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] **Kayıt ortamı:** OBS 1920×1080, 30 fps, MKV kayıt; mikrofonda Noise Suppression açık
- [ ] VS Code yazı boyutu 18–20 pt, tarayıcı yakınlaştırması %125, işletim sistemi ve sohbet bildirimleri kapalı
- [ ] **Demo projesi:** Kadıköy Kent Platformu deposu; dallar `lesson-5-step-1`, `lesson-5-step-2`, `lesson-5-step-3`, `lesson-5-step-4`, `lesson-5-done` yerelde hazır ve `npm run dev` ile açılıyor
- [ ] **Supabase:** Yalnızca geliştirme projesi (MCP de buna bağlı). `events` tablosu dolu (Marmara, son 5 yıl, M ≥ 2,5, zaman damgası ISO/UTC). `.env` dosyası ve Project Settings → API ekranı kayıtta hiç açılmaz; görünürse kurguda bulanıklaştırılır ve anahtar yenilenir
- [ ] Referans SQL: `sablonlar/sql/02_mvt_fonksiyonlari.sql` içindeki `events_mvt` (milisaniye cinsinden `t` alanı) geliştirme projesinde kurulu
- [ ] **Bilinen deprem:** Ekip, AFAD kataloğundan tarihini, saatini ve konumunu bildiği bir Marmara depremi seçer (ör. Nisan 2025 Silivri açıkları depremi; değerleri kayıttan önce katalogdan teyit edin). Mümkünse bir de UTC'de gece yarısına yakın (TSİ'de ertesi güne geçen) bir deprem not edilir
- [ ] Tarayıcıda React DevTools eklentisi kurulu ("Highlight updates when components render" ayarı bulunmuş)
- [ ] **Excalidraw şemaları** (yalnızca ad ve içerik; çizimi eğitmen ya da asistan hazırlar):
    - `docs/assets/semalar/paket-5-utc-tsi.excalidraw`: İki saat kadranı: "UTC 22:30, 14 Mart" ve "TSİ 01:30, 15 Mart"; altında "aynı an, iki gösterim · saklarken UTC, gösterirken TSİ"
    - `docs/assets/semalar/paket-5-tarih-sayi.excalidraw`: "2025-03-14T22:30:00Z" metni → ok → büyük bir milisaniye sayısı (`t`); yanında sayı doğrusu üzerinde başlangıç ve bitiş işaretleri
    - `docs/assets/semalar/paket-5-iki-yol.excalidraw`: Sol: "veritabanına yeniden sor → yeni karolar indir → harita yanıp söner"; sağ: "elimizdeki karolarda süz (`setFilter`) → anında"
    - `docs/assets/semalar/paket-5-film-seridi.excalidraw`: Film şeridi kareleri; her karenin altında "sadece filtre değişir"; kenarda "kaydırıcı: saniyede en fazla 10 kez"; en sonda "Pause = sıradaki kareyi iptal et"
    - `docs/assets/semalar/paket-5-pencere-birikimli.excalidraw`: Üstte zaman çizgisi üzerinde kayan 7 günlük pencere (iki ucu ilerler); altta sabit başlangıçlı, bitişi ilerleyen çubuk (birikimli)
- [ ] **Eğitmen–asistan 20 dk ön prova:** Her videonun demo sahnesi bir kez baştan sona; ağ sekmesi ve React DevTools gösterimi denenir, bilinen depremin ekranda nerede görüneceği belirlenir

---

## 5.1 Zamansal veri (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Zamanın veritabanında neden UTC olarak saklanıp ekranda Türkiye saatiyle gösterildiğini açıklayabilir ve gün kaymasını bilinen bir depremle nasıl yakalayacağınızı bilirsiniz. |
| **Neden önemli (proje dili)** | Zaman dilimi şartnamede yazmazsa gece yarısına yakın olaylar yanlış güne düşer ve aylık rapor sahadaki gerçekle uyuşmaz. |
| **Canlı derste karşılığı** | Ders 5 · Adım 1 (Zaman alanı, MCP) · Kabul kriteri K7 (ve K1'in veri tarafı) |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-5-step-1` (`events_mvt` fonksiyonu ve `t` alanı hazır)
- [ ] Ekranda açık: Supabase Table Editor'da `events` tablosu (`event_date` sütunu görünür), SQL Editor'da hazır sorgu: `select title, event_date, event_date at time zone 'Europe/Istanbul' as tsi from public.events order by event_date desc limit 5;`, VS Code'da Adım 1'in migration dosyası
- [ ] AFAD kataloğunda bilinen depremin sayfası (ya da ekran görüntüsü) hazır
- [ ] Şemalar: `paket-5-utc-tsi`
- [ ] Gösterilecek prompt: Ders 5 · Adım 1 metni, satır sonlarındaki K1, K6, K7 işaretleriyle

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış: Sprint 3'ün konusu "anlatmak", ilk adım zaman |
| 2 | 0:30 | Eğitmen | Slayt: kullanıcı hikâyesi ve K7 | Gereksinim |
| 3 | 1:30 | Eğitmen | Kamera | Neden: "Gece yarısı olayları" vakası |
| 4 | 4:00 | Eğitmen | Şema: `paket-5-utc-tsi`; slayt: Adım 1 promptu | Kavram: an ve gösterim, UTC, `timestamptz`, haritaya giden `t` alanı, migration onayı |
| 5 | 3:00 | Asistan ekranı, eğitmen anlatır | Table Editor → SQL Editor → VS Code → AFAD sayfası | Demo: sütun tipi, UTC ve TSİ yan yana, migration'ın dört sorusu, bilinen deprem |
| 6 | 0:30 | Eğitmen | Kamera | Kapanış ve kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba, Sprint 3'e hoş geldiniz. İlk iki sprintte veriyi haritaya getirdik, etkileşimi ve dashboard'u kurduk. Bu sprintin konusu **anlatmak**, ilk adımı da zaman. Bu videonun sonunda zamanın veritabanında neden UTC olarak saklandığını, ekranda neden Türkiye saatiyle gösterildiğini ve bir gün kaymasını kod okumadan nasıl yakalayacağınızı bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi ve K7]**

"Bu sprintin kullanıcısı belediyenin afet ekibi. Hikâyeyi okuyorum: *Bir belediye afet ekibi uzmanı olarak, depremleri bir tarih aralığına göre süzmek ve zaman içinde oynatarak izlemek istiyorum, böylece depremlerin hangi dönemlerde ve nerelerde yoğunlaştığını toplantıda kolayca anlatabilirim.* Bu videoda yedi kriterden birine odaklanıyoruz, K7: *Tarihler doğru günde. Bilinen bir depremi bul, tarih ve konum AFAD kataloğuyla aynı.*"

**Sahne 3 · [Eğitmen]**

"Neden bu kadar basit görünen bir kriter? Bir vaka anlatayım. Bir kamu kurumu için olay kayıtlarından aylık rapor üreten bir harita uygulaması geliştiriliyordu. Şartnamede tek cümle vardı: 'Olaylar günlere göre haritada ve raporda gösterilsin.' Zaman dilimi de tarih biçimi de yazmıyordu. Kayıtların bir kısmı yerel saatle, bir kısmı evrensel saatle tutulmuştu. Gece yarısına yakın olaylar bir önceki ya da bir sonraki güne düştü. Ay sonu raporundaki sayılar sahadaki ekiplerin bildikleriyle uyuşmadı. Rapor geri çekildi, veri baştan temizlendi.

Kimse yanlış kod yazmamıştı. Eksik olan şartnamedeki bir cümleydi: 'Veri UTC saklanır, ekranda Türkiye saati gösterilir.' Bugün o cümleyi yazmayı öğreniyoruz."

**Sahne 4 · [Eğitmen · Ekran: `paket-5-utc-tsi` şeması]**

"Kavramın kalbi şu ayrım: **an** ile **gösterim** farklı şeylerdir. Bir deprem tek bir anda olur. O anı İstanbul'daki biri bir saatle, Londra'daki biri başka bir saatle okur. Şemadaki iki kadran aynı anı gösteriyor: solda UTC'ye göre 14 Mart, saat 22:30. Sağda Türkiye saatine göre 15 Mart, saat 01:30. Türkiye saati, kısaca TSİ, yıl boyunca UTC'nin üç saat ilerisindedir. Gördüğünüz gibi aynı deprem hangi saate baktığınıza göre iki farklı güne düşüyor. Vakadaki raporu bozan şey tam olarak buydu.

Çözüm: veritabanında bütün zamanları tek ve değişmeyen bir referansla saklamak. Bu referans UTC, yani evrensel koordineli zaman. Harita projeksiyonuna benzetebilirsiniz: veriyi tek bir referans sisteminde, 4326'da saklayıp ekranda 3857'ye dönüştürüyorduk. Zamanda da aynısı: UTC'de sakla, ekranda Türkiye saatine dönüştür. Ders sayfasındaki ilk fikir bu: **UTC sakla, yerelde göster.**

Veritabanında tarih sütunumuzun adı `event_date`, tipi `timestamptz`. Sonundaki 'tz' zaman dilimi demek. Bu tip, gelen zamanı UTC'ye çevirerek saklar; hangi saatle gelirse gelsin an kaybolmaz. AFAD kataloğundan aldığımız veri de zaten ISO biçiminde ve UTC. Yani veri tarafında doğru başladık.

**[Eğitmen · Ekran: Adım 1 promptu]** Peki haritaya nasıl gidiyor? Haritadaki depremler vektör karolarla geliyor. Adım 1 promptu, Paket 2'deki yeşil alan fonksiyonuna benzer bir `events_mvt` fonksiyonu istiyor. Birinci satır: id, büyüklük ve tarihi taşı — K1 ve K6. İkinci satır biraz teknik: tarihi milisaniye cinsinden `t` adlı bir sayı olarak ekle — K1 ve K7. Neden sayı? Bunu bir sonraki videoda ayrıntılı konuşacağız; şimdilik şunu bilin: bu sayı da UTC'dir. 1970'ten bu yana geçen milisaniye. Dünyanın her yerinde aynı an için aynı sayı.

Üçüncü satırın sonu: 'Migration olarak önce göster, sonra test et.' Bu, projedeki onay adımımız. AI veritabanını değiştirmeden önce ne yapacağını gösterir. Biz de Paket 4'teki dört soruyu sorarız: `DROP` ya da `DELETE` var mı? `SECURITY DEFINER` var mı? Hangi tabloya dokunuyor? Migration klasörüne kaydediliyor mu? Bu fonksiyon da sadece okur; `SECURITY INVOKER` ve `STABLE` olmalı. Bir de bu derse özel soru: tarih alanı UTC olarak mı kalıyor? AI 'kolaylık olsun diye sütunu yerel saate çevireyim' derse durduruyoruz. Dönüşüm sadece ekranda yapılır."

**Sahne 5 · [Asistan ekranı: Supabase Table Editor, `events` tablosu · Eğitmen anlatır]**

"Teknik asistanın ekranında `lesson-5-step-1` dalı ve geliştirme projesi. `events` tablosunda `event_date` sütunu: tipi `timestamptz`. Değerlerin sonundaki '+00' işareti, bunların UTC olarak gösterildiğini söylüyor.

**[Asistan ekranı: SQL Editor, UTC ve TSİ yan yana]** Şimdi aynı depremleri iki sütunda görüyoruz: solda UTC, sağda Türkiye saati. Her satırda üç saat fark var. Asistan UTC'de gece 21'den sonra olmuş bir satır bulmaya çalışıyor... İşte: solda bir gün, sağda ertesi gün. Vakadaki tuzak tam olarak bu satır.

**[Asistan ekranı: VS Code, migration dosyası]** Adım 1'in migration dosyası. Dört soruya bakıyoruz: `DROP` yok, `DELETE` yok, `security invoker` yazıyor, okunan tek tablo `events`. Ve `t` alanının üretildiği satır: tarihten milisaniye sayısı çıkarılıyor. Tarih sütununun kendisine dokunulmuyor.

**[Asistan ekranı: AFAD katalog sayfası ve SQL sonucu yan yana]** Son olarak K7: bilinen depremimiz. AFAD kataloğunda tarih ve saat, bizim tablomuzda aynı deprem. Tarih aynı, saat aynı, konum aynı. K7'nin veri tarafı sağlam; ekran tarafını canlı derste uygulamada kontrol edeceğiz."

**Sahne 6 · [Eğitmen]**

"Özetleyelim: an ile gösterim ayrıdır; veritabanında UTC saklıyoruz, ekranda Türkiye saati gösteriyoruz ve bunu gereksinime yazıyoruz. Teslim alırken de tarihini bildiğimiz bir olayı kontrol ediyoruz. Kontrol sorusu: **Zaman neden UTC saklanır?** Canlı derste Adım 1'i birlikte çalıştıracağız ve migration'ı onaylamadan önce 'tarih UTC olarak mı kalıyor?' diye soracağım."

### ✅ Kontrol sorusu

**Zaman neden UTC saklanır?**

**Beklenen cevap:** UTC tek ve değişmeyen bir referanstır; farklı kaynaklardan ve zaman dilimlerinden gelen kayıtlar karışmaz, gece yarısına yakın olaylar yanlış güne düşmez. `timestamptz` anı UTC olarak saklar, ekranda Türkiye saatine (UTC+3) çevrilir. Teslimde bilinen bir depremle kontrol edilir (K7).

### 📝 Video açıklaması (YouTube)

Zamansal veride an ile gösterimin farkını, UTC saklayıp Türkiye saatiyle göstermeyi ve gün kaymasını bilinen bir depremle yakalamayı anlatıyoruz; haritaya giden milisaniye cinsinden `t` alanını tanıtıyoruz.
Dal: `lesson-5-step-1` · Prompt: Ders 5 · Adım 1 (Zaman alanı)
PostgreSQL tarih ve saat tipleri: https://www.postgresql.org/docs/current/datatype-datetime.html
Supabase veritabanı fonksiyonları: https://supabase.com/docs/guides/database/functions

---

## 5.2 Tarih filtresi ve `setFilter` (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Tarih filtresinin veriyi yeniden indirmeden, haritadaki karolar üzerinde nasıl çalıştığını ve tarihin karolara neden sayı olarak konduğunu açıklayabilirsiniz. |
| **Neden önemli (proje dili)** | Her tarih değişiminde harita yanıp sönerse kullanıcı uygulamaya güvenmez; filtre anında ve doğru günde çalışmalı. |
| **Canlı derste karşılığı** | Ders 5 · Adım 2 (Tarih filtresi) · Kabul kriterleri K1, K2, K7 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-5-step-2` (tarih aralığı seçici çalışıyor)
- [ ] Ekranda açık: tarayıcıda uygulama, geliştirici araçlarında Network sekmesi (filtre kutusunda `rpc` yazılı, liste temiz), VS Code'da filtreyi kuran dosya
- [ ] Bilinen depremin tarihi ve konumu not edilmiş (Paket hazırlığı)
- [ ] Şemalar: `paket-5-tarih-sayi`, `paket-5-iki-yol`
- [ ] Slayt: Ders 5 "Sık hatalar" tablosundan "Filtre hiçbir şey göstermiyor · Tarih MVT'de metin" satırı

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 0:30 | Eğitmen | Slayt: K1, K2 | Gereksinim |
| 3 | 2:00 | Eğitmen | Kamera | Neden: yanıp sönen harita ve güven; Paket 3'teki "haritada mı, veritabanında mı?" sorusuna dönüş |
| 4 | 4:30 | Eğitmen | Şema: `paket-5-iki-yol`, `paket-5-tarih-sayi`; slayt: sık hata | Kavram: iki yol, `setFilter`, tarih neden sayı, bitiş günü |
| 5 | 3:30 | Asistan ekranı, eğitmen anlatır | Tarayıcı + Network → VS Code → tarayıcı | Demo: aralığı daralt ve genişlet, yeni istek yok, filtre ifadesi, bilinen deprem |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış ve kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba. Önceki videoda zamanı doğru saklamayı konuştuk. Bu videonun sonunda kullanıcının seçtiği tarih aralığına göre haritanın veriyi yeniden indirmeden nasıl süzüldüğünü ve tarihin harita karolarına neden metin olarak değil, sayı olarak konduğunu bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: K1 ve K2]**

"İki kriterimiz var. K1: *Tarih aralığı seçilince sadece o aralıktaki depremler görünüyor. Aralığı daralt: noktalar azalıyor; genişlet: geri geliyor.* K2: *Filtre değişince veri yeniden indirilmiyor. Harita yanıp sönmeden, anında güncelleniyor.* K2'nin kontrolünü teknik asistan ağ sekmesinden yapacak, biz de ekranda yanıp sönme olmadığını gözümüzle göreceğiz."

**Sahne 3 · [Eğitmen]**

"Neden 'yeniden indirme yok' diye ayrı bir kriter yazdık? Çünkü kullanıcı deneyiminde küçük bir titreme büyük bir güvensizlik yaratır. Afet ekibi uzmanını düşünün: toplantıda tarih kaydırıcısıyla oynuyor, her dokunuşta harita bir saniye boşalıp yeniden doluyor. Yöneticinin aklına ilk gelen soru 'bu sistem çalışıyor mu?' olur. İçerik doğru olsa bile.

Sahada da benzerini yaşadım. Bir kurumda web haritası her filtre değişiminde sunucudan bütün katmanı yeniden istiyordu. Ofiste hızlı internetle sorun yoktu; sahadaki ekip mobil bağlantıyla açtığında her filtre yarım dakika sürdü. Ekip uygulamayı bırakıp tekrar kâğıt listelere döndü. Teknik olarak 'çalışıyordu', ama kullanılmıyordu.

Paket 3'te bir kontrol sorusu sormuştuk: filtre haritada mı, veritabanında mı? Bugün o sorunun zaman versiyonunu cevaplıyoruz."

**Sahne 4 · [Eğitmen · Ekran: `paket-5-iki-yol` şeması]**

"Şemada iki yol var. Soldaki: kullanıcı tarihi değiştirince veritabanına yeniden sor, yeni karoları indir, haritayı yeniden çiz. Sonuç doğru olur ama yavaştır ve harita yanıp söner. Sağdaki: karolar zaten tarayıcıda; her depremin tarihi de içlerinde yazılı. O hâlde haritaya sadece 'şu aralıkta olmayanları gösterme' diyoruz. Teknik adı `setFilter`. Veri yerinde durur, sadece görünüm değişir; sonuç anındadır.

Bir dakika, Paket 4'te 'saymayı veritabanına yaptır' dememiş miydik? Evet, ve ikisi çelişmiyor. **Sayı** üretiyorsak, yani bir KPI ya da rapor, bütün veriye dayanması gerektiği için veritabanına soruyoruz. **Görünümü** değiştiriyorsak, yani kullanıcının ekranda neyi gördüğünü, elimizdeki karolarda süzüyoruz. Soru şu: bu bir sayı mı, yoksa bir bakış mı?

**[Eğitmen · Ekran: `paket-5-tarih-sayi` şeması]** Şimdi ikinci kavram: tarih neden sayı? Şemanın solunda bir tarih metni var: yıl, ay, gün, saat, harfler ve iki nokta. İnsan için okunaklı. Ama haritanın filtre dili metinlerle 'büyük mü, küçük mü' karşılaştırmasını tarihe göre güvenilir yapamaz. Metin harf harf karşılaştırılır; biçim biraz farklıysa, saat dilimi eki varsa ya da yoksa, sonuç yanlış olur. Ders sayfasındaki ilk sık hata tam bu: 'Filtre hiçbir şey göstermiyor; neden: tarih MVT'de metin.'

Sağda aynı an bir sayı olarak duruyor: 1970'ten bu yana geçen milisaniye, `t` alanı. Sayılarla 'başlangıçtan büyük ya da eşit, bitişten küçük ya da eşit' sorusu tertemiz sorulur. Sayı doğrusunu düşünün: başlangıç ve bitiş iki işaret, aradaki her şey görünür. Ayrıca tarayıcının saat sistemi de zaten milisaniyeyle çalışır, yani kullanıcının seçtiği tarih de aynı dile kolayca çevrilir. Ders sayfasında bunu 'MVT'de tarih = sayı' diye özetledik.

Son bir ayrıntı, proje yöneticisinin yakalayacağı türden: **bitiş günü dahil mi?** Kullanıcı '1 Mart – 31 Mart' seçtiğinde 31 Mart akşamı olan depremi görmek ister. Bitişi '31 Mart saat 00:00' olarak alırsak o gün dışarıda kalır. Doğrusu bitişi o günün sonu, yani 23:59:59,999 olarak almak. Bir de hangi günün başı? Türkiye saatiyle mi, UTC ile mi? Kullanıcı Türkiye'de, takvimini Türkiye saatiyle okuyor. Bu tür bir ayrıntı promptta yoksa planı okurken AI'a soruyoruz: 'Bitiş günü dahil mi, gün sınırını hangi saate göre alıyorsun?'"

**Sahne 5 · [Asistan ekranı: tarayıcı, Network sekmesi açık, liste temiz · Eğitmen anlatır]**

"Asistanın ekranında `lesson-5-step-2` dalı. Sağda Network sekmesi açık, filtre kutusuna 'rpc' yazılmış ve liste temizlenmiş. Yani karo isteği gelirse burada belirecek.

**[Asistan ekranı: tarih aralığı son 5 yıl → tek bir ay]** Tarih aralığını beş yıldan tek bir aya daraltıyoruz. Noktalar anında azaldı, harita yanıp sönmedi. Network listesine bakın: yeni istek yok. K1'in ilk yarısı ve K2 tamam.

**[Asistan ekranı: aralığı geri genişlet]** Şimdi geri genişletiyoruz: noktalar geri geldi, yine yeni istek yok. K1'in ikinci yarısı tamam. Not: haritayı kaydırırsanız yeni bölgenin karoları elbette indirilir; o normal. Bizim kriterimiz 'filtre değişince'.

**[Asistan ekranı: VS Code, filtreyi kuran satır]** Kodda tek bir yere bakıyoruz: haritaya verilen filtre. Asistan okuyor: 'hepsi doğru olsun: `t` başlangıçtan büyük ya da eşit, `t` bitişten küçük ya da eşit.' Bitiş, seçilen son Türkiye gününün sonu. Burada tarih değil, `t` sayısı karşılaştırılıyor. Teknik kontrol listesindeki 'tarih filtresi yeni ağ isteği oluşturuyor mu?' maddesine de az önce ekranda 'hayır' cevabını verdik.

**[Asistan ekranı: tarayıcı, bilinen depremin gününe daraltılmış aralık, depreme tıklama]** Son olarak K7: aralığı bilinen depremimizin olduğu güne daraltıyoruz. Deprem orada, doğru yerde: gün AFAD'daki günle aynı. Uygulamada depreme tıklayınca açılan bir panel yok; saati SQL Editor'daki TSİ sütunundan karşılaştırıyoruz. Bir gün kayma olsaydı, deprem bu aralıkta hiç görünmezdi. Bu yüzden 'bilinen bir olay' testi bu kadar güçlü."

**Sahne 6 · [Eğitmen]**

"Özetleyelim: sayı üretirken veritabanına soruyoruz, görünümü değiştirirken elimizdeki karolarda süzüyoruz; tarih karolarda milisaniye sayısı olarak duruyor; bitiş günü ve gün sınırı gibi ayrıntıları planda soruyoruz. Kontrol sorusu: **Tarih MVT'ye neden sayı olarak konur?** Canlı derste aralığı birlikte daraltıp genişleteceğiz; teknik asistan ağ sekmesini ekranda gösterecek ve hepimiz 'yeni istek var mı?' sorusuna birlikte bakacağız."

### ✅ Kontrol sorusu

**Tarih MVT'ye neden sayı olarak konur?**

**Beklenen cevap:** Haritanın filtre ifadeleri "büyük/küçük" karşılaştırmasını sayılarla güvenilir biçimde yapar; metin tarih harf harf karşılaştırılır ve biçim farkı yüzünden filtre boş kalabilir. Milisaniye cinsinden `t` alanıyla "başlangıç ≤ t ≤ bitiş (gün sonu)" doğrudan sorulur, veri yeniden indirilmeden `setFilter` ile süzülür (K1, K2).

### 📝 Video açıklaması (YouTube)

Tarih aralığı filtresini veriyi yeniden indirmeden, MapLibre `setFilter` ile karolar üzerinde çalıştırmayı ve tarihin karolara neden milisaniye sayısı (`t`) olarak konduğunu anlatıyoruz.
Dal: `lesson-5-step-2` · Prompt: Ders 5 · Adım 1 ve Adım 2 (Tarih filtresi)
MapLibre stil ifadeleri: https://maplibre.org/maplibre-style-spec/expressions/
MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/

---

## 5.3 Time Slider ve Play/Pause (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Akıcı bir zaman animasyonunun nasıl kurulduğunu, neden her karede ekranın tamamının yeniden çizilmediğini ve Pause'da neyin temizlenmesi gerektiğini açıklayabilir, Prompt 6'yı kriterlerle eşleştirebilirsiniz. |
| **Neden önemli (proje dili)** | Takılan ya da Pause'a basınca durmayan bir animasyon, toplantıda anlatıcının elinden hikâyeyi alır. |
| **Canlı derste karşılığı** | Ders 5 · Adım 3 (Kaydırıcı ve Play/Pause, Prompt 6) · Kabul kriterleri K3, K4, K5 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-5-step-3` (kaydırıcı, Play/Pause, hız seçimi, 7 günlük pencere)
- [ ] Ekranda açık: tarayıcıda uygulama, React DevTools'ta "Highlight updates when components render" açık, VS Code'da animasyon bileşeni
- [ ] VS Code'da animasyon bileşeninin temizlik bölümü (`useEffect` dönüşündeki `cancelAnimationFrame`) işaretli; `lesson-5-done`'da zaman paneli hep ekranda olduğu için kapanma kodda gösterilir
- [ ] Şemalar: `paket-5-film-seridi`
- [ ] Gösterilecek prompt: Prompt 6, satır sonlarındaki K3, K4, K5 işaretleriyle

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 0:30 | Eğitmen | Slayt: K3, K4, K5 | Gereksinim |
| 3 | 1:30 | Eğitmen | Kamera | Neden: akıcılık ve kontrol; saha ekibinin her ölçümde merkezi araması |
| 4 | 5:00 | Eğitmen | Şema: `paket-5-film-seridi`; slayt: Prompt 6 | Kavram: kare kare animasyon, `requestAnimationFrame`, `useRef`, seyrek kaydırıcı, pencere, Pause'da temizlik |
| 5 | 3:30 | Asistan ekranı, eğitmen anlatır | Tarayıcı + React DevTools → VS Code → tarayıcı | Demo: Play, hızlar, yeniden çizim vurguları, Pause, bileşen kapanınca |
| 6 | 1:00 | Eğitmen | Kamera | Kapanış ve kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba. Tarih filtremiz hazır; şimdi onu harekete geçireceğiz. Bu videonun sonunda bir zaman kaydırıcısının, Play ve Pause düğmelerinin nasıl çalıştığını, animasyonun neden akıcı kaldığını ve en önemlisi Pause'a basıldığında neyin temizlenmesi gerektiğini bileceksiniz. Bu dersin ana promptu Prompt 6'yı da satır satır kriterlerle eşleştireceğiz."

**Sahne 2 · [Eğitmen · Ekran: K3, K4, K5]**

"Üç kriterimiz var. K3: *Kaydırıcı, Play/Pause ve hız seçimi var; animasyon akıcı. Hız 1 gün, 1 hafta ya da 1 ay arasında değişiyor.* K4: *Pause'da animasyon tamamen duruyor. Pause'a bas, birkaç saniye bekle, hiçbir şey kıpırdamıyor.* K5: *Animasyonda son 7 günlük pencere gösteriliyor; oynarken eski depremler ekrandan çıkıyor, yenileri giriyor.* Ders 5'in kontrol noktası da K4: Pause'a basınca animasyon tamamen duruyor mu?"

**Sahne 3 · [Eğitmen]**

"Neden akıcılık ve tam durma bu kadar önemli? Çünkü bu animasyonun amacı süs değil, anlatı. Afet ekibi uzmanı toplantıda 'bakın, şu tarihte büyük deprem oldu, sonraki haftalarda artçılar şu bölgede yoğunlaştı' diyecek. Animasyon takılırsa anlatı kopar. Pause'a bastığında durmazsa, uzman tam bir noktayı gösterirken harita kayıp gider. Kontrol anlatıcıda olmalı.

Animasyonun neden takıldığını bir saha benzetmesiyle anlatayım. Arazide ölçüm yapan bir ekip düşünün. Her bir ölçümden sonra merkezi arayıp 'bir ölçüm daha yaptım' diye rapor verse, merkez her telefonda bütün dosyayı yeniden açıp güncellese ne olur? İş durur. Doğrusu: ekip ölçümlerini defterine yazar, merkeze belirli aralıklarla toplu bilgi verir. Bizim animasyonumuz da böyle çalışmalı."

**Sahne 4 · [Eğitmen · Ekran: `paket-5-film-seridi` şeması]**

"Şemada bir film şeridi var. Animasyon aslında art arda gösterilen karelerdir. Tarayıcı saniyede yaklaşık altmış kare çizebilir. Her karede yaptığımız tek şey şu: geçerli zamanı biraz ilerletip haritanın filtresini güncellemek. Bir önceki videodaki `setFilter`'ın aynısı, sadece saniyede altmış kez.

Tarayıcıya 'sıradaki karede beni tekrar çağır' demenin adı `requestAnimationFrame`. Bir randevu gibi düşünün: her kare bir sonraki karenin randevusunu alır. Avantajı şu: tarayıcı ekranı ne zaman çizebiliyorsa o zaman çağırır, sekme arka plandayken de boşuna çalışmaz.

Şimdi saha benzetmesine dönelim. Arayüzümüz React ile yazılı. React'te ekranın hatırladığı her değer, teknik adıyla state, değiştiğinde React ilgili bileşenleri yeniden çizer. Geçerli zamanı her karede state'e yazarsak saniyede altmış kez 'merkezi aramış' oluruz; bütün arayüz yeniden çizilir ve animasyon takılır. Ders sayfasındaki sık hata bu: 'Animasyon takılıyor; neden: her karede state güncelleniyor.' Doğrusu geçerli zamanı ekibin defterine yazmak. React'teki bu deftere `useRef` denir: değeri hatırlar ama değiştiğinde ekranı yeniden çizdirmez. Her karede sadece haritanın filtresi güncellenir; harita bunu kendisi, çok hızlı yapar.

Peki kaydırıcı? Kullanıcı ilerlediğini görmeli. Kaydırıcıyı saniyede en fazla on kez güncelliyoruz; göz için yeterince akıcı, arayüz için yeterince seyrek. Şemanın kenarındaki not bu: 'merkeze belirli aralıklarla toplu bilgi'.

Hız seçimi: '1 gün per saniye', yani her gerçek saniyede haritada bir günlük zaman geçer. Bir hafta ve bir ay seçenekleri, beş yıllık veriyi birkaç dakikada izlemeyi sağlar. Pencere: her an sadece son yedi günün depremleri görünür. Filtrenin bitişi geçerli zaman, başlangıcı yedi gün öncesi. İkisi birlikte kayar, eski depremler çıkar, yenileri girer.

Ve şemanın en sonundaki kare: **Pause.** Her kare bir sonraki randevuyu aldığına göre, durdurmak için o bekleyen randevuyu iptal etmek gerekir. Teknik adı `cancelAnimationFrame`. Randevu numarası bir yerde saklanmış olmalı ki iptal edilebilsin. Bu yapılmazsa Pause düğmesi ekranda 'durdum' der ama zaman arka planda ilerlemeye devam eder. Aynı iptal kullanıcı başka bir ekrana geçtiğinde, yani bileşen kapandığında da yapılmalı; yoksa görünmeyen bir animasyon arka planda dönmeye devam eder.

**[Eğitmen · Ekran: Prompt 6 slaytı]** Promptu kriterlerle eşleştirelim. Birinci satır: kaydırıcı, Play/Pause ve üç hız — K3. İkinci satır: `requestAnimationFrame` kullan, geçerli zamanı `useRef`'te tut — K3. Üçüncü satır: her karede React state'ini değil, sadece haritanın filtresini güncelle — K3. Dördüncü satır: kaydırıcıyı saniyede en fazla 10 kez güncelle — K3. Beşinci satır: son 7 günlük pencereyi göster — K5. Altıncı satır: Pause'da ve bileşen kapanınca `cancelAnimationFrame` çağır — K4. Dört satır aynı kritere, akıcılığa hizmet ediyor. Bu tesadüf değil: akıcılık AI'ın en kolay ihmal ettiği şey olduğu için onu ayrıntılı yazdık. Plan gelince her satırın planda karşılığı var mı diye bakıyor, ✅ ya da ❌ sayıyoruz."

**Sahne 5 · [Asistan ekranı: tarayıcı, React DevTools vurguları açık · Eğitmen anlatır]**

"Asistanın ekranında `lesson-5-step-3` dalı. React DevTools'ta 'yeniden çizilen bileşeni vurgula' ayarı açık. Yani ekranda bir bileşen yeniden çizilirse etrafında renkli bir çerçeve yanıp sönecek.

**[Asistan ekranı: Play, hız 1 hafta]** Play'e basıyoruz, hız bir hafta. Noktalar akıyor: eski depremler kayboluyor, yenileri beliriyor. K5 tamam. Şimdi vurgulara bakın: çerçeve sadece kaydırıcının bulunduğu zaman panelinin etrafında yanıp sönüyor, saniyede birkaç kez. Haritanın, diğer panellerin, dashboard'un etrafında çerçeve yok. Doğru kodun görüntüsü bu. Yanlış kodda bütün ekran sürekli yanıp sönerdi.

**[Asistan ekranı: hız 1 gün → 1 ay]** Hızı bir güne düşürüyoruz: yavaş ve ayrıntılı. Bir aya çıkarıyoruz: yıllar hızla akıyor. Üç hız da çalışıyor; K3 tamam.

**[Asistan ekranı: VS Code, animasyon bileşeni]** Kodda üç yere bakıyoruz. Geçerli zamanın tutulduğu `useRef`. Her karede çağrılan fonksiyon: içinde sadece filtre güncelleniyor. Ve randevu numarasının saklandığı yer ile `cancelAnimationFrame` çağrıları: biri Pause'da, biri bileşenin temizlik bölümünde. Teknik kontrol listesinin iki maddesi burada.

**[Asistan ekranı: tarayıcı, Pause, 5 saniye bekleme]** Şimdi kontrol noktası: Pause. Basıyoruz ve bekliyoruz. Bir, iki, üç, dört, beş. Hiçbir şey kıpırdamıyor, vurgu çerçeveleri de durdu. K4 tamam.

**[Asistan ekranı: VS Code, temizlik bölümü]** Son kontrol: bileşen bir gün ekrandan kalkarsa ne olur? Bizim uygulamada zaman paneli hep açık, o yüzden bunu kodda gösteriyoruz: temizlik bölümündeki `cancelAnimationFrame`, bileşen kapanırken animasyonu da durdurur. Bu satır olmasaydı animasyon arka planda çalışmaya devam ederdi."

**Sahne 6 · [Eğitmen]**

"Özetleyelim: animasyon kare karedir; her karede sadece harita filtresi değişir; geçerli zaman deftere, yani `useRef`'e yazılır; kaydırıcı seyrek güncellenir; Pause'da ve ekran kapanınca bekleyen kare iptal edilir. Kontrol sorusu: **Animasyon durunca ne temizlenmeli?** Canlı derste Prompt 6'yı birlikte çalıştıracağız; ben satırları kriterlerle eşleştireceğim, teknik asistan React DevTools ile yeniden çizimleri gösterecek, sonra hep birlikte Pause'a basıp bekleyeceğiz."

### ✅ Kontrol sorusu

**Animasyon durunca ne temizlenmeli?**

**Beklenen cevap:** Bekleyen kare isteği `cancelAnimationFrame` ile iptal edilmeli; bunun için isteğin kimliği saklanmış olmalı. Aynı temizlik bileşen kapanınca da yapılır. Yapılmazsa Pause sonrası animasyon sürer ya da görünmeyen bir döngü arka planda çalışır (K4).

### 📝 Video açıklaması (YouTube)

Zaman kaydırıcısı ve Play/Pause'u kavram düzeyinde anlatıyoruz: kare kare animasyon (`requestAnimationFrame`), geçerli zamanı `useRef`'te tutmak, kaydırıcıyı seyrek güncellemek, 7 günlük pencere ve Pause'da `cancelAnimationFrame`.
Dal: `lesson-5-step-3` · Prompt: Ders 5 · Prompt 6
`requestAnimationFrame` (MDN): https://developer.mozilla.org/docs/Web/API/Window/requestAnimationFrame
React `useRef`: https://react.dev/reference/react/useRef
MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/

---

## 5.4 Zamansal değişimi anlatmak (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Pencereli ve birikimli gösterimin hangi soruya cevap verdiğini ayırt edebilir, büyüklüğe göre ağırlıklı ısı haritasını doğru okuyup toplantıda nasıl anlatacağınızı bilirsiniz. |
| **Neden önemli (proje dili)** | Aynı veri iki farklı gösterimle iki farklı hikâye anlatır; hangi soruyu sorduğunuzu söylemezseniz dinleyici yanlış sonuca varır. |
| **Canlı derste karşılığı** | Ders 5 · Adım 4 (Heatmap) · Kabul kriteri K6 (K5 ile karşılaştırma) |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Dal: `lesson-5-done` (heatmap ve "Birikimli" seçeneği hazır)
- [ ] Ekranda açık: tarayıcıda uygulama (Marmara geneli görünür zoom), VS Code'da heatmap katmanının tanımı, Sprint 2'deki aylık grafiğin ekran görüntüsü
- [ ] Bilinen büyük depremin tarihi not edilmiş (animasyonu o tarihin öncesinden başlatmak için)
- [ ] Şemalar: `paket-5-pencere-birikimli`
- [ ] Gösterilecek prompt: Ders 5 · Adım 4 (Heatmap) metni, K6 işaretleriyle

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Eğitmen | Kamera | Açılış |
| 2 | 0:30 | Eğitmen | Slayt: K6 | Gereksinim |
| 3 | 1:30 | Eğitmen | Kamera | Neden: aynı veri, iki hikâye; günlük ve toplam artçı grafikleri |
| 4 | 4:00 | Eğitmen | Şema: `paket-5-pencere-birikimli`; slayt: Adım 4 promptu | Kavram: pencereli ve birikimli, ısı haritası ve ağırlık, ekranda soruyu yazmak |
| 5 | 3:00 | Asistan ekranı, eğitmen anlatır | Tarayıcı → VS Code → tarayıcı | Demo: pencereli oynatma, birikimli oynatma, heatmap ağırlığı, aylık grafikle tutarlılık |
| 6 | 0:30 | Eğitmen | Kamera | Kapanış, kontrol sorusu, Perşembe hazırlığı |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**

"Merhaba, Paket 5'in son videosundayız. Animasyonumuz çalışıyor; şimdi asıl soruya geliyoruz: bununla ne anlatacağız? Bu videonun sonunda pencereli ve birikimli gösterimin farkını, büyüklüğe göre ağırlıklı ısı haritasını nasıl okuyacağınızı ve zamandaki değişimi bir toplantıda nasıl anlatacağınızı bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: K6]**

"Kriterimiz K6: *Heatmap büyüklüğe göre ağırlıklı, 'Birikimli' seçeneği var. Büyük depremlerin olduğu yer daha sıcak; Birikimli açıkken noktalar birikiyor.* Bir önceki videodaki K5'i de hatırlayın: oynarken son yedi günlük pencere gösteriliyor. Bugün bu ikisini yan yana koyacağız."

**Sahne 3 · [Eğitmen]**

"Neden iki ayrı gösterim? Çünkü aynı veri iki farklı soruya cevap verir. Büyük bir depremden sonra yayımlanan raporları hatırlayın. Genellikle iki grafik olur: biri günlük artçı sayısı, diğeri toplam artçı sayısı. Günlük grafik zamanla düşer; 'durum sakinleşiyor' der. Toplam grafik hep yükselir; 'şimdiye kadar şu kadar birikti' der. İkisi de doğru. Ama bir toplantıda yalnızca toplam grafiği gösterip 'bakın, artıyor' derseniz, dinleyiciyi korkutursunuz; yalnızca günlüğü gösterip toplam yükü gizlerseniz, kaynak ihtiyacını küçümsetirsiniz.

Proje yöneticisi olarak işimiz, hangi gösterimin hangi soruya cevap verdiğini bilmek ve bunu ekranda açıkça söylemek."

**Sahne 4 · [Eğitmen · Ekran: `paket-5-pencere-birikimli` şeması]**

"Şemanın üst yarısı pencereli gösterim. Zaman çizgisinin üzerinde yedi günlük bir pencere kayıyor; başlangıcı da bitişi de ilerliyor. Cevap verdiği soru: **'Şu hafta ne oluyor?'** Eski depremler ekrandan çıkar, sadece güncel durum görünür. Bir büyük depremden sonra hareketliliğin nasıl söndüğünü görmek için idealdir.

Alt yarı birikimli gösterim. Başlangıç sabit, sadece bitiş ilerliyor. Cevap verdiği soru: **'Bugüne kadar ne birikti?'** Noktalar ekranda kalır, üst üste yığılır. Fay hatlarının, depremlerin yıllar içinde hangi kuşakta toplandığını görmek için idealdir.

Teknik olarak fark tek bir şey: filtrenin başlangıcı kayıyor mu, sabit mi? Adım 4 promptunun ikinci satırı tam bunu söylüyor: 'Birikimli seçeneği açıkken filtre başlangıcı sabit kalsın, sadece bitiş ilerlesin.'

**[Eğitmen · Ekran: Adım 4 promptu]** Promptun birinci satırı da ısı haritasını istiyor: 'ağırlığı büyüklüğe bağla'. Isı haritası, nokta yoğunluğunu renkle gösterir; çok noktanın üst üste geldiği yer daha sıcak, daha kırmızı görünür. Ağırlık vermezsek her deprem eşit sayılır: yüz tane 2,5'luk deprem, bir tane 5'lik depremden çok daha sıcak görünür. Afet ekibi için önemli olan ise büyük depremlerin yeridir. O yüzden ağırlığı büyüklüğe bağlıyoruz. Ders sayfasındaki sık hata: 'Heatmap her yerde aynı sıcaklıkta; neden: ağırlık büyüklüğe bağlanmamış.'

Ağırlığın kendisi de bir tercihtir; büyüklük ölçeği doğrusal değildir, 5'lik bir deprem 4'lük bir depremden çok daha fazla enerji açığa çıkarır. Bu ders için 'büyük deprem daha sıcak' yeterli. Ama sunumda bu ağırlığın bir yorum olduğunu bir cümleyle söylemek, sahadan gelen birinin dürüstlüğüdür.

Son kavram: **soruyu ekranda yazın.** Birikimli açıkken ekranın bir köşesinde 'Birikimli: 2021'den bugüne' gibi bir not, pencereli modda 'Son 7 gün' notu olmalı. Dinleyici hangi soruya bakıldığını haritadan tahmin etmek zorunda kalmamalı. Bu bir sonraki dersin, Story Map'in de temel fikri: harita tek başına konuşmaz, ona bir anlatı eşlik eder."

**Sahne 5 · [Asistan ekranı: tarayıcı, Marmara geneli, pencereli mod · Eğitmen anlatır]**

"Asistanın ekranında `lesson-5-done` dalı. Animasyonu bilinen büyük depremimizin birkaç gün öncesinden başlatıyoruz, pencereli modda, hız bir gün. Önce sakin bir harita. Büyük deprem gününde bir küme beliriyor, sonraki günlerde çevresinde artçılar yoğunlaşıyor, sonra yavaş yavaş sönüyor. 'Şu hafta ne oluyor?' sorusunun cevabı bu.

**[Asistan ekranı: Birikimli açık, aynı başlangıç]** Şimdi 'Birikimli'yi açıp aynı dönemi oynatıyoruz. Bu kez noktalar gitmiyor; birikiyor. Büyük deprem bölgesi zamanla koyu bir lekeye dönüşüyor. Aynı veri, farklı hikâye. K6'nın ikinci yarısı tamam.

**[Asistan ekranı: VS Code, heatmap katmanı]** Kodda heatmap katmanına bakıyoruz. Asistan ağırlık satırını okuyor: ağırlık, depremin büyüklüğüne göre küçükten büyüğe artıyor. Teknik kontrol tamam.

**[Asistan ekranı: tarayıcı, heatmap görünümü, tüm dönem]** Bütün döneme heatmap ile bakıyoruz: en sıcak bölge büyük depremlerin olduğu yer, küçük depremlerin çok olduğu ama büyük deprem olmayan yerler daha soluk. K6'nın ilk yarısı tamam.

**[Asistan ekranı: Sprint 2 aylık grafik görüntüsü ve animasyon yan yana]** Son olarak sonuç denetimindeki 'sayılar mantıklı mı?' sorusu: Sprint 2'deki aylık grafikte yoğun görünen ay, animasyonda da yoğun görünüyor mu? Evet, o aya gelince harita belirgin biçimde kalabalıklaşıyor. İki farklı ekran aynı gerçeği anlatıyor."

**Sahne 6 · [Eğitmen]**

"Özetleyelim: pencereli gösterim 'şu an ne oluyor?', birikimli gösterim 'bugüne kadar ne birikti?' sorusuna cevap verir; ısı haritasında ağırlığı büyüklüğe bağlarız ve hangi soruya baktığımızı ekranda yazarız. Kontrol sorusu: **Birikimli ve pencereli farkı?** Perşembe'ye hazırlık olarak kendi temanızla üç adımlık bir hikâye fikri yazın ve her adım için bir kamera konumu düşünün. Canlı derste heatmap'i birlikte ekleyeceğiz ve 'bu görünüm hangi soruya cevap veriyor?' diye tartışacağız."

### ✅ Kontrol sorusu

**Birikimli ve pencereli farkı?**

**Beklenen cevap:** Pencereli gösterimde başlangıç da bitiş de ilerler, yalnızca son 7 gün görünür: "şu dönemde ne oluyor?" sorusuna cevap verir. Birikimli gösterimde başlangıç sabit kalır, yalnızca bitiş ilerler: "bugüne kadar ne birikti?" sorusuna cevap verir (K5, K6).

### 📝 Video açıklaması (YouTube)

Zamansal değişimi anlatmanın iki yolunu karşılaştırıyoruz: pencereli ve birikimli gösterim; büyüklüğe göre ağırlıklı ısı haritasını ve hangi soruya bakıldığını ekranda yazmanın önemini anlatıyoruz.
Dal: `lesson-5-done` · Prompt: Ders 5 · Adım 4 (Heatmap)
MapLibre stil katmanları (heatmap): https://maplibre.org/maplibre-style-spec/layers/
MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/
