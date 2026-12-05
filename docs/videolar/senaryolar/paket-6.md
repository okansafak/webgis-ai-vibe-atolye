# 🎬 Paket 6 · 3D ve Story Map

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: Hafta 1 sonu · Yayın: Hafta 3 Pazartesi
> Canlı ders: [Ders 6](../../dersler/ders-6.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] Kayıt ortamı: OBS 1920×1080 / 30 fps, MKV kayıt; VS Code yazı boyutu 18–20 pt; tarayıcı %125; işletim sistemi ve sohbet bildirimleri kapalı
- [ ] Demo projesi: starter deposunun `lesson-6-step-1` (3D arazi), `lesson-6-step-2` (binalar), `lesson-6-step-3` (Story Map) ve `lesson-6-done` branch'leri yerelde hazır, `npm run dev` ile çalışıyor
- [ ] `public/data/moda_buildings.geojson` ve `public/story.json` ([şablon](https://github.com/okansafak/webgis-ai-vibe-atolye/blob/main/sablonlar/proje/story.json)) depoda; story.json'daki üç bölüm (giris, depremler, moda) şablondakiyle aynı
- [ ] Supabase: atölyenin **geliştirme projesi**, `locations` ve `events` tabloları ve MVT fonksiyonları çalışıyor. `.env` dosyası ekranda açılmaz; anahtar görünürse kurguda bulanıklaştırılır ve anahtar yenilenir
- [ ] AWS Terrain karolarının yüklendiği kayıt öncesi denendi (yavaşsa kayıttan önce bir kez Moda'yı gezip önbelleği ısıtın)
- [ ] Excalidraw şemaları (yalnızca ad ve içerik; çizimi eğitmen ya da asistan hazırlar):
    - `docs/assets/semalar/paket-6-kamera.excalidraw` — bir haritanın üstünde kamera: center (boylam, enlem), zoom (yükseklik), pitch (eğim açısı, 0° tepeden), bearing (pusula yönü, 0° kuzey); yanında flyTo (yay çizen uçuş) ile easeTo (düz kayma) yolları
    - `docs/assets/semalar/paket-6-dem.excalidraw` — renkli bir PNG karo → "renk = yükseklik" kod çözme → kabarık arazi; yanında aynı karo yanlış kodlamayla okununca diken ve çukurlar
    - `docs/assets/semalar/paket-6-extrusion.excalidraw` — düz bina tabanı (poligon) yukarı çekilerek kutuya dönüşüyor; yanında üç basamaklı karar merdiveni: ölçülen yükseklik → kat × 3 m → 6 m varsayılan
    - `docs/assets/semalar/paket-6-storymap.excalidraw` — solda metin bölümleri, sağda yapışık harita; ortada "ekranın ortası" çizgisi; story.json'dan bölümlere ve kameraya oklar; "iletişim ekibi düzenler / kod değişmez" notu
- [ ] Eğitmen–asistan 20 dk ön prova: dört videonun demo sahneleri bir kez birlikte geçildi, kimin hangi cümlede ekranı değiştireceği konuşuldu

---

## 6.1 Kamera: pitch, bearing, flyTo (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Haritanın kamera konumunu dört değerle (merkez, zoom, eğim, yön) tarif edebilir, flyTo ile easeTo arasındaki farkı ayırt edebilirsiniz. |
| **Neden önemli (proje dili)** | Story Map'in her adımı aslında bir kamera konumudur; kamerayı tarif edemeyen ekip hikâyeyi de tarif edemez. |
| **Canlı derste karşılığı** | Ders 6 · Adım 3 (Story Map) ve K5: "Üç bölüm arasında kaydır: her bölümde harita başka bir yere uçuyor" |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-6-done`, tarayıcıda `localhost` üzerinde `/story` sayfası açık
- [ ] VS Code'da `public/story.json` açık, `camera` satırları görünür
- [ ] Şema: `paket-6-kamera.excalidraw`
- [ ] AI sohbetinde gösterilecek soru hazır: *"Bu projede kamera hareketi nerede yapılıyor? flyTo yerine easeTo kullansaydık kullanıcı ne fark ederdi? Kod yazma, sadece açıkla."*

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Kamera | Açılış: bu videonun sonunda ne yapabileceğiz |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: kullanıcı hikâyesi | Gereksinim: iletişim uzmanının Story Map hikâyesi |
| 3 | 1:30 | 🎤 Eğitmen | Kamera | Neden: "haritayı oraya getir" cümlesinin belirsizliği, sahadan örnek |
| 4 | 3:30 | 🎤 Eğitmen | Şema `paket-6-kamera` | Kavram: center, zoom, pitch, bearing; flyTo, easeTo, jumpTo |
| 5 | 3:00 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | Tarayıcı + VS Code + AI sohbeti | Demo: haritayı elle eğip çevirme, story.json'daki kameralar, AI'a farkı açıklatma |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış: kontrol sorusu, canlı ders habercisi |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba. Üçüncü sprintin ikinci gününe hazırlanıyoruz. Bu videonun sonunda bir haritanın 'nereye baktığını' dört değerle tarif edebileceksiniz: merkez, zoom, eğim ve yön. Bir de haritanın bir yerden başka bir yere nasıl gittiğini, yani uçmakla kaymak arasındaki farkı göreceğiz. Bu dört değer, perşembe günü kuracağımız Story Map'in alfabesi."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi slaytı]**
"Bu paketin kullanıcı hikâyesi şöyle: *Bir belediye iletişim uzmanı olarak, Kadıköy'ün arazisini, binalarını ve deprem verisini kaydırdıkça ilerleyen bir hikâyede göstermek istiyorum; böylece vatandaşa bölgenin deprem riskini harita bilgisi gerektirmeden anlatabilirim.* Altını çizdiğim kelime 'kaydırdıkça'. Vatandaş haritayı kendisi gezmeyecek; biz onu adım adım doğru yere götüreceğiz. Onu götürecek olan da kamera."

**Sahne 3 · [Eğitmen]**
"Neden kamerayı bu kadar ciddiye alıyoruz? Çünkü 'haritayı Moda'ya getir' cümlesi bir gereksinim değil, bir dilektir. Ne kadar yakın? Tepeden mi, eğik mi? Kuzey yukarıda mı, yoksa sahil şeridi önümüzde mi? Bunların hepsi ayrı bir karar.

Sahadan bir örnek vereyim. Sunum hazırladığımız projelerde sık yaşadığımız bir şey var: müşteri 'şu ekranı aynen geçen toplantıdaki gibi göster' der, ekip haritayı elle aynı yere getirmeye çalışır, hiçbir zaman tam tutturamaz. Çözüm basittir: her görünümü sayılarla kaydetmek. Merkezi şu, zoom'u şu, eğimi şu. O andan sonra 'geçen toplantıdaki görünüm' bir his değil, bir kayıttır. Story Map'te yapacağımız şey de tam bu: her hikâye adımı için kameranın sayılarını bir yere yazmak."

**Sahne 4 · [Eğitmen · Ekran: `paket-6-kamera` şeması]**
"Şemaya bakalım. Haritanın üstünde bir kamera düşünün, bir drone gibi.

Birinci değer **merkez**, yani kameranın tam altındaki nokta. Burada GIS'çilerin en çok dikkat etmesi gereken bir ayrıntı var: web haritalarında merkez önce boylam, sonra enlem yazılır. Kadıköy için 29,03 ve 40,99. Biz alışkanlıkla 'enlem, boylam' deriz; AI da bazen karıştırır. Sırayı ters yazarsanız harita sizi Kadıköy yerine Suudi Arabistan çöllerine götürür. Hikâyede 'Moda' diyen bölüm Moda'yı göstermiyorsa ilk bakacağınız yer burası.

İkinci değer **zoom**, yani kameranın yüksekliği. Küçük sayı uzaktan, büyük sayı yakından bakar. 8 civarı bütün Marmara'yı, 13 Kadıköy'ü, 16 Moda'nın sokaklarını gösterir.

Üçüncüsü **pitch**, eğim. Sıfır derece tam tepeden bakmaktır, klasik harita görünümü. Eğimi arttırdıkça kamera ufka doğru yatar, şehir bir maketi yandan görür gibi görünür. 3D arazi ve binalar ancak eğik bakınca anlam kazanır; tepeden bakınca bir binanın yüksekliğini göremezsiniz.

Dördüncüsü **bearing**, yön. Pusula gibi düşünün: sıfır kuzey yukarıda demektir. 30 derece verirseniz harita saat yönünde döner. Sahil şeridini ya da bir caddeyi izleyiciye 'önünden geçiyormuş gibi' göstermek için kullanılır.

Bu dördü bir arada bir **kamera konumu** eder. Şimdi ikinci soru: kamera bir konumdan diğerine nasıl gider? Üç yol var.

**jumpTo** ışınlanmaktır: harita bir anda yeni yerdedir. Hızlıdır ama izleyici nerede olduğunu kaybeder.

**easeTo** kaymaktır: harita eski konumdan yenisine düz bir çizgide, yumuşakça geçer. Yakın iki nokta arasında, örneğin Moda'dan Kalamış'a geçerken çok iyi çalışır.

**flyTo** uçmaktır: harita önce biraz uzaklaşır, yay çizerek ilerler, sonra hedefe alçalır. Uzak iki nokta arasında, örneğin bütün Marmara görünümünden Moda'nın sokaklarına inerken izleyici yolculuğu takip edebilir, 'nereden nereye geldik' duygusunu kaybetmez.

Kural kabaca şöyle: uzak mesafe ve bağlam değişiyorsa flyTo, yakın mesafe ve küçük ayar ise easeTo. Bizim hikâyemiz Kadıköy'den Marmara'ya, oradan Moda'ya gidiyor; o yüzden promptta flyTo istiyoruz."

**Sahne 5 · [Asistan ekranı: tarayıcıda `/story` sayfası, `lesson-6-done`]**
"Şimdi bitmiş hâline bakalım. Asistanımız önce haritayı elle eğiyor: farenin sağ tuşuyla sürükleyince harita hem eğiliyor hem dönüyor. Gördüğünüz gibi pitch ve bearing değişiyor, merkez aynı kalıyor.

**[Asistan ekranı: VS Code'da `public/story.json`, `camera` satırları vurgulu]**
Bu dosya hikâyenin kendisi. Her bölümün bir `camera` satırı var. Birinci bölümde merkez 29,03 ve 40,99, zoom 13, eğim ve yön sıfır: Kadıköy'e tepeden bakış. İkinci bölümde zoom 8,5, eğim 30: bütün Marmara'ya hafif eğik bakış. Üçüncü bölümde Moda, zoom 16, eğim 60, yön 30: sokak seviyesine yakın, eğik ve dönmüş bir görünüm. Dikkat edin, burada kod yok; sadece sayılar var. Az önce şemada anlattığım dört değer, aynen.

**[Asistan ekranı: tarayıcı, bölümler arasında kaydırma]**
Asistan şimdi aşağı kaydırıyor. İkinci bölüme gelince harita Kadıköy'den yükseliyor, Marmara'ya açılıyor; üçüncü bölümde Moda'ya alçalıyor. Bu yay çizen hareket flyTo.

**[Asistan ekranı: AI sohbeti, hazır soru]**
Şimdi kodu okumak yerine AI'a soruyoruz: 'Bu projede kamera hareketi nerede yapılıyor? flyTo yerine easeTo kullansaydık kullanıcı ne fark ederdi? Kod yazma, sadece açıkla.' Cevabı birlikte okuyalım. AI hareketin Story Map bileşeninde yapıldığını, easeTo ile haritanın Marmara'dan Moda'ya yükselmeden düz kayacağını, uzak mesafede bunun izleyicinin yönünü kaybettirebileceğini söylüyor. Bu cevap bizim şemamızla uyuşuyor mu? Uyuşuyor. İşte kod okumadan denetim böyle yapılır: AI'a açıklatırız, açıklamayı bildiğimizle karşılaştırırız."

**Sahne 6 · [Eğitmen]**
"Toparlayalım. Bir kamera konumu dört değerdir: merkez, zoom, eğim, yön. Merkezde önce boylam gelir. Kamera bir yerden diğerine ya ışınlanır, ya kayar, ya uçar. Kontrol sorumuz: **flyTo ile easeTo farkı nedir?** Cevabınızı perşembe derse getirin. Derste bu kamera konumlarını story.json'a koyacağız ve kod değişmeden hikâyeyi değiştireceğiz. Bir sonraki videoda kameranın altına bir zemin koyuyoruz: 3D arazi."

### ✅ Kontrol sorusu

**`flyTo` ile `easeTo` farkı?**

**Beklenen cevap:** easeTo kamerayı eski konumdan yenisine düz ve yumuşak bir geçişle kaydırır; yakın mesafeler ve küçük ayarlar için uygundur. flyTo önce uzaklaşıp yay çizerek hedefe alçalır; uzak konumlar arasında izleyicinin nereden nereye gittiğini takip etmesini sağlar, bu yüzden Story Map'te tercih edilir.

### 📝 Video açıklaması (YouTube)

Bir harita görünümünü dört değerle tarif ediyoruz: merkez (önce boylam), zoom, pitch ve bearing. jumpTo, easeTo ve flyTo farkını Kadıköy → Marmara → Moda hikâyesi üzerinden görüyoruz.
Branch: `lesson-6-done` · İlgili prompt: Ders 6 · Prompt 7 (Story Map)
Kaynaklar: MapLibre GL JS belgeleri https://maplibre.org/maplibre-gl-js/docs/ · Story şablonu: `sablonlar/proje/story.json`

---

## 6.2 DEM ve 3D arazi (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Bir yükselti (DEM) karosunun nasıl 3D araziye dönüştüğünü anlar, bozuk arazinin en sık nedenini (yanlış kodlama) ekrana bakarak tanırsınız. |
| **Neden önemli (proje dili)** | Arazi, hikâyenin zeminidir; zemin bozuksa üzerindeki bütün veriye güven sarsılır. |
| **Canlı derste karşılığı** | Ders 6 · Adım 1 (3D arazi) · K1 (arazi ve gölgelendirme, aç/kapa düğmesi) ve K2 (yükselti atfı) |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-6-step-1`, tarayıcıda harita açık, Kadıköy–Çamlıca yönü görünür
- [ ] Tarayıcıda yeni sekmede bir Terrarium karosu açık (renkli PNG), adres çubuğu yakın plan
- [ ] VS Code'da raster-dem kaynağının tanımlandığı dosya açık (`encoding`, `tileSize`, `maxzoom` satırları görünür)
- [ ] Şema: `paket-6-dem.excalidraw`
- [ ] Gösterilecek prompt: Ders 6 · Adım 1 promptu
- [ ] AI sohbetinde hazır soru: *"Bu raster-dem kaynağında encoding satırı ne işe yarıyor? Silseydik ne olurdu? Kod yazma, sadece açıkla."*

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Kamera | Açılış |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: K1–K2 | Gereksinim: arazi, gölgelendirme, düğme, atıf |
| 3 | 2:00 | 🎤 Eğitmen | Kamera | Neden: düz harita ile arazinin anlattığı fark; sahadan örnek |
| 4 | 4:30 | 🎤 Eğitmen | Şema `paket-6-dem` | Kavram: DEM, renkle kodlanmış yükselti, encoding, exaggeration, hillshade, atıf |
| 5 | 3:30 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | Tarayıcı + VS Code + AI sohbeti | Demo: karonun kendisi, prompt ile kaynak tanımı, eğik bakış, düğme, atıf |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba. Bu videonun sonunda haritanın altındaki zemini, yani araziyi üç boyutlu hâle getirmenin mantığını bileceksiniz. Bir yükselti verisinin bilgisayara nasıl geldiğini, haritanın onu nasıl okuduğunu ve okurken en sık nerede yanıldığını göreceğiz. En önemlisi: arazinin doğru mu bozuk mu olduğunu kod okumadan, ekrana bakarak anlayabileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: K1 ve K2 slaytı]**
"Canlı derste iki kabul kriterimiz var. K1: 3D arazi ve gölgelendirme var, bir düğmeyle açılıp kapanıyor; haritayı eğdiğimizde tepeler kabarık, diken ya da çukur yok. K2: arazi verisinin atfı haritada görünüyor. İkincisini küçümsemeyin; birazdan neden önemli olduğunu konuşacağız."

**Sahne 3 · [Eğitmen]**
"Kadıköy düz bir yer değil. Sahilden içeri doğru yükselen bir yamaç var, kuzeyde Çamlıca tepeleri, karşıda Adalar. Düz bir haritada bu bilgi kaybolur. Vatandaşa 'bu park bir tepenin üstünde, toplanma alanına yokuş yukarı yürüyeceksiniz' demek istiyorsak araziyi göstermemiz gerekir.

Sahadan bir örnek. Arazi modeli kullanan projelerde sık yaşanan bir sorun var: model ekranda güzel görünür, toplantıda biri 'bu vadi burada mıydı?' diye sorar. İncelenince yükselti verisinin yanlış biçimde okunduğu, bazı yerlerin olmayan çukurlar ve sivri tepeler gösterdiği anlaşılır. O andan sonra salondaki herkes modeldeki diğer her şeyi de sorgulamaya başlar. Zemin bozuksa üstüne koyduğunuz binalara da, depremlere de güvenilmez. Bu yüzden bugünkü ilk denetim sorumuz şu olacak: arazi gerçek dünyaya benziyor mu?"

**Sahne 4 · [Eğitmen · Ekran: `paket-6-dem` şeması]**
"Şemaya bakalım. DEM, sayısal yükseklik modeli demek. Her CBS'çi bilir: bir ızgara, her hücrede bir yükseklik değeri. Masaüstü CBS'te bunu bir GeoTIFF olarak açarız. Web'de ise işler biraz farklı: tarayıcı GeoTIFF'i doğrudan okumakta zorlanır ama resim dosyasını çok iyi okur. O yüzden yükseklik değerleri **renklere** dönüştürülür ve sıradan PNG karolar olarak sunulur. Her pikselin kırmızı, yeşil ve mavi değerleri bir araya gelince o noktanın yüksekliğini verir.

Biz AWS'nin ücretsiz yükselti karolarını kullanıyoruz; anahtar gerektirmiyor. Bu karolar 'Terrarium' denen bir kurala göre renklendirilmiş.

Şimdi en önemli nokta. Renkten yüksekliğe geçmenin tek bir kuralı yok; farklı sağlayıcılar farklı formüller kullanır. MapLibre'ye 'bu karolar Terrarium kuralıyla kodlanmış' demezsek kendi varsayılan kuralını uygular ve renkleri yanlış yükseklik olarak okur. Sonuç şemanın sağ tarafındaki gibi olur: dağlar diken diken, düzlükler çukur çukur. Ders sayfasında teknik not olarak geçen `encoding: 'terrarium'` satırı tam olarak bu. Teknik asistanın kontrol listesinin ilk maddesi de bu satır. Siz kod okumayacaksınız; ama haritayı eğip diken ve çukur görürseniz 'kodlama satırına bakalım' demeniz yeterli.

İkinci kavram **exaggeration**, yani abartma. Kadıköy'ün tepeleri birkaç yüz metre; gerçek oranla gösterince neredeyse düz görünür. 1,5 kat abartma tepeleri okunur hâle getirir. Ama bu da bir varsayımdır; sunumda 'yükseklik 1,5 kat abartılmıştır' demek dürüstlüktür.

Üçüncü kavram **hillshade**, yamaç gölgelendirmesi. Masaüstü CBS'ten tanıdığınız şey: güneş belirli bir açıdan vuruyormuş gibi yamaçları aydınlatır ya da gölgeler. Tepeden bakarken bile araziyi hissettirir.

Dördüncüsü **maxzoom**. Yükselti karoları belirli bir yakınlığa kadar üretilmiş; daha yakına gidince harita aynı karoyu büyütür. Bu sınırı doğru vermek gereksiz istekleri önler.

Son olarak **atıf**. Kullandığımız her verinin kaynağını haritada gösteririz. Hem lisans gereği hem güven için. Sahadaki toplantıda 'bu yükseklik nereden geliyor?' sorusunun cevabı haritanın köşesinde yazıyorsa tartışma orada biter.

Bu beş kavramı denetim sorularına çevirelim, çünkü derste ekrana bakarak bunları soracaksınız. Haritayı eğdiğimde tepeler yumuşak mı, yoksa diken ya da çukur var mı? Varsa kodlama. Tepeler hiç görünmüyor mu? Abartma çok düşük ya da arazi açık değil. Tepeden bakınca yamaçları seçebiliyor muyum? Gölgelendirme. Köşede kaynak yazıyor mu? Atıf. Hiçbiri kod okumayı gerektirmiyor; hepsi bir CBS uzmanının gözüyle cevaplanır."

**Sahne 5 · [Asistan ekranı: tarayıcıda tek bir Terrarium karosu]**
"Asistanımız önce tek bir karoyu açtı. Gördüğünüz gibi bu bir harita değil, tuhaf renkli bir resim. Deniz bir renk, kara başka bir renk. İşte yükseklik bu renklerin içinde saklı.

**[Asistan ekranı: Ders 6 · Adım 1 promptu]**
Şimdi canlı derste kullanacağımız prompta bakalım. Satır satır kriterlere bağlı: raster-dem kaynağı, karo adresi, `encoding 'terrarium'`, tileSize 256, maxzoom 15; ardından 1,5 abartma, hillshade, düğme ve 'atfı haritada göster'. Gördüğünüz gibi kodlama satırını promptta açıkça yazıyoruz; AI'ın tahminine bırakmıyoruz. İyi şartname budur.

**[Asistan ekranı: VS Code, `lesson-6-step-1` dalında kaynak tanımı]**
Bu da AI'ın ürettiği karşılık. Asistan dört satırı işaret ediyor: karo adresi, encoding, tileSize, maxzoom. Promptta ne istediysek burada var mı? Var.

**[Asistan ekranı: AI sohbeti, hazır soru]**
Satırın ne işe yaradığını AI'a da soruyoruz: 'encoding satırı ne işe yarıyor, silseydik ne olurdu?' AI, renklerin yüksekliğe çevrilme kuralını belirlediğini ve silinirse varsayılan kuralla okunacağı için arazinin bozulacağını söylüyor. Şemamızla aynı.

**[Asistan ekranı: tarayıcı, harita eğik, Çamlıca yönü]**
Şimdi haritayı eğiyoruz. Tepeler kabarık, yamaçlar gölgeli; diken yok, çukur yok. K1'in ilk yarısı tamam. Asistan düğmeye basıyor: harita düzleşiyor. Tekrar basıyor: arazi geri geliyor. K1 tamam. **[Asistan ekranı: atıf alanı yakın plan]** Sağ alttaki atıf alanında yükselti kaynağı yazıyor. K2 tamam.

Bir not: AWS karoları bazen yavaş gelir. Ekranınızda arazi geç beliriyorsa bu bir hata değil; ders sayfasındaki sık hatalar tablosunda çözümü var: maxzoom'u düşürmek, gerekirse gölgelendirmeyi kapatmak."

**Sahne 6 · [Eğitmen]**
"Özetle: yükseklik web'e renkli resimler olarak gelir; haritaya bu renkleri hangi kuralla okuyacağını söylemezsek arazi bozulur. Abartma ve gölgelendirme okunurluk içindir ve abartmayı belirtmek dürüstlüktür. Atıf her zaman görünür. Kontrol sorumuz: **encoding unutulursa ne olur?** Derste ilk adımımız tam olarak bu araziyi kurmak olacak. Bir sonraki videoda bu zeminin üstüne binaları dikiyoruz."

### ✅ Kontrol sorusu

**`encoding` unutulursa ne olur?**

**Beklenen cevap:** MapLibre karolardaki renkleri varsayılan (farklı) bir kuralla yüksekliğe çevirir; yükseklikler yanlış okunur ve arazi diken diken ya da çukur çukur görünür. Terrarium karoları için `encoding: 'terrarium'` açıkça yazılmalıdır.

### 📝 Video açıklaması (YouTube)

Yükselti verisinin web'e renkli PNG karolar olarak nasıl geldiğini, Terrarium kodlamasını, abartma, hillshade ve atıfı anlatıyoruz; bozuk arazinin nedenini ekrana bakarak tanımayı öğreniyoruz.
Branch: `lesson-6-step-1` · İlgili prompt: Ders 6 · Adım 1 (3D arazi)
Kaynaklar: AWS Terrain Tiles https://registry.opendata.aws/terrain-tiles/ · MapLibre Style Spec (raster-dem, terrain, hillshade) https://maplibre.org/maplibre-style-spec/ · MapLibre GL JS https://maplibre.org/maplibre-gl-js/docs/

---

## 6.3 Bina extrusion (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Düz bina poligonlarının yüksekliğe göre nasıl 3D kutulara dönüştüğünü ve yüksekliği bilinmeyen binalar için hangi sırayla varsayım yapıldığını açıklayabilirsiniz. |
| **Neden önemli (proje dili)** | Eksik veriyle yapılan her varsayım görünür yazılmazsa, modelin tamamına güven tek bir soruyla çöker. |
| **Canlı derste karşılığı** | Ders 6 · Adım 2 (Binalar) · K3 (Moda'da 3D binalar, sadece yakın zoomda) ve K4 (düz bina yok, yükseklikler mantıklı) |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-6-step-2`, tarayıcıda Moda zoom 16 civarı, eğik görünüm
- [ ] VS Code'da `public/data/moda_buildings.geojson` (bir bina kaydının `height` ve `height_source` alanları görünür) ve fill-extrusion katmanının tanımlandığı dosya açık
- [ ] Şema: `paket-6-extrusion.excalidraw`
- [ ] Gösterilecek prompt: Ders 6 · Adım 2 promptu
- [ ] AI sohbetinde hazır soru: *"moda_buildings.geojson'da height_source alanına göre kaç binanın yüksekliği ölçüm, kaçı kat × 3 m, kaçı tahmin? Kod yazma, sadece sayıları ve nasıl saydığını söyle."* (asistan cevabı provada bir kez doğrular)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Kamera | Açılış |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: K3–K4 | Gereksinim |
| 3 | 1:30 | 🎤 Eğitmen | Kamera | Neden: sahadan vaka "Bu bina neden bu kadar yüksek?" |
| 4 | 3:30 | 🎤 Eğitmen | Şema `paket-6-extrusion` | Kavram: extrusion, yükseklik merdiveni (coalesce), renk, zoom sınırı, atıf |
| 5 | 3:00 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | VS Code + tarayıcı + AI sohbeti | Demo: veri kaydı, prompt, katman, Moda'da yaklaşma/uzaklaşma |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba. Bu videonun sonunda Moda'nın binalarını haritada nasıl yükselttiğimizi, daha önemlisi yüksekliği bilinmeyen bir binaya ne yaptığımızı açıklayabileceksiniz. Teknik kısmı kısa; asıl konu bir proje yönetimi konusu: eksik veriyle dürüst çalışmak."

**Sahne 2 · [Eğitmen · Ekran: K3 ve K4 slaytı]**
"İki kabul kriterimiz var. K3: Moda'nın binaları 3D, sadece yakın zoomda görünüyor; yaklaştıkça yükseliyor, renk yükseklikle koyulaşıyor, uzaklaşınca kayboluyor. K4: yüksekliği bilinmeyen binalar da düz değil ve yükseklikler mantıklı; bildiğiniz bir yapı çevresine göre makul boyda. K4'ün ikinci yarısı, yani 'mantıklı mı?' sorusu, sizin CBS deneyiminizle cevaplanacak bir soru."

**Sahne 3 · [Eğitmen]**
"Neden bu konuyu ayrı bir videoya değer görüyoruz? Bir vaka anlatayım. Bir belediye için 3D şehir modeli ve kentsel dönüşüm sunumu hazırlanıyor. İstek basit: 'Bütün binalar 3D gösterilsin.' Ama yükseklik verisi binaların yalnızca bir kısmında var. Ekip eksik binalar için 'kat sayısı çarpı 3 metre' varsayımı yapıyor, mantıklı bir varsayım, ama bunu hiçbir yere yazmıyor. Meclis sunumunda bir üye, bildiği bir binanın neden olduğundan alçak göründüğünü soruyor. Salonda kimse yüksekliklerin nereden geldiğini açıklayamıyor. O tek soruyla modelin tamamına güven sarsılıyor.

Varsayım yapmak suç değil; her projede yaparız. Suç olan, varsayımı saklamak. Bugün aynı varsayımı kullanacağız, tek farkla: açıkça yazacağız."

**Sahne 4 · [Eğitmen · Ekran: `paket-6-extrusion` şeması]**
"Şemanın sol tarafı: elimizde binaların taban poligonları var, CBS'te her gün gördüğünüz düz çokgenler. **Extrusion**, Türkçesiyle 'yukarı çekme', bu tabanı belirli bir yüksekliğe kadar dikey olarak uzatıp bir kutuya dönüştürmektir. MapLibre'de bunun için özel bir katman tipi var: fill-extrusion. Her binanın ne kadar yükseleceğini bir öznitelikten okur.

Verimiz Overture Maps'ten geliyor; Moda çevresinde küçük bir kutu. Overture'da iki ilgili alan var: `height`, yani ölçülmüş yükseklik, ve `num_floors`, kat sayısı. Sorun şu: bu alanlar birçok binada boş. Starter dosyasında bu boşluklar veri hazırlanırken dolduruldu ve her binaya, yüksekliğin nereden geldiğini söyleyen bir `height_source` alanı eklendi.

Şemanın sağındaki merdivene bakalım. Bir binanın yüksekliğini bulmak için üç basamak var:
Birinci basamak: ölçülmüş yükseklik varsa onu kullan.
İkinci basamak: yoksa kat sayısı çarpı 3 metre.
Üçüncü basamak: o da yoksa varsayılan 6 metre, yani yaklaşık iki katlı bir bina.

Bu merdivenin teknik adı **coalesce**: 'sırayla bak, ilk dolu olanı al' demek. Promptta tam bu ifade yazıyor. Bunu bir proje toplantısında karar tablosu olarak yazardınız; burada aynı kararı haritaya veriyoruz.

Eksik yükseklik için bu merdiveni koymazsak ne olur? Yüksekliği boş binalar sıfır yükseklikle çizilir, yani yerde yatar. K4'te 'hiç düz bina yok' dememizin nedeni bu.

Üç küçük ayrıntı daha. **Renk**: binalar yükseldikçe koyulaşıyor; bu sayede yüksek yapılar eğik bakmadan da fark ediliyor. **Zoom sınırı**: binalar sadece zoom 15 ve üzerinde görünüyor. Bütün İstanbul ölçeğinde binlerce kutu çizmek hem okunmaz hem tarayıcıyı yorar; mahalle ölçeğine gelince binalar beliriyor. **Atıf**: binaların kaynağı Overture; atıf zorunlu ve haritada görünmeli."

**Sahne 5 · [Asistan ekranı: VS Code, `moda_buildings.geojson` içinde bir bina kaydı]**
"Asistanımız veri dosyasından bir binayı açtı. `height` alanında 15, `height_source` alanında 'kat × 3 m' yazıyor: Overture'da ölçüm yoktu, kat sayısı 5'ti; beş çarpı üç, 15 metre. Ne ölçümü ne kat sayısı olan binalara dosyada 12 m tahmin yazıldı; bu yüzden prompttaki 6 m bu dosyada devreye girmez, kendi verinizde girer.

**[Asistan ekranı: AI sohbeti, hazır soru]**
Kaç binada yükseklik eksik, bunu da AI'a soruyoruz. AI `height_source` alanını sayıyor: 6 bina ölçüm, 468 bina kat × 3 m, 2.634 bina 12 m tahmin. Bu sayıyı neden istiyoruz? Çünkü README'ye yazacağımız cümle şu olacak: 'Binaların şu kadarında yükseklik kat sayısından tahmin edilmiştir, şu kadarında varsayılan bir yükseklik kullanılmıştır.' Sahadaki vakada eksik olan cümle tam olarak bu.

**[Asistan ekranı: Ders 6 · Adım 2 promptu]**
Prompta bakalım: fill-extrusion katmanı ← K3; coalesce ifadesi ← K4; renk ve zoom 15 ← K3. Altındaki not da önemli: 'Sondaki 6, hiç bilgi olmayan binalar için varsayılan 6 metredir; bu varsayım README'ye yazılmalıdır.'

**[Asistan ekranı: VS Code, `lesson-6-step-2` dalında katman tanımı]**
AI'ın ürettiği katmanda asistan iki yeri gösteriyor: yükseklik satırında merdivenin üç basamağı aynı sırayla var; minimum zoom 15. Teknik kontrol listesindeki 'coalesce ile varsayılan verilmiş mi?' sorusunun cevabı evet.

**[Asistan ekranı: tarayıcı, Moda'ya yaklaşma ve uzaklaşma]**
Şimdi ekrana bakıyoruz. Kadıköy ölçeğinde bina yok. Moda'ya yaklaşıyoruz, zoom 15'i geçince binalar beliriyor. Eğiyoruz: binalar yükseliyor, yüksek olanlar daha koyu. Uzaklaşıyoruz: kayboluyorlar. K3 tamam. Şimdi K4 için sizin gözünüze ihtiyaç var: Moda'nın konut dokusunda gökdelen var mı? Yerde yatan bina var mı? Bildiğiniz bir yapı çevresine göre makul boyda mı? Bu soruyu yazılımcı cevaplayamaz, bölgeyi bilen cevaplar."

**Sahne 6 · [Eğitmen]**
"Özetle: bina tabanını yüksekliğe göre yukarı çekiyoruz. Yükseklik yoksa sıra şu: ölçülen yükseklik, yoksa kat çarpı üç metre, o da yoksa altı metre. Ve bu bir varsayım; README'de ve hikâyede görünür yazılır. Kontrol sorumuz: **Boş yükseklik nasıl ele alınır?** Derste bu katmanı birlikte kuracağız ve 'yükseklikler mantıklı mı?' sorusunu hep birlikte soracağız. Son videoda bütün bu parçaları bir hikâyede birleştiriyoruz."

### ✅ Kontrol sorusu

**Boş yükseklik nasıl ele alınır?**

**Beklenen cevap:** Sırayla bakılır (coalesce): ölçülmüş `height` varsa o, yoksa kat sayısı × 3 m, o da yoksa varsayılan 6 m kullanılır; böylece hiçbir bina yerde yatmaz. Bu bir varsayımdır ve README'de, mümkünse hikâyede de görünür biçimde belgelenir.

### 📝 Video açıklaması (YouTube)

Overture Maps bina poligonlarını fill-extrusion ile 3D'ye çeviriyor, yüksekliği eksik binalar için "ölçülen → kat × 3 m → 6 m" sırasını kuruyor ve bu varsayımı belgelemenin neden şart olduğunu bir sahadan vakayla anlatıyoruz.
Branch: `lesson-6-step-2` · İlgili prompt: Ders 6 · Adım 2 (Binalar)
Kaynaklar: MapLibre Style Spec (fill-extrusion, coalesce) https://maplibre.org/maplibre-style-spec/ · Overture Maps https://docs.overturemaps.org/

---

## 6.4 Scroll tabanlı Story Map (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Kaydırdıkça ilerleyen bir Story Map'in parçalarını (metin bölümleri, yapışık harita, story.json, bölüm algılama) tanır ve hikâyenin neden koddan ayrı bir dosyada durduğunu açıklayabilirsiniz. |
| **Neden önemli (proje dili)** | Metni ve kamerayı koddan ayırmak, iletişim ekibinin yazılımcı beklemeden hikâyeyi düzenleyebilmesi demektir. |
| **Canlı derste karşılığı** | Ders 6 · Adım 3 (Prompt 7) ve Adım 4 · K5 (kaydırdıkça kamera ve katmanlar değişiyor), K6 (story.json'dan düzenleme), K7 (mobil düzen), K8 (zamanlı adımda animasyon) |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-6-done`, tarayıcıda `/story` sayfası en başta
- [ ] VS Code'da `public/story.json` açık, yan yana tarayıcı (bölünmüş ekran)
- [ ] Tarayıcı geliştirici araçlarında cihaz görünümü (dar ekran) hazır, kayıt başlamadan kapalı
- [ ] Şema: `paket-6-storymap.excalidraw`
- [ ] Gösterilecek prompt: Ders 6 · Prompt 7
- [ ] AI sohbetinde hazır soru: *"Story Map bileşeni yeni bir harita mı oluşturuyor, yoksa mevcut harita bileşenini mi kullanıyor? Bir bölümden çıkınca deprem animasyonu duruyor mu? Kod yazma, sadece açıkla."*
- [ ] Demo sonunda story.json değişikliği geri alınacak (`git checkout public/story.json`)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Bitmiş Story Map (asistan kaydırır) | Açılış: bugünün hedefi |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: kullanıcı hikâyesi, K5–K8 | Gereksinim |
| 3 | 2:00 | 🎤 Eğitmen | Kamera | Neden: hikâye ile harita farkı; içerik ve kodun ayrılması |
| 4 | 4:30 | 🎤 Eğitmen | Şema `paket-6-storymap` | Kavram: sticky harita, bölümler, story.json alanları, bölüm algılama, zamanlı adım, mobil |
| 5 | 3:30 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | VS Code + tarayıcı + AI sohbeti | Demo: Prompt 7 eşleştirme, story.json canlı değişiklik, dar ekran, AI'a denetim sorusu |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen · Ekran: asistan bitmiş Story Map'i yavaşça kaydırıyor]**
"Merhaba. Ekranda gördüğünüz, perşembe akşamının hedefi: kaydırdıkça ilerleyen bir harita hikâyesi. Kadıköy'ün yeşil alanları, son bir yılın depremleri, Moda'nın yapı dokusu. Bu videonun sonunda bu sayfanın hangi parçalardan oluştuğunu ve hikâyenin neden koddan ayrı bir dosyada durduğunu açıklayabileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi ve K5–K8]**
"Kullanıcı hikâyemizi hatırlayalım: *Bir belediye iletişim uzmanı olarak, Kadıköy'ün arazisini, binalarını ve deprem verisini kaydırdıkça ilerleyen bir hikâyede göstermek istiyorum.* Bu videoyla ilgili kriterler: K5, `/story` adresinde kaydırdıkça kamera ve katmanlar değişiyor. K6, hikâye story.json'da, kod değişmeden düzenlenebiliyor. K7, mobilde harita üstte, metin altta. K8, zamanlı adımda deprem animasyonu oynuyor."

**Sahne 3 · [Eğitmen]**
"Bir haritayla bir hikâye arasındaki fark ne? Harita bir veri sunar ve 'buyrun, keşfedin' der. Hikâye ise bir sıra kurar: önce bunu gör, sonra şunu, en sonunda bu sonuca var. Vatandaş haritada ne arayacağını bilmez; hikâye ona yolu gösterir.

İkinci soru daha çok proje yöneticisini ilgilendiriyor: bu hikâyeyi kim yazacak, kim güncelleyecek? Belediyenin iletişim birimi. Onlar kod bilmiyor ve bilmek zorunda da değiller.

Sahadan bir örnek. Kurumsal bir web haritası projesinde metinler ve harita görünümleri doğrudan koda gömülmüştü. Basın birimi bir yazım hatasını düzeltmek ya da bir başlığı değiştirmek istediğinde yazılım ekibine iş kaydı açıyor, değişiklik sıraya giriyor, bazen bir hafta bekliyordu. Küçük bir metin değişikliği yeni bir sürüm demekti. Sonunda herkes metne dokunmaktan kaçındı ve sayfa eskidi.

Bizim tasarım kararımız bunun tam tersi: hikâyenin metni ve kamera konumları **veridir**, kod değil. story.json adlı ayrı bir dosyada durur. İletişim ekibi o dosyayı düzenler, kod aynı kalır, hikâye değişir. K6 bu kararın kabul testi."

**Sahne 4 · [Eğitmen · Ekran: `paket-6-storymap` şeması]**
"Şemaya bakalım. Sayfa iki parçadan oluşuyor. Bir yanda alt alta dizilmiş hikâye bölümleri, metin kutuları. Öbür yanda harita; ama bu harita sayfayla birlikte kaymıyor, yerinde yapışık duruyor. Teknik adı **sticky**. Siz metni kaydırırken harita hep görünür kalır.

Her bölümün içeriği story.json'dan gelir. Bu dosyada her bölüm için şu alanlar var: başlık, metin, isteğe bağlı bir resim, bir kamera, yani önceki videoda konuştuğumuz merkez, zoom, eğim ve yön, ve o bölümde hangi katmanların görüneceği. Bazı bölümlerde bir de zaman aralığı var: `timeRange`.

Peki uygulama hangi bölümde olduğumuzu nereden biliyor? Şemadaki yatay çizgi ekranın ortası. Bir bölüm bu çizgiye geldiğinde tarayıcı bunu fark eder ve haber verir. Bu işi yapan tarayıcının kendi aracının adı **IntersectionObserver**, yani 'kesişme gözlemcisi'. Ek bir paket gerekmez. Haber gelince uygulama iki şey yapar: haritayı o bölümün kamerasına uçurur, yani flyTo, ve katmanları o bölümün listesine göre açıp kapatır.

Zaman aralığı olan bölüm özel: o bölüme gelince Salı günü yaptığımız deprem animasyonu başlar. Burada bir proje riski var: bölümden çıkınca animasyon durmalı. Paket 5'te konuştuğumuz temizlik konusu: duran animasyonun arkasında çalışan bir zamanlayıcı kalmamalı. Teknik asistan derste tam bunu kontrol ediyor.

Mobil düzen: dar ekranda yan yana sığmaz; harita üstte, metin altta olur. K7 bunu ölçer.

Son bir önemli nokta: promptta 'mevcut harita bileşenini yeniden kullan' diyoruz. AI'ın sıfırdan ikinci bir harita kurması kolayına gelir. Ama o zaman iki ayrı harita mantığı olur; birinde düzelttiğiniz hata diğerinde kalır. Planı onaylamadan önce soracağımız sorulardan biri bu.

Planı onaylarken soracağımız diğer sorular da ders sayfasında yazıyor: Hikâye metni ve kamera konumları story.json'da mı, yoksa koda mı gömülüyor? Mobil düzen planda var mı? Kapsam dışı bir şey, örneğin yeni bir sayfa düzeni kütüphanesi, ek bir paket ya da bir yönetim paneli eklenmiş mi? Varsa AI'a 'bunu plandan çıkar' deriz. İletişim ekibi için bir düzenleme ekranı ileride güzel bir fikir olabilir, ama bu sprintin kapsamında değil; projede nasıl kapsam kaymasını geri çeviriyorsak burada da öyle."

**Sahne 5 · [Asistan ekranı: Ders 6 · Prompt 7]**
"Prompt 7'ye bakalım. Her satırın yanında kriteri yazıyor: '/story adresinde scroll tabanlı Story Map' ← K5. 'Bölümleri public/story.json'dan oku' ← K6. 'IntersectionObserver ile algıla, flyTo yap, katmanları ayarla' ← K5. 'Mobilde harita üstte' ← K7. Son satır: 'Mevcut harita bileşenini yeniden kullan.' Derste bu eşleştirmeyi sesli yapacağız.

**[Asistan ekranı: AI sohbeti, hazır soru]**
Bitmiş kodu satır satır okumak yerine AI'a iki denetim sorusu soruyoruz: Story Map yeni bir harita mı oluşturuyor, mevcut bileşeni mi kullanıyor? Bölümden çıkınca animasyon duruyor mu? AI mevcut harita bileşeninin kullanıldığını ve bölüm değişince animasyonun durdurulduğunu söylüyor. Teknik asistan bunu kodda doğruluyor; AI'ın sözüne değil, doğrulamaya güveniyoruz.

**[Asistan ekranı: bölünmüş ekran, solda story.json, sağda `/story`]**
Şimdi K6'nın canlı gösterimi. Asistan story.json'da Moda bölümünün zoom değerini 16'dan 15'e indiriyor (binalar zoom 15'in altında kaybolur, daha aşağı inmeyin) ve dosyayı kaydediyor. Koda dokunmadı. Sayfayı yeniliyor, Moda bölümüne kaydırıyor: harita artık daha uzaktan bakıyor. Kod değişmedi, hikâye değişti. İletişim ekibinin yapacağı iş tam olarak bu.

**[Asistan ekranı: tarayıcı, depremler bölümü]**
İkinci bölüme geliyoruz: zaman aralığı olan bölüm. Depremler zaman içinde beliriyor; K8. Bir sonraki bölüme geçince animasyon duruyor.

**[Asistan ekranı: tarayıcı, dar ekran görünümü]**
Son olarak ekranı daraltıyoruz: harita üstte, metin altta. K7.

**[Asistan ekranı: terminal, `git checkout public/story.json`]**
Denemeyi Git ile geri alıyoruz; story.json eski hâline döndü."

**Sahne 6 · [Eğitmen]**
"Toparlayalım. Story Map dört parçadan oluşur: bölümler, yapışık harita, bölüm algılama ve story.json. Hikâye veride durur; metni ve kamerayı iletişim ekibi düzenler, yazılımcı beklenmez. Kontrol sorumuz: **Hikâye neden ayrı JSON'da?** Perşembe derste Prompt 7'yi birlikte çalıştıracağız, planı sesli okuyacağız ve story.json'u canlı değiştireceğiz. Hafta sonu ödeviniz de kendi temanızla en az üç adımlık bir Story Map. Hikâyenizi şimdiden düşünmeye başlayın."

### ✅ Kontrol sorusu

**Hikâye neden ayrı JSON'da?**

**Beklenen cevap:** Hikâyenin metni ve kamera konumları içeriktir, kod değildir. story.json'da durdukları için iletişim ekibi yazılımcı beklemeden ve kodu bozma riski olmadan hikâyeyi düzenleyebilir; kod değişmeden hikâye değişir (K6).

### 📝 Video açıklaması (YouTube)

Kaydırdıkça ilerleyen bir Story Map'in parçalarını anlatıyoruz: yapışık harita, hikâye bölümleri, IntersectionObserver ile bölüm algılama, flyTo ve story.json. Kod değişmeden hikâyenin nasıl değiştiğini canlı gösteriyoruz.
Branch: `lesson-6-done` · İlgili prompt: Ders 6 · Prompt 7 (Story Map)
Kaynaklar: MapLibre GL JS https://maplibre.org/maplibre-gl-js/docs/ · Intersection Observer API https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API · Story şablonu: `sablonlar/proje/story.json`
