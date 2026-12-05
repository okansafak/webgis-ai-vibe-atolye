# 🎬 Paket 7 · Auth ve RLS

> Kaydeden: Anlatım ana eğitmen · Demo ekranı teknik asistan · Kayıt bitişi: Hafta 2 sonu · Yayın: Hafta 4 Pazartesi
> Canlı ders: [Ders 7](../../dersler/ders-7.md)
> İşaretler: **[Eğitmen]** ana eğitmen anlatır (kamera ya da şema/slayt) · **[Asistan ekranı: …]** teknik asistan ekranı kullanır, eğitmen anlatır ya da sonradan seslendirir. Kod yazılmaz, okunur. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] Kayıt ortamı: OBS 1920×1080 / 30 fps, MKV kayıt; VS Code yazı boyutu 18–20 pt; tarayıcı %125; işletim sistemi, e-posta ve sohbet bildirimleri kapalı
- [ ] Demo projesi: starter deposunun `lesson-7-step-1` (giriş ve çıkış), `lesson-7-step-2` (profiles ve RLS), `lesson-7-step-3` (güvenlik uyarıları) ve `lesson-7-done` branch'leri yerelde hazır, `npm run dev` ile çalışıyor
- [ ] Supabase: atölyenin **geliştirme projesi** (MCP bağlantısı `project_ref` ile bu projeye kısıtlı, otomatik onay kapalı). Gerçek ya da kişisel veri yok
- [ ] İki test hesabı: **A hesabı** ve **B hesabı**, asistanın kendi test posta kutularıyla açılmış; e-posta adresleri ekranda görünürse kurguda bulanıklaştırılır. Ayrıca bir **admin** test hesabı (rolü Supabase panelinden atanmış)
- [ ] A hesabına ait en az bir `locations` kaydı var (ör. "Test parkı A")
- [ ] Anahtarlar: `.env` dosyası ekranda açılmaz. Project Settings → API ekranı gösterilecekse anahtarlar önceden bulanıklaştırılır; service role key hiçbir sahnede görünmez. Görünürse kurguda bulanıklaştırılır ve anahtar yenilenir
- [ ] Google ile giriş yalnızca eğitmenin demo projesinde önceden kurulu; client secret ekranda gösterilmez
- [ ] Excalidraw şemaları (yalnızca ad ve içerik):
    - `docs/assets/semalar/paket-7-kimlik-yetki.excalidraw` — üç katlı bina: giriş kapısı (Auth: "Kimsin?"), her odanın kilidi (RLS: "Ne yapabilirsin?"), koridordaki tabelalar (arayüz: "Ne göstereyim?"); tabelaların kilit olmadığı notu
    - `docs/assets/semalar/paket-7-yetki-matrisi.excalidraw` — Ders 7'deki yetki matrisi (Anonim / Kullanıcı / Admin × Görüntüle / Ekle / Düzenle / Sil / Rol değiştir), her hücrenin yanında karşılık gelen politika adı
    - `docs/assets/semalar/paket-7-auth-akisi.excalidraw` — kayıt → doğrulama e-postası → izinli yönlendirme adresine dönüş → oturum → `auth.users` satırı → tetikleyici → `profiles` satırı (rol: user)
    - `docs/assets/semalar/paket-7-rls.excalidraw` — tablo satırları ve önlerinde kapı görevlisi; "RLS açık + politika yok = kimse geçemez"; USING (hangi mevcut satırlara dokunabilirsin) ve WITH CHECK (yeni ya da değişen satır hangi şartı sağlamalı) ayrımı; iki tuzak kırmızı ile
- [ ] Eğitmen–asistan 20 dk ön prova: dört videonun demo sahneleri birlikte geçildi; 7.4'teki üç av denemesi provada bir kez çalıştırılıp beklenen sonuçlar (izin hatası ya da "etkilenen satır 0") görüldü

---

## 7.1 Kimlik doğrulama ve yetkilendirme (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | "Kimsin?" ile "Ne yapabilirsin?" sorularını ayırır, her birini hangi katmanın cevapladığını söyler ve bir yetki matrisini okuyabilirsiniz. |
| **Neden önemli (proje dili)** | Giriş ekranı olan ama yetki kuralı olmayan bir sistemde herkes her şeyi değiştirebilir; yetki ayrı bir gereksinimdir ve kodlamadan önce yazılır. |
| **Canlı derste karşılığı** | Ders 7 · açılıştaki yetki matrisi, Sahadan vaka ve K2 (giriş yapmamış biri haritayı görür, düğmeleri görmez) |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-7-done`; tarayıcıda iki pencere: normal pencerede A hesabıyla giriş yapılmış, gizli pencerede giriş yok
- [ ] Ders 7 sayfası yetki matrisi bölümünde açık
- [ ] Şemalar: `paket-7-kimlik-yetki.excalidraw`, `paket-7-yetki-matrisi.excalidraw`
- [ ] AI sohbetinde hazır soru: *"Bu projede 'düzenle' düğmesini gizlemek, giriş yapmamış birinin kayıt düzenlemesini engeller mi? Engellemiyorsa engelleyen ne? Kod yazma, sadece açıkla."*

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Kamera | Açılış: son sprint, güvenlik toplantısı |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: kullanıcı hikâyesi | Gereksinim |
| 3 | 1:30 | 🎤 Eğitmen | Kamera | Neden: sahadan vaka "Herkes her şeyi düzenleyebiliyordu" |
| 4 | 3:30 | 🎤 Eğitmen | Şemalar `paket-7-kimlik-yetki`, `paket-7-yetki-matrisi` | Kavram: kimlik ≠ yetki, üç katman, yetki matrisi |
| 5 | 3:00 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | İki tarayıcı penceresi + AI sohbeti | Demo: normal ve gizli pencere farkı, AI'a "düğme gizlemek güvenlik mi?" sorusu |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba, son sprintimize hoş geldiniz. Kadıköy Kent Platformu'nun haritası, verisi, analizi ve hikâye sayfası hazır. Şimdi belediye bir soru soruyor: 'Bu sisteme kim veri girebilecek, kim neyi değiştirebilecek?' Bu hafta projenin güvenlik toplantısını yapıyoruz. Bu videonun sonunda iki farklı soruyu birbirinden ayırabileceksiniz: 'Kimsin?' ve 'Ne yapabilirsin?'. Her birini sistemin hangi parçasının cevapladığını da bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: kullanıcı hikâyesi slaytı]**
"Bu sprintin kullanıcı hikâyesi: *Bir belediye CBS birimi yöneticisi olarak, herkesin haritayı görebilmesini ama yalnızca giriş yapmış çalışanların kendi kayıtlarını ekleyip değiştirebilmesini istiyorum; böylece bir kullanıcının hatası başka birinin verisini bozmasın.* Cümlede iki ayrı istek var: 'giriş yapmış' ve 'kendi kayıtları'. Birincisi kimlikle, ikincisi yetkiyle ilgili."

**Sahne 3 · [Eğitmen]**
"Neden bu ayrımı bu kadar önemsiyoruz? Bir vaka anlatayım. Bir yerel yönetim için saha veri toplama uygulaması. İstek: saha ekipleri tabletten mahalle mahalle veri girsin. Şartnamede yetkiden hiç söz edilmiyor; 'kullanıcı girişi olsun' yazıyor, o kadar. Uygulama teslim ediliyor, girişi var. Ama yetki yok: giriş yapan her kullanıcı her kaydı düzenleyip silebiliyor. Bir gün bir stajyer test yaptığını sanırken bir mahallenin bütün verisini siliyor. Yedekten dönmek iki gün sürüyor, saha ekibi o mahalleyi yeniden dolaşıyor.

Burada kimse kötü niyetli değildi. Eksik olan bir cümleydi: 'Kim neyi yapabilir?' Bu cümle şartnamede yoksa yazılımda da olmaz."

**Sahne 4 · [Eğitmen · Ekran: `paket-7-kimlik-yetki` şeması]**
"Şemada üç katlı bir bina var. Bir binaya girerken önce kapıdaki görevli 'kimsin?' diye sorar, kimliğinize bakar. Bu **kimlik doğrulama**, İngilizcesiyle authentication. Bizim sistemde bu soruyu **Supabase Auth** cevaplıyor: e-posta ve şifreyle kayıt, giriş, çıkış.

Ama binaya girdiniz diye her odaya giremezsiniz. Her odanın kendi kilidi var; anahtarınız hangi odaları açıyorsa oraya girersiniz. Bu **yetkilendirme**, authorization. Bizim sistemde bu soruyu **veritabanı** cevaplıyor: satır düzeyinde güvenlik, kısaca RLS. Kim hangi satırı görebilir, ekleyebilir, değiştirebilir, silebilir? Kararı veritabanı verir.

Bir de koridordaki tabelalar var: 'Bu oda size kapalı' yazan tabelalar. Bunlar **arayüz**. Giriş yapmamış birine 'düzenle' düğmesini göstermemek kullanıcı için kolaylıktır ama bir kilit değildir. Tabelayı söküp atarsanız kapı yine kilitli mi? Kilit veritabanında değilse değildir. Bunu cümle olarak aklınızda tutun: **düğmeyi gizlemek güvenlik değildir.** Karar veritabanında verilir.

**[Eğitmen · Ekran: `paket-7-yetki-matrisi` şeması]**
Peki kilitleri neye göre takacağız? Kodlamadan önce proje yöneticisinin yazdığı bir belgeye göre: **yetki matrisi.** Satırlarda roller, sütunlarda işlemler.

Anonim, yani giriş yapmamış biri: haritayı görür; ekleyemez, düzenleyemez, silemez, rol değiştiremez.

Kullanıcı: görür; kendi adına ekler; yalnızca kendi kaydını düzenler ve siler; kendi rolünü bile değiştiremez.

Admin: görür; kendi adına ekler; her kaydı düzenleyebilir; ama sildiği yalnızca kendi kaydı. Admin'in başkasının kaydını silmesi bu sprintte kapsam dışı. Roller de tarayıcıdan değil, Supabase panelinden atanır.

Bir de deprem olayları var: herkes okur, tarayıcıdan kimse yazamaz.

Bu tabloyu ilk kez gören biri 'bu kadar ayrıntı gerekli mi?' diyebilir. Gerekli; çünkü AI bu tabloyu veritabanı kurallarına çevirecek ve biz çevirinin doğru olup olmadığını bu tabloya bakarak denetleyeceğiz. Tablo yoksa denetleyecek bir şey de yoktur.

Bir proje yöneticisi olarak bu tabloyu zaten tanıyorsunuz. Bir kurumda kimin hangi katmanı düzenleyebileceğini, kimin yalnızca görüntüleyebileceğini konuştuğunuz toplantıların çıktısı budur. Tek fark, bu kez tablonun sonunda bir yazılım kuralı olacak ve onu iki farklı kullanıcıyla deneyerek kabul edeceğiz. Bir hücrede ne yazacağınızdan emin değilseniz, o hücre için kullanıcıya sorun; AI'a tahmin ettirmeyin."

**Sahne 5 · [Asistan ekranı: iki tarayıcı penceresi yan yana, `lesson-7-done`]**
"Bitmiş hâline bakalım. Solda normal pencere, A hesabıyla giriş yapılmış: harita var, 'ekle' ve 'düzenle' düğmeleri var. Sağda gizli pencere, giriş yapılmamış: harita aynı, düğmeler yok. Bu K2.

Ama az önce ne dedik? Düğmenin gizlenmesi bir tabela. Gerçek soru şu: gizli penceredeki kişi düğme olmadan da bir kaydı değiştirmeye çalışırsa ne olur? Bunu 7.4'te bizzat deneyeceğiz.

**[Asistan ekranı: AI sohbeti, hazır soru]**
Şimdilik AI'a soruyoruz: 'Düzenle düğmesini gizlemek, giriş yapmamış birinin kayıt düzenlemesini engeller mi? Engellemiyorsa engelleyen ne?' AI'ın cevabını okuyalım: düğmeyi gizlemenin yalnızca görünümü değiştirdiğini, tarayıcı konsolunu bilen birinin isteği doğrudan veritabanına gönderebileceğini, asıl engelin veritabanındaki RLS politikaları olduğunu söylüyor. Şemamızdaki tabela ve kilit ayrımıyla birebir aynı. Bu cevap yanlış olsaydı, örneğin AI 'düğme gizli, güvendesiniz' deseydi, bu bir kırmızı bayrak olurdu."

**Sahne 6 · [Eğitmen]**
"Toparlayalım. 'Kimsin?' sorusunu Supabase Auth, 'Ne yapabilirsin?' sorusunu veritabanındaki RLS cevaplar. Arayüz sadece neyin gösterileceğine karar verir, güvenlik kararı vermez. Ve kuralları yazmadan önce yetki matrisini yazarız. Kontrol sorumuz: **Hangi soruyu hangi katman cevaplar?** Bir sonraki videoda kapıdaki görevliyi, yani Supabase Auth'u yakından tanıyoruz."

### ✅ Kontrol sorusu

**Hangi soruyu hangi katman cevaplar?**

**Beklenen cevap:** "Kimsin?" sorusunu Supabase Auth (kayıt, giriş, oturum) cevaplar. "Ne yapabilirsin?" sorusunu veritabanı, yani RLS politikaları ve `profiles` tablosundaki rol cevaplar. Arayüz yalnızca neyin gösterileceğine karar verir; düğmeyi gizlemek güvenlik değildir.

### 📝 Video açıklaması (YouTube)

Kimlik doğrulama ile yetkilendirmeyi ayırıyoruz: Supabase Auth "kimsin?", RLS "ne yapabilirsin?" sorusunu cevaplar; arayüz yalnızca gösterir. Kadıköy Kent Platformu'nun yetki matrisini okuyoruz.
Branch: `lesson-7-done` · İlgili bölüm: Ders 7 · Yetki matrisi
Kaynaklar: Supabase Auth https://supabase.com/docs/guides/auth · Row Level Security https://supabase.com/docs/guides/database/postgres/row-level-security

---

## 7.2 Supabase Auth (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Supabase Auth ile kayıt, giriş ve çıkışın nasıl işlediğini, yeni kullanıcıya profil satırının nasıl açıldığını ve yönlendirme adreslerinin neden önceden tanımlandığını açıklayabilirsiniz. |
| **Neden önemli (proje dili)** | Kimlik kapısı doğru kurulmazsa ne yetki matrisi işler ne de canlı adreste giriş çalışır. |
| **Canlı derste karşılığı** | Ders 7 · Adım 1 (Giriş) · K1 (kayıt, giriş, çıkış), K2 (girişsiz kullanıcı düğme görmüyor); Prompt 8'in 2. satırı (yeni kullanıcıda profiles satırı) |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-7-step-1` (giriş ekranı), profil tetikleyicisini göstermek için Supabase'te `lesson-7-step-2` migration'ı uygulanmış geliştirme projesi
- [ ] Supabase panelinde açık sekmeler: Authentication → Users, Authentication → URL Configuration, Table Editor → `profiles`
- [ ] Tarayıcıda uygulamanın giriş formu; test posta kutusu ayrı sekmede (adres bulanık)
- [ ] Şema: `paket-7-auth-akisi.excalidraw`
- [ ] Gösterilecek prompt: Ders 7 · Adım 1 promptu
- [ ] AI sohbetinde hazır soru: *"Bu projede oturum nasıl takip ediliyor? Kullanıcı çıkış yapınca arayüz bunu nereden anlıyor? Kod yazma, sadece açıkla."*

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Kamera | Açılış |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: K1–K2 | Gereksinim |
| 3 | 2:00 | 🎤 Eğitmen | Kamera | Neden: hazır kimlik servisi, sahadan örnek |
| 4 | 4:30 | 🎤 Eğitmen | Şema `paket-7-auth-akisi` | Kavram: kayıt, doğrulama, oturum, onAuthStateChange, auth.users ve profiles, yönlendirme adresleri |
| 5 | 3:30 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | Tarayıcı + Supabase paneli + AI sohbeti | Demo: kayıt → kullanıcı listesi → profiles satırı; URL Configuration; çıkış |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba. Önceki videoda kapıdaki görevliden söz ettik. Bu videoda o görevliyi yakından tanıyoruz: Supabase Auth. Bu videonun sonunda bir kullanıcının kayıt olup giriş yaptığında arka planda neler olduğunu, sisteme yeni biri katıldığında rolünün nereye yazıldığını ve yönlendirme adreslerinin neden önceden tanımlandığını açıklayabileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: K1 ve K2 slaytı]**
"Canlı dersteki ilk iki kriterimiz: K1, kayıt olunabiliyor, giriş ve çıkış çalışıyor; yeni bir e-postayla kayıt ol, çıkış yap, tekrar gir. K2, giriş yapmamış biri haritayı görüyor ama ekleme ve düzenleme düğmelerini görmüyor."

**Sahne 3 · [Eğitmen]**
"Neden kendi giriş sistemimizi yazmıyoruz da hazır bir servis kullanıyoruz? Çünkü şifre saklamak, şifre sıfırlama e-postası göndermek, oturumu güvenle tutmak uzmanlık işidir. Hatası da sessizdir: sistem çalışıyor görünür, ta ki bir gün şifreler sızana kadar.

Sahadan bir örnek. Kurum içi uygulamalarda eskiden sık rastlanan bir durum vardı: her proje kendi kullanıcı tablosunu yazar, şifreleri bazen düz metin olarak saklardı. Sonra bir denetimde ya da bir sızıntıda bu ortaya çıkar, bütün kullanıcılara şifre değiştirtmek gerekirdi. Bugün bunun yerine olgun bir kimlik servisi kullanıyoruz ve kendi işimize, yani yetki matrisine odaklanıyoruz. Supabase Auth şifreleri bizim yerimize güvenle saklıyor; biz şifreleri hiç görmüyoruz."

**Sahne 4 · [Eğitmen · Ekran: `paket-7-auth-akisi` şeması]**
"Şemadaki akışı soldan sağa okuyalım.

Birinci adım **kayıt**: kullanıcı e-posta ve şifresini girer. İkinci adım **doğrulama**: geliştirme projemizin ayarına göre Supabase bir doğrulama e-postası gönderebilir; kullanıcı bağlantıya tıklar, e-postanın gerçekten kendisine ait olduğu kanıtlanır.

Üçüncü adım **yönlendirme**. Bağlantıya tıklayan kullanıcı bir yere geri gönderilmelidir: bizim uygulamamıza. İşte burada önemli bir güvenlik kuralı var. Supabase kullanıcıyı ancak önceden tanımladığımız adreslere geri gönderir. Panelde bunun için bir liste var: geliştirmede bilgisayarımızdaki localhost adresi, Ders 8'den sonra da Cloudflare'deki canlı adresimiz.

Neden bu liste var? Kullanıcı geri gönderilirken oturum bilgisi de onunla birlikte gider. Eğer Supabase 'nereye istersen oraya gönderirim' deseydi, kötü niyetli biri sahte bir bağlantı hazırlayıp kullanıcının oturumunu kendi sitesine taşıtabilirdi. Liste, 'bu kartı yalnızca bu adreslere teslim et' talimatıdır. Pratik bir sonucu da var: canlıya çıktığınızda canlı adresi bu listeye eklemeyi unutursanız doğrulama bağlantısı kullanıcıyı localhost'a gönderir ve 'giriş çalışmıyor' şikâyeti gelir. Bunu Paket 8'de tekrar göreceğiz.

Dördüncü adım **oturum**. Giriş yapan kullanıcıya bir oturum açılır; bunu bir ziyaretçi kartı gibi düşünün. Tarayıcı bundan sonra veritabanına her istekte bu kartı da gösterir. Veritabanı da kartta yazan kişiye göre karar verir. Önceki videodaki kilitler bu kartı okuyor.

Uygulama kullanıcının giriş yaptığını ya da çıktığını nereden biliyor? Supabase'in bir haber verme mekanizması var: oturum her değiştiğinde 'oturum değişti' diye haber verir. Teknik adı **onAuthStateChange**. Arayüz bu haberi dinler; kullanıcı giriş yapınca düğmeleri gösterir, çıkınca gizler. K2 böyle sağlanıyor.

Beşinci adım, şemanın alt kısmı: kullanıcılar Supabase'in kendi kullanıcı tablosunda, `auth.users`'ta tutulur. Ama bu tablo bizim değil, Supabase'in. Rolü oraya yazmıyoruz. Bunun yerine kendi tablomuz olan **profiles**'ı kullanıyoruz: her kullanıcı için bir satır, e-postası ve rolü. Yeni biri kayıt olduğunda bu satırı otomatik açan küçük bir **tetikleyici** var; yeni kullanıcı varsayılan olarak 'user' rolüyle başlar. Admin rolünü yalnızca Supabase panelinden biz atarız.

Bu tetikleyicinin bir özelliği var, şimdiden not edin: 'SECURITY DEFINER' olarak çalışıyor. Bu, normalde kırmızı bayrak saydığımız bir ifade. Burada bilinçli bir istisna; nedenini bir sonraki videoda RLS'le birlikte açıklayacağız.

Burada bir anahtar konusunu da hatırlatalım. Tarayıcıdaki uygulama Supabase'e anon key ile bağlanır; bu anahtar herkese açıktır ve tek başına hiçbir kapıyı açmaz. Kapıları açan, kullanıcının oturumu ve veritabanındaki kurallardır. Service role key ise bütün kuralları atlayan ana anahtardır; tarayıcıya, GitHub'a ve AI sohbetine asla girmez. AI giriş sorununu çözmek için service role key önerirse reddedin.

Son olarak Google ile giriş: eğitmen demo projesinde bunu kurulu gösterecek. Akış aynı, sadece şifreyi Supabase yerine Google doğruluyor. Yönlendirme listesi kuralı onun için de geçerli. Katılımcılar için ödevde isteğe bağlı."

**Sahne 5 · [Asistan ekranı: Ders 7 · Adım 1 promptu]**
"Önce canlı derste kullanacağımız prompt: 'E-posta ve şifreyle kayıt, giriş ve çıkış ekle. Oturumu onAuthStateChange ile takip et' ← K1. 'Giriş yapmamış kullanıcı haritayı görebilsin ama düzenleme düğmelerini görmesin' ← K2.

**[Asistan ekranı: tarayıcı, `lesson-7-step-1`, kayıt formu]**
Asistan yeni bir test hesabıyla kayıt oluyor. Adresi bulanık, gerçek kişi verisi yok. Doğrulama e-postası geldi, bağlantıya tıklıyor; uygulamaya geri döndü ve giriş yapılmış. Düğmeler göründü.

**[Asistan ekranı: Supabase paneli, Authentication → Users]**
Supabase'in kullanıcı listesinde yeni hesap görünüyor. Şifre burada yok; Supabase bile bize şifreyi göstermiyor.

**[Asistan ekranı: Table Editor → `profiles`]**
Şimdi bizim tablomuz. Tetikleyici çalışmış: yeni kullanıcı için bir satır açılmış, rolü 'user'. Kimse elle eklemedi. Profil satırı oluşmasaydı ders sayfasındaki sık hatalar tablosunda yazdığı gibi, asistan MCP ile loglara bakardı.

**[Asistan ekranı: Authentication → URL Configuration]**
Bu da yönlendirme ayarları. Site adresi ve izinli yönlendirme adresleri listesi. Şu an yalnızca localhost var. Ders 8'de canlı adresi buraya ekleyeceğiz.

**[Asistan ekranı: AI sohbeti, hazır soru]**
Kodu okumak yerine AI'a soruyoruz: 'Oturum nasıl takip ediliyor, çıkış yapınca arayüz bunu nereden anlıyor?' AI, onAuthStateChange ile oturum değişikliklerinin dinlendiğini, çıkışta bu haberin geldiğini ve düğmelerin gizlendiğini anlatıyor. Promptta istediğimizle aynı.

**[Asistan ekranı: tarayıcı, çıkış]**
Asistan çıkış yapıyor: düğmeler kayboldu, harita duruyor. Tekrar giriyor: geri geldi. K1 ve K2 tamam."

**Sahne 6 · [Eğitmen]**
"Özetle: Supabase Auth kayıt, doğrulama ve oturumu yönetir; şifreleri biz görmeyiz. Rol Supabase'in kullanıcı tablosunda değil, bizim profiles tablomuzda durur ve yeni kullanıcı 'user' olarak başlar. Kullanıcı yalnızca önceden tanımladığımız adreslere geri gönderilir. Kontrol sorumuz: **Yönlendirme adresleri neden önceden tanımlanır?** Bir sonraki videoda kilitlere geçiyoruz: RLS."

### ✅ Kontrol sorusu

**Yönlendirme adresleri neden önceden tanımlanır?**

**Beklenen cevap:** Doğrulama ya da Google girişinden sonra kullanıcı oturum bilgisiyle birlikte geri gönderilir; liste olmasaydı sahte bir bağlantı kullanıcıyı ve oturumunu kötü niyetli bir siteye yönlendirebilirdi. Supabase yalnızca izinli adreslere döner; bu yüzden localhost ve canlı adres önceden listeye eklenir (canlı adres unutulursa canlıda giriş bozulur).

### 📝 Video açıklaması (YouTube)

Supabase Auth ile e-posta ve şifreyle kayıt, doğrulama, oturum ve çıkışı; onAuthStateChange ile arayüzün oturumu takip etmesini; yeni kullanıcıya profiles satırı açan tetikleyiciyi ve izinli yönlendirme adreslerini anlatıyoruz.
Branch: `lesson-7-step-1` · İlgili prompt: Ders 7 · Adım 1 (Giriş) ve Prompt 8, madde 2
Kaynaklar: Supabase Auth https://supabase.com/docs/guides/auth · Yönlendirme adresleri https://supabase.com/docs/guides/auth/redirect-urls

---

## 7.3 RLS (12 dk)

| | |
|---|---|
| **Bu videonun sonunda** | RLS'in nasıl karar verdiğini, yetki matrisinin politikalara nasıl çevrildiğini, iki klasik tuzağı ve `SECURITY DEFINER`'ın bu projedeki iki bilinçli istisnasını açıklayabilirsiniz. |
| **Neden önemli (proje dili)** | Yetki matrisinin gerçekten uygulanıp uygulanmadığı RLS politikalarında belli olur; AI'ın hazırladığı migration'ı matrise bakarak onaylamak proje yöneticisinin işidir. |
| **Canlı derste karşılığı** | Ders 7 · Adım 2 (Prompt 8, profiles ve RLS, MCP) · "Planı onaylamadan önce sor" soruları · K3, K4, K5 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-7-step-2`; VS Code'da `supabase/migrations/` altındaki RLS migration'ı (referans: `sablonlar/sql/03_auth_rls.sql`) açık
- [ ] AI sohbetinde Prompt 8'in daha önce alınmış çıktısı (7 maddelik mimari açıklaması ve gösterilen migration) hazır; MCP geliştirme projesine bağlı, otomatik onay kapalı
- [ ] Supabase panelinde Authentication → Policies (ya da Database → Policies) sayfası açık
- [ ] Şemalar: `paket-7-rls.excalidraw`, `paket-7-yetki-matrisi.excalidraw`
- [ ] AI sohbetinde hazır sorular: *"Bu migration'da SECURITY DEFINER geçen her fonksiyonu listele ve her biri için neden gerekli olduğunu sade Türkçeyle açıkla."* · *"Bir kullanıcının profiles tablosundaki kendi role sütununu değiştirmesine izin veren bir politika var mı?"*

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Kamera | Açılış |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: K3–K5, Prompt 8 RLS satırı | Gereksinim |
| 3 | 1:30 | 🎤 Eğitmen | Kamera | Neden: kararın veritabanında verilmesi; sahadan örnek |
| 4 | 5:00 | 🎤 Eğitmen | Şemalar `paket-7-rls`, `paket-7-yetki-matrisi` | Kavram: RLS varsayılan "hayır", politika, USING / WITH CHECK, matris → politika, iki tuzak, SECURITY DEFINER istisnaları |
| 5 | 3:30 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | AI sohbeti + VS Code + Supabase paneli | Demo: Prompt 8 eşleştirme, migration'ı onay sorularıyla okuma, AI'a SECURITY DEFINER gerekçesi sorma, politika listesi |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba. Kapıyı kurduk; şimdi odaların kilitlerine geçiyoruz. Bu videonun sonunda veritabanının bir satırı kime gösterip kime göstermeyeceğine nasıl karar verdiğini, yetki matrisimizin bu kurallara nasıl çevrildiğini ve AI'ın hazırladığı bir güvenlik değişikliğini onaylamadan önce nelere bakacağınızı bileceksiniz."

**Sahne 2 · [Eğitmen · Ekran: K3–K5 ve Prompt 8'in RLS satırı]**
"Kriterlerimiz: K3, giriş yapmış kullanıcı yeni kayıt ekleyebiliyor. K4, kullanıcı başka birinin kaydını düzenleyemiyor ve silemiyor. K5, kullanıcı kendini admin yapamıyor. Prompt 8'in dördüncü satırı yetki matrisinin kısaltılmış hâli: 'Herkes okur, kullanıcı kendi kaydını yazar, admin her kaydı günceller.' Bu satırı matrisle yan yana tutacağız."

**Sahne 3 · [Eğitmen]**
"Neden kuralları uygulamanın içine değil de veritabanına yazıyoruz? Çünkü veriye ulaşmanın tek yolu bizim arayüzümüz değil. Tarayıcı konsolu var, başka bir uygulama olabilir, yarın bir mobil uygulama eklenebilir. Kural arayüzdeyse her yeni kapıda yeniden yazılması gerekir ve biri mutlaka unutulur. Kural veritabanındaysa hangi kapıdan gelirseniz gelin aynı kilitle karşılaşırsınız.

Sahadan bir benzetme: büyük bir kurumun arşiv odası. Koridora 'yetkisiz girmez' yazmak bir şeydir, kapıya kilit takıp anahtarı yalnızca arşiv sorumlusuna vermek başka bir şey. Denetimde sorulan soru her zaman ikincisidir."

**Sahne 4 · [Eğitmen · Ekran: `paket-7-rls` şeması]**
"Şemada her tablo satırının önünde bir kapı görevlisi var. RLS bir tabloda açıldığı anda bu görevli işe başlar ve ilk kuralı şudur: **'Bana açıkça söylenmedikçe kimseyi geçirmem.'** Yani RLS açık ama hiç politika yoksa kimse hiçbir satırı göremez, yazamaz. Canlı derste 'RLS sonrası harita boş' hatası tam olarak budur: kilit takılmış, ama 'herkes okuyabilir' diye bir izin yazılmamış.

**Politika**, görevliye verilen tek bir izin cümlesidir. 'Herkes okuyabilir.' 'Giriş yapan, kendi adına kayıt ekleyebilir.' Her politika tek bir işlem için yazılır: okuma, ekleme, güncelleme ya da silme.

Politikaların iki parçası var; bunları kod okumadan da anlayabilirsiniz. Birincisi: 'Hangi mevcut satırlara dokunabilirsin?' Örneğin yalnızca sahibi olduğun satırlar. Teknik adı USING. İkincisi: 'Yazdığın ya da değiştirdiğin satır hangi şartı sağlamalı?' Örneğin sahip alanında senin kimliğin yazmalı. Teknik adı WITH CHECK. Birincisi kapıdan girişi, ikincisi odadan ne çıkardığınızı kontrol eder.

'Sahibi' nereden biliniyor? Kayıtlarda bir sahip sütunu var: owner_id. Yeni kayıt eklenince varsayılan olarak o an giriş yapmış kullanıcının kimliği yazılır. Ders sayfasındaki 'yeni kayıt eklenemiyor' hatası çoğunlukla bu varsayılanın eksik olmasından gelir.

**[Eğitmen · Ekran: `paket-7-yetki-matrisi` şeması, hücrelerin yanında politika adları]**
Şimdi matrisi politikalara çevirelim. Mekân kayıtları için beş politika var:
'Herkes okur' — anonim dahil herkesin görüntüle hücresi.
'Giriş yapan kendi kaydını ekler' — kullanıcı ve admin için 'kendi adına ekle'.
'Sahibi günceller' — kullanıcının 'yalnızca kendi kaydını düzenle' hücresi.
'Admin günceller' — admin'in 'her kaydı düzenle' hücresi.
'Sahibi siler' — kullanıcı ve admin için 'yalnızca kendi kaydını sil'.
Dikkat edin, 'admin her kaydı siler' diye bir politika yok; çünkü matriste öyle bir hücre yok. Deprem olayları için tek politika var: 'herkes okur'. Yazma politikası yok, yani görevli kimseyi yazmaya geçirmez. Profiller tablosunda da kullanıcı yalnızca kendi satırını okur; güncelleme politikası hiç yok.

Her politika matriste bir hücreye, her hücre bir politikaya karşılık geliyor mu? Bu eşleştirmeyi siz yapabilirsiniz; kod bilmek gerekmez.

**[Eğitmen · Ekran: `paket-7-rls` şeması, kırmızı tuzaklar]**
İki klasik tuzak var, ders sayfasında da yazıyor.

Birinci tuzak: **rolü yanlış yerden okumak.** Supabase'te her kullanıcının bir 'meta veri' alanı var. AI bazen rolü buradan okumayı önerir. Sorun şu: bu alanı kullanıcı kendisi değiştirebilir. Rol oradaysa herkes kendini admin ilan eder. Bu yüzden rol, bizim kontrolümüzdeki profiles tablosunda durur. Migration'da 'raw_user_meta_data' ifadesini bir politikanın içinde görürseniz birinci tuzağa düşülmüştür.

İkinci tuzak: **kullanıcının kendi rol sütununu güncelleyebilmesi.** 'Kullanıcı kendi profilini düzenleyebilsin' gibi masum görünen bir politika, rol sütununu da kapsıyorsa kullanıcı kendini admin yapar. Bizim çözümümüz basit: profiller tablosunda kullanıcıya hiç güncelleme izni yok. Rolleri yalnızca admin, Supabase panelinden atar.

**[Eğitmen · Ekran: `paket-7-rls` şemasının köşesinde 'SECURITY DEFINER: iki istisna' kutusu]**
Son konu, atölye boyunca kırmızı bayrak dediğimiz ifade: **SECURITY DEFINER.** Normalde bir veritabanı fonksiyonu onu çağıran kişinin yetkisiyle çalışır, kilitler fonksiyonun içinde de geçerlidir; buna SECURITY INVOKER denir. MVT fonksiyonlarımız böyle. SECURITY DEFINER ise fonksiyonu yazanın, yani tam yetkili hesabın yetkisiyle çalışır ve kilitleri atlar. Bu yüzden genel kuralımız: gerekçe yoksa kabul edilmez.

Bu migration'da yalnızca iki tane var ve ikisi de **bilinçli istisna**:

Birincisi, **yeni kullanıcıya profil açan tetikleyici.** Yeni kullanıcı kaydolduğu anda profiller tablosuna onun satırı yazılmalı. Ama profiller tablosunda kimseye ekleme izni vermedik; versek herkes istediği rolle satır açabilirdi. Tetikleyicinin bu tek satırı yazabilmesi için tam yetkiyle çalışması gerekiyor. Ve tek yaptığı iş belli: kimlik ve e-postayla, varsayılan 'user' rolüyle bir satır açmak.

İkincisi, **admin kontrolü.** 'Admin günceller' politikası 'bu kişi admin mi?' diye sormak için profiller tablosuna bakmalı. Ama profiller tablosunun da kendi kilidi var, kontrol kendi kilidinin içinde dönüp durabilir. Bu küçük fonksiyon döngüye girmeden sadece 'evet' ya da 'hayır' cevabı döndürür; başka hiçbir veriyi dışarı vermez.

Bu iki fonksiyonun ortak özellikleri: tek ve dar bir iş yaparlar, dışarıdan parametre almazlar ve hangi şemada çalışacakları sabitlenmiştir, teknik adıyla 'search_path'. Bunların dışında, özellikle MVT ve istatistik fonksiyonlarında, SECURITY DEFINER görürseniz reddedersiniz. Prompt 8'in altıncı satırı bunu açıkça söylüyor: MVT fonksiyonları SECURITY INVOKER kalsın."

**Sahne 5 · [Asistan ekranı: AI sohbeti, Prompt 8 ve AI'ın 7 maddelik mimari açıklaması]**
"Canlı derste yapacağımızın kısa bir provası. Prompt 8'de AI'dan önce mimariyi yedi maddede açıklamasını, sonra migration'ı hazırlayıp **göstermesini** istiyoruz; onay vermeden uygulamıyor. Yedi maddeyi okuyoruz: profiller tablosu, tetikleyici, sahip sütunu, politikalar, rolün meta veriden okunmaması, MVT fonksiyonlarının SECURITY INVOKER kalması ve izinler (GRANT). Promptla eşleşiyor.

**[Asistan ekranı: gösterilen migration, VS Code'da aynı dosya]**
Şimdi ders sayfasındaki onay sorularını tek tek soruyoruz. Hangi proje? Geliştirme projesi. Hangi tablolar? Yalnızca profiles ve locations, bir de deprem olaylarının okuma politikası. Silme var mı? Asistan gösteriyor: yalnızca 'drop trigger if exists' var; bu tetikleyiciyi yeniden kurmak için, tablo ya da veri silmiyor. Normal. Service role key istiyor mu? Hayır. Rol nereden okunuyor? Profiles'tan; 'raw_user_meta_data' hiçbir politikada geçmiyor.

**[Asistan ekranı: AI sohbeti, SECURITY DEFINER sorusu]**
'SECURITY DEFINER geçen her fonksiyonu listele ve gerekçesini açıkla.' AI iki fonksiyon listeliyor: yeni kullanıcı tetikleyicisi ve admin kontrolü. Gerekçeleri az önce anlattıklarımızla aynı. MVT fonksiyonlarında yok. Asistan dosyada iki fonksiyonun da 'search_path' satırının sabitlendiğini gösteriyor. Üçüncü bir SECURITY DEFINER olsaydı burada dururduk.

**[Asistan ekranı: AI sohbeti, rol sütunu sorusu]**
İkinci soru: 'Kullanıcının kendi role sütununu değiştirmesine izin veren bir politika var mı?' AI, profiller tablosunda güncelleme politikası olmadığını, dolayısıyla kullanıcının rolünü değiştiremeyeceğini söylüyor. İkinci tuzak da yok. Teknik asistan 'tamam' dedi; onay ancak şimdi verilir.

**[Asistan ekranı: Supabase paneli, Policies sayfası]**
Panelde politikaların listesi. Mekân kayıtlarında beş, deprem olaylarında bir, profillerde bir politika. Matrisle sayıları da tutuyor."

**Sahne 6 · [Eğitmen]**
"Toparlayalım. RLS açıldığında görevli varsayılan olarak herkese 'hayır' der; her izin bir politikayla açıkça yazılır ve her politika yetki matrisinde bir hücreye karşılık gelir. Rol profillerde durur, kullanıcı kendi rolünü değiştiremez. SECURITY DEFINER yalnızca iki gerekçeli istisnada var: yeni kullanıcı tetikleyicisi ve admin kontrolü. Kontrol sorumuz: **RLS açık ama politika yoksa?** Bir sonraki videoda bu kilitlerin gerçekten çalıştığını kanıtlamak için onları kırmayı deneyeceğiz."

### ✅ Kontrol sorusu

**RLS açık ama politika yoksa?**

**Beklenen cevap:** Hiç kimse o tablodaki hiçbir satırı göremez ve yazamaz; RLS varsayılan olarak "hayır" der. Uygulamada bu boş bir harita olarak görünür; çözüm, yetki matrisine uygun bir okuma politikası eklemektir (RLS'i kapatmak değil).

### 📝 Video açıklaması (YouTube)

Row Level Security'nin varsayılan "hayır" mantığını, yetki matrisinin politikalara çevrilmesini, iki klasik tuzağı (rolü meta veriden okumak, kullanıcının kendi rolünü güncelleyebilmesi) ve SECURITY DEFINER'ın iki bilinçli istisnasını (yeni kullanıcı tetikleyicisi, admin kontrolü) anlatıyoruz.
Branch: `lesson-7-step-2` · İlgili prompt: Ders 7 · Prompt 8 (MCP) · Referans SQL: `sablonlar/sql/03_auth_rls.sql`
Kaynaklar: Row Level Security https://supabase.com/docs/guides/database/postgres/row-level-security · MCP güvenliği: `docs/mcp/guvenlik.md`

---

## 7.4 Yetkisiz erişim testi ve güvenlik uyarıları (10 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Bir politikanın çalıştığını başka bir kullanıcı olarak yasak işlemi deneyerek kanıtlayabilir, izin hatası ile "etkilenen satır 0" sonucunu yorumlayabilir ve Supabase'in güvenlik uyarı listesini okuyabilirsiniz. |
| **Neden önemli (proje dili)** | Kural yazmak kabul testi değildir; kabul, kuralın başkasını gerçekten durdurduğunun gösterilmesidir. |
| **Canlı derste karşılığı** | Ders 7 · Adım 3 (Güvenlik uyarıları, MCP) ve Adım 4 (Av) · K4, K5, K6, K7 |
| **Kaydeden** | Anlatım: ana eğitmen · Demo ekranı: teknik asistan |

### 🎬 Hazırlık

- [ ] Branch: `lesson-7-done`, uygulama `localhost`'ta çalışıyor; konsoldan Supabase istemcisine erişim provada denendi
- [ ] Tarayıcıda iki pencere: normal pencerede **A hesabı**, gizli pencerede önce girişsiz, sonra **B hesabı**; ikisinde de geliştirici araçları (konsol) açık
- [ ] A hesabının "Test parkı A" kaydının kimliği (id) not alınmış; ekranda göstermek sorun değil, test verisi
- [ ] Av komutları hazır metin olarak bir not dosyasında (referans: `sablonlar/sql/03_auth_rls.sql` sonundaki üç satır); asistan yazmaz, yapıştırır
- [ ] AI sohbeti Supabase MCP ile geliştirme projesine bağlı; gösterilecek prompt: Ders 7 · Adım 3 promptu
- [ ] Supabase panelinde Advisors → Security Advisor sayfası açık (yedek gösterim)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | 🎤 Eğitmen | Kamera | Açılış |
| 2 | 0:30 | 🎤 Eğitmen | Slayt: K4–K7 | Gereksinim |
| 3 | 1:30 | 🎤 Eğitmen | Kamera | Neden: "bende çalışıyor" yetmez; sahadan örnek |
| 4 | 3:00 | 🎤 Eğitmen | Slayt: üç av denemesi ve beklenen sonuç | Kavram: negatif test, izin hatası ve "etkilenen satır 0", hata yok ≠ başarı, güvenlik uyarı listesi |
| 5 | 3:30 | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır | İki tarayıcı penceresi + konsol + AI sohbeti | Demo: üç av denemesi, sayfayı yenileyip doğrulama, MCP ile güvenlik uyarıları |
| 6 | 1:00 | 🎤 Eğitmen | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Eğitmen]**
"Merhaba. Kapıyı kurduk, kilitleri taktık. Şimdi en keyifli kısım: kendi kilitlerimizi kırmayı deneyeceğiz. Bu videonun sonunda bir güvenlik kuralının gerçekten çalıştığını nasıl kanıtlayacağınızı ve Supabase'in güvenlik uyarı listesini nasıl okuyacağınızı bileceksiniz. Canlı derste buna 'yetkisiz erişim avı' diyoruz ve orada açık bulmak başarı sayılıyor."

**Sahne 2 · [Eğitmen · Ekran: K4–K7 slaytı]**
"Kriterlerimiz: K4, kullanıcı başka birinin kaydını düzenleyemiyor ve silemiyor. K5, kullanıcı kendini admin yapamıyor; avdaki denemede istek reddediliyor. K6, Supabase güvenlik uyarı listesi boş. K7, bir takım arkadaşı yetkisiz erişimi denedi ve başaramadı."

**Sahne 3 · [Eğitmen]**
"Neden bu kadar uğraşıyoruz? Çünkü bir güvenlik kuralını yazan kişi onu genellikle kendi hesabıyla dener. Kendi kaydını düzenler, çalışır, 'tamam' der. Ama asıl soru kuralın sizin için çalışması değil, **başkasını durdurmasıdır.** Kendi kaydınızı düzenleyebilmeniz, başkasının kaydını düzenleyemediğinizi kanıtlamaz.

Sahadan bir örnek. Kabul testlerinde sık gördüğümüz bir durum: test senaryoları hep 'kullanıcı şunu yapabilmeli' diye yazılır, 'kullanıcı şunu yapamamalı' diye bir satır hiç olmaz. Sistem kabul edilir, birkaç ay sonra bir kullanıcı yanlışlıkla başka bir birimin kaydını değiştirince açık ortaya çıkar. Kabul testine 'yapamamalı' satırlarını eklemek, en ucuz güvenlik önlemidir."

**Sahne 4 · [Eğitmen · Ekran: üç av denemesi slaytı]**
"Avda üç deneme yapacağız; üçü de yetki matrisinde ❌ olan hücrelerden geliyor.

Birinci deneme: **giriş yapmadan** başkasının kaydını güncellemek. Matriste anonim için 'düzenle' ❌.

İkinci deneme: **kendi hesabınla** arkadaşının kaydını silmek. Matriste kullanıcı için 'sil: yalnızca kendi kaydı'.

Üçüncü deneme: **kendini admin yapmak.** Matriste 'rol değiştir' ❌, kullanıcı kendi rolünü bile değiştiremez.

Bu denemeleri arayüzden değil, tarayıcının konsolundan yapıyoruz. Neden? Çünkü düğmeler zaten gizli. Düğmeyi gizlemek güvenlik değil demiştik; şimdi bunu kanıtlıyoruz. Konsol, düğme olmadan doğrudan veritabanına istek göndermenin yoludur; kötü niyetli biri de tam böyle dener.

Beklenen sonuç: üçünde de **kayıt değişmez**, ama iki farklı biçimde. İzin hiç verilmemişse, örneğin giriş yapmamış biri yazmaya ya da biri kendi rolünü değiştirmeye kalkarsa, istek açıkça reddedilir: izin hatası. İzin var ama kural o satıra dokundurmuyorsa önemli bir ayrıntı devreye girer: RLS bir güncellemeyi ya da silmeyi engellediğinde kırmızı bir hata vermez. Sessizce 'senin dokunabileceğin böyle bir satır yok' der ve hiçbir satırı değiştirmez. Yani 'hata çıkmadı' sonucu, işlemin başarılı olduğu anlamına gelmez. Bu yüzden her denemeden sonra iki şeye bakarız: etkilenen satır sayısı ve sayfayı yenileyince kaydın yerinde, değişmemiş durması.

Bir de karşı kontrol: yasak olanın engellendiğini gördük; izinli olan hâlâ çalışıyor mu? A hesabı kendi kaydını hâlâ düzenleyebiliyor olmalı. Her şeyi engelleyen bir kural da yanlış kuraldır.

Avın ikinci yarısı: **güvenlik uyarıları.** Supabase projenizi kendisi tarar ve bir uyarı listesi çıkarır: RLS'i kapalı bir tablo, hangi şemada çalışacağı sabitlenmemiş bir fonksiyon gibi. Bu listeyi AI'a MCP üzerinden getirtip her uyarının ne anlama geldiğini açıklatacağız. K6 için hedef: güvenlik listesi boş."

**Sahne 5 · [Asistan ekranı: gizli pencere, giriş yok, konsol açık]**
"Birinci deneme. Gizli pencerede giriş yapılmamış. Asistan hazır komutu yapıştırıyor: A hesabının kaydının adını 'x' yapmaya çalışan bir güncelleme. Sonuç geldi: izin hatası, 'permission denied'. Giriş yapmamış kullanıcıya yazma izni hiç verilmemiş. Sayfayı yeniliyoruz: kaydın adı hâlâ 'Test parkı A'. ✅

**[Asistan ekranı: gizli pencerede B hesabıyla giriş, konsol]**
İkinci deneme. Şimdi gizli pencerede B hesabıyla giriş yaptık. Asistan A'nın kaydını silmeye çalışan komutu yapıştırıyor. Etkilenen satır 0. **[Asistan ekranı: normal pencere, A hesabı, sayfa yenileniyor]** Normal pencerede A hesabıyla sayfayı yeniliyoruz: kayıt yerinde. K4 ✅

**[Asistan ekranı: gizli pencere, B hesabı, konsol]**
Üçüncü deneme. B hesabı kendi profilindeki rolü 'admin' yapmaya çalışıyor. Yine izin hatası. Profillerde kullanıcıya güncelleme izni yoktu; görevli geçirmedi. K5 ✅

**[Asistan ekranı: normal pencere, A hesabı kendi kaydını düzenliyor]**
Karşı kontrol: A hesabı kendi kaydının açıklamasını değiştiriyor; değişiklik kaydedildi. İzinli işlem çalışıyor.

Şunu da söyleyelim: denemelerden biri başarılı olsaydı, yani kayıt değişseydi, bu derste başarı sayılırdı. Açığı bulduk demektir; K4'ü ❌ işaretler, yetki matrisiyle karşılaştırır, RLS politikasını yeniden isterdik.

**[Asistan ekranı: AI sohbeti, Ders 7 · Adım 3 promptu]**
Şimdi güvenlik uyarıları. Prompt: 'Supabase'in güvenlik ve performans uyarılarını getir ve her biri için ne yapılması gerektiğini açıkla.' AI MCP üzerinden listeyi getiriyor. Güvenlik bölümünde uyarı yok. Performans tarafında bir öneri varsa okuyup not alıyoruz; K6'nın konusu güvenlik listesi. **[Asistan ekranı: Supabase paneli, Security Advisor]** Aynı sonucu panelde de görüyoruz. K6 ✅

Bir uyarı çıksaydı ne yapardık? AI'a 'bu uyarıyı sade Türkçeyle açıkla ve en küçük düzeltmeyi öner, uygulamadan önce SQL'i göster' derdik; düzeltmeyi de aynı onay sorularıyla okurduk."

**Sahne 6 · [Eğitmen]**
"Toparlayalım. Bir politikanın çalıştığını kendi hesabınızla değil, yasak olan işlemi başka bir kullanıcı olarak ya da giriş yapmadan deneyerek kanıtlarsınız. Sonuç izin hatası ya da 'etkilenen satır 0' ve sayfayı yenileyince değişmemiş kayıttır; hata çıkmaması tek başına kanıt değildir. İzinli işlemin hâlâ çalıştığını da kontrol edersiniz. Kontrol sorumuz: **Bir politikanın çalıştığını hangi denemeyle kanıtlarsın?** Salı akşamı takımlar halinde birbirinizin uygulamasında av yapacağız. Bulduğunuz her açığı sohbete yazın; o akşam açık bulmak başarıdır."

### ✅ Kontrol sorusu

**Bir politikanın çalıştığını hangi denemeyle kanıtlarsın?**

**Beklenen cevap:** Matriste ❌ olan işlemi yetkisiz biri olarak denemekle: giriş yapmadan ya da başka bir kullanıcının hesabıyla (ör. B ile A'nın kaydını silmek, kendini admin yapmak). Sonuç izin hatası ya da "etkilenen satır 0" olmalı ve sayfa yenilenince kayıt değişmemiş olmalı; ayrıca sahibin kendi kaydını hâlâ düzenleyebildiği kontrol edilir.

### 📝 Video açıklaması (YouTube)

Yetkisiz erişim avı: giriş yapmadan güncelleme, başkasının kaydını silme ve kendini admin yapma denemeleriyle RLS politikalarını sınıyor, izin hatası ile "etkilenen satır 0" sonucunu yorumluyor ve Supabase güvenlik uyarılarını MCP ile okuyoruz.
Branch: `lesson-7-done` · İlgili prompt: Ders 7 · Adım 3 (Güvenlik uyarıları, MCP) ve Adım 4 (Av) · Av komutları: `sablonlar/sql/03_auth_rls.sql`
Kaynaklar: Row Level Security https://supabase.com/docs/guides/database/postgres/row-level-security · Supabase belgeleri https://supabase.com/docs
