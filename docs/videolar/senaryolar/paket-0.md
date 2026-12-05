# 🎬 Paket 0 · Kurulum

> Kaydeden: Mentörler · Kayıt bitişi: Başlangıçtan 3 hafta önce · Yayın: Kayıt açılınca
> Canlı ders: [Kurulum günü](../../dersler/ders-0-kurulum-gunu.md)
> İşaretler: **[Mentör]** mentör anlatır (kamera ya da şema/slayt) · **[Mentör ekranı: …]** mentör kendi ekranını kullanır ve anlatır (ya da sessiz kaydedip sonradan seslendirir). Paket 0'da ana eğitmen ve teknik asistan yoktur; anlatım da ekran da mentörlerindir. Komutlar yazılır ama kod yazılmaz. Ayrıntı: [Kim neyi kaydeder?](../README.md#kim-neyi-kaydeder) · Genel kurallar: [Video üretim planı](../README.md)

## Paket hazırlığı

- [ ] **Kayıt ortamı:** OBS ayarlı (1920×1080, 30 fps, MKV kayıt → MP4 remux, mikrofonda Noise Suppression), VS Code yazı boyutu 18–20 pt, tarayıcı yakınlaştırması %125, terminal yazı boyutu büyütülmüş, bildirimler kapalı
- [ ] **Temiz bilgisayar:** Kurulum videoları için mümkünse Node, Git ve VS Code kurulu olmayan bir sanal makine ya da yeni bir Windows kullanıcı hesabı. macOS/Linux farkları ekranda kısa bir not kartıyla verilir
- [ ] **Hesaplar:** Kayda özel bir GitHub hesabı (kişisel hesap değil), kayda özel bir Supabase hesabı ve Cloudflare hesabı. Kişisel e-posta, profil fotoğrafı ve gerçek ad ekranda görünmez
- [ ] **Depo:** `web-gis-vibe-starter` deposunun `main` dalı (uygulama kodu yok, yalnızca iskelet) — bkz. [Starter deposu](../../egitmen/starter-deposu.md)
- [ ] **Supabase:** Kayda özel boş bir **geliştirme projesi** (bölge: Frankfurt), içinde gerçek ya da kişisel veri yok. Veritabanı şifresi, anahtarlar ve token'lar ekranda görünmez; görünürse kurguda bulanıklaştırılır ve anahtar yenilenir
- [ ] **Excalidraw şemaları** (yalnızca ad ve içerik; dosyaları mentörler çizer):
    - `docs/assets/semalar/paket-0-kurulum-haritasi.excalidraw` — altı kutu: Node/Git → VS Code + AI → GitHub → (Docker, kesik çizgili "isteğe bağlı") → Supabase + Cloudflare → MCP; her kutunun altında kabul kriteri (K1…K6)
    - `docs/assets/semalar/paket-0-git-yolculugu.excalidraw` — GitHub'daki starter deposu → fork (senin GitHub'ın) → clone (senin bilgisayarın) → commit → push (geri GitHub'a)
    - `docs/assets/semalar/paket-0-mcp-kopru.excalidraw` — solda AI asistanı, ortada MCP köprüsü, sağda Supabase geliştirme projesi; köprünün üstünde "OAuth onayı", altında "project_ref = tek proje"; dışarıda üstü çizili "service role key"
- [ ] **Ön prova (20 dk):** Kaydı yapacak iki mentör videoların akışını bir kez birlikte yürütür; hangi mentörün hangi videoyu anlattığı ve hangi ekranın kimde olduğu netleşir

---

## 0.1 Node.js (LTS) ve Git kurulumu (6 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici Node.js LTS ve Git'i kurmuş, terminalde üç komutla sürümlerini görmüş olur. |
| **Neden önemli (proje dili)** | Node ve Git, projenin "şantiye elektriği ve suyu" gibidir: AI'ın ürettiği uygulama Node ile çalışır, her değişiklik Git ile kaydedilir. |
| **Canlı derste karşılığı** | Kurulum günü, 10–50. dakika kontrol listesi · **K1** Node, npm ve Git kurulu |
| **Kaydeden** | Mentör · Mentör ekranı |

### 🎬 Hazırlık

- [ ] Temiz bilgisayarda tarayıcıda [nodejs.org](https://nodejs.org) ve [git-scm.com](https://git-scm.com) sekmeleri açık
- [ ] Şema: `paket-0-kurulum-haritasi.excalidraw` (K1 kutusu vurgulu)
- [ ] Gösterilecek komutlar: `node -v`, `npm -v`, `git --version`
- [ ] macOS/Linux için tek bir not kartı: "macOS'ta Git çoğu zaman hazır gelir; Linux'ta paket yöneticisiyle kurulur"

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Mentör | Kamera / başlık kartı | Açılış: bu videonun sonunda üç komut sürüm döndürecek |
| 2 | 1:00 | Mentör | Şema: kurulum haritası | Neden: Node ve Git ne işe yarar, Paket 0'ın bütünü |
| 3 | 1:30 | Mentör ekranı | nodejs.org, kurulum sihirbazı | Node.js LTS indirme ve kurma |
| 4 | 1:30 | Mentör ekranı | git-scm.com, kurulum sihirbazı | Git kurma, varsayılanlar, dikkat edilecek iki ekran |
| 5 | 1:00 | Mentör ekranı | Yeni terminal | Üç komut, sürüm kontrolü, "tanınmıyor" hatası |
| 6 | 0:30 | Mentör | Kamera | Kapanış: kontrol sorusu, sıradaki video |

### 🎙️ Konuşma metni

**Sahne 1 · [Mentör]**
"Merhaba, OpenGIS Türkiye Web GIS atölyesinin kurulum videolarına hoş geldiniz. Ben bu atölyenin mentörlerinden biriyim. Altı kısa videoda bilgisayarınızı dört haftalık projeye hazırlayacağız. Bu ilk videonun sonunda bilgisayarınızda Node.js ve Git kurulu olacak ve terminalde üç komutun sürüm numarası döndürdüğünü göreceksiniz."

**Sahne 2 · [Mentör · Ekran: kurulum haritası şeması]**
"Önce büyük resme bakalım. Atölyede Kadıköy Kent Platformu'nu geliştireceğiz ve bu hafta Sprint 0: ortam hazırlığı. Gerçek CBS projelerinde de ilk iş budur; sunucu, hesap ve yetki hazır olmadan ekip çalışmaya başlayamaz. Şemada altı kutu var, her video bir kutu.

Bugünün kutusunda iki araç var. **Node.js**, AI'ın yazacağı web uygulamasını sizin bilgisayarınızda çalıştıran motor. Onunla birlikte **npm** gelir; uygulamanın ihtiyaç duyduğu hazır paketleri indirir. **Git** ise projenin kayıt defteri: her değişikliği bir 'kurtarma noktası' olarak saklar. Kod yazmayacaksınız ama bu iki araç olmadan AI'ın yazdığı kod ne çalışır ne de güvenle geri alınır."

**Sahne 3 · [Mentör ekranı: nodejs.org, kurulum sihirbazı]**
"nodejs.org adresine gidiyoruz. Sayfada iki seçenek görebilirsiniz; biz **LTS** yazanı seçiyoruz. LTS 'uzun süreli destek' demek, yani kararlı sürüm. Atölye için 22 ya da üzeri öneriliyor, en az 20.19 gerekiyor; bugün indirdiğiniz LTS bunu zaten karşılar. İndirilen kurulum dosyasını açıyoruz ve ekranlarda varsayılanlarla ilerliyoruz: İleri, sözleşmeyi kabul, İleri. Sihirbaz 'ek araçları da kur' diye bir kutu sorarsa işaretlemeniz gerekmiyor. Kurulum bitince Kapat."

**Sahne 4 · [Mentör ekranı: git-scm.com, kurulum sihirbazı]**
"Şimdi git-scm.com. Windows için indirme düğmesine basıyoruz. Git'in kurulumunda çok sayıda ekran var; korkmayın, neredeyse hepsinde varsayılan doğru. İki ekrana dikkat edelim. Birincisi varsayılan editör sorusu: listeden Visual Studio Code'u seçebilirsiniz, VS Code'u bir sonraki videoda kuracağız. İkincisi PATH ekranı: önerilen seçenek kalsın, böylece Git her terminalden çalışır. Gerisi İleri, İleri, Kur.

macOS kullanıyorsanız Git çoğu zaman hazır gelir; terminalde komutu yazdığınızda gerekirse sistem kurmayı kendisi önerir."

**Sahne 5 · [Mentör ekranı: yeni bir terminal]**
"Şimdi kontrol. Önemli bir ayrıntı: kurulumdan önce açık olan terminal yeni araçları tanımaz, bu yüzden terminali kapatıp **yeniden açıyoruz**. Üç komut yazıyoruz: `node -v`, `npm -v` ve `git --version`. Üçü de birer sürüm numarası döndürdü; node için v22 ya da üzeri görüyoruz; en az 20.19 olmalı.

'Komut tanınmıyor' derse ilk yapılacak şey terminali yeniden açmak, gerekirse bilgisayarı yeniden başlatmak. Kurumsal bilgisayarda yönetici izni yüzünden kurulum engellenirse kişisel bilgisayar ya da GitHub Codespaces kullanabilirsiniz; kurulum gününde mentörler bunda yardım eder.

Bir de şunu bilin: bu üç komutu yazmanız, terminalle ilgili bilmeniz gereken neredeyse her şey. Atölye boyunca komutları AI ya da teknik asistan önerecek; sizin işiniz komutun ne yapacağını sormak ve sonucu okumak."

**Sahne 6 · [Mentör]**
"Kontrol sorumuz: üç komut da sürüm döndürüyor mu? Döndürüyorsa K1 tamam; ekran görüntüsünü topluluk kanalına atabilirsiniz. Sıradaki videoda VS Code'u, eklentileri ve AI asistanını kuruyoruz."

### ✅ Kontrol sorusu

Üç komut da sürüm döndürüyor mu?

**Beklenen cevap:** Evet: `node -v` v22 veya üzerini (en az 20.19), `npm -v` ve `git --version` birer sürüm numarasını gösteriyor. Biri "tanınmıyor" diyorsa terminal yeniden açılır, olmazsa PATH kontrolü için mentöre yazılır.

### 📝 Video açıklaması (YouTube)

Kadıköy Kent Platformu atölyesi, Sprint 0: Node.js LTS ve Git kurulumu, terminalde sürüm kontrolü (Kurulum günü · K1).
Kontrol komutları: `node -v` · `npm -v` · `git --version`
Katılımcı kontrol listesi: el kitabında "Başlarken" sayfası.
Kaynaklar: https://nodejs.org · https://git-scm.com/downloads

---

## 0.2 VS Code, eklentiler ve AI asistanı (6 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici VS Code'u, üç eklentiyi ve atölyenin AI kod asistanını kurmuş, asistandan ilk cevabı almış olur. |
| **Neden önemli (proje dili)** | VS Code proje ofisimiz, AI asistanı yazılım ekibimiz; ekiple ilk "tanışma toplantısı" bu videoda yapılır. |
| **Canlı derste karşılığı** | Kurulum günü, 10–50. dakika kontrol listesi · **K2** VS Code ve AI asistanı çalışıyor |
| **Kaydeden** | Mentör · Mentör ekranı |

### 🎬 Hazırlık

- [ ] Tarayıcıda [code.visualstudio.com](https://code.visualstudio.com) açık
- [ ] Atölyede kullanılacak AI kod asistanına erişimi olan kayıt hesabı (giriş bilgileri ekranda görünmez; giriş adımı kurguda kesilir)
- [ ] Gösterilecek ilk soru: *"Merhaba. Bana Node.js'in ne işe yaradığını tek cümleyle açıklar mısın?"*
- [ ] Şema: `paket-0-kurulum-haritasi.excalidraw` (K2 kutusu vurgulu)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Mentör | Kamera | Açılış |
| 2 | 1:00 | Mentör | Şema: kurulum haritası | Neden: proje ofisi ve yazılım ekibi benzetmesi |
| 3 | 1:00 | Mentör ekranı | code.visualstudio.com, kurulum | VS Code kurulumu, yazı boyutu, Türkçe dil paketi isteğe bağlı |
| 4 | 1:30 | Mentör ekranı | Extensions paneli | Oxc (oxlint), Prettier, GitLens; ne işe yaradıkları |
| 5 | 1:30 | Mentör ekranı | AI asistanı paneli | Asistan kurulumu, giriş, ilk soru ve cevap |
| 6 | 0:30 | Mentör | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Mentör]**
"İkinci videodayız. Bu videonun sonunda VS Code bilgisayarınızda kurulu olacak, üç eklentisi yüklü olacak ve AI kod asistanından ilk cevabınızı almış olacaksınız."

**Sahne 2 · [Mentör · Ekran: kurulum haritası şeması]**
"Bu atölyede bir proje ekibi gibi çalışıyoruz. Ana eğitmen proje yöneticisi, teknik asistan teknik lider, AI kod asistanı da yazılım ekibi. VS Code ise ekibin çalıştığı ofis: dosyalar, terminal ve AI sohbeti aynı pencerede. Siz bu ofiste şartnameyi yazacak, AI'ın planını okuyacak ve teslim edileni denetleyeceksiniz. Kod bilmeniz gerekmiyor; ama ofisin kapısının nerede olduğunu bilmeniz gerekiyor."

**Sahne 3 · [Mentör ekranı: code.visualstudio.com, kurulum sihirbazı]**
"code.visualstudio.com adresinden işletim sisteminize uygun sürümü indiriyoruz. Kurulumda bir ekrana dikkat: 'PATH'e ekle' ve 'Code ile aç' seçenekleri işaretli kalsın. Böylece bir klasöre sağ tıklayıp doğrudan VS Code'da açabilirsiniz.

VS Code açıldı. İlk iş yazı boyutunu büyütmek; ayarlardan 'font size' aratıp 18 yapıyorum. Arayüzü Türkçe kullanmak isterseniz Türkçe dil paketini kurabilirsiniz, ama videolarda menü adlarını İngilizce söyleyeceğiz."

**Sahne 4 · [Mentör ekranı: Extensions paneli]**
"Soldaki kare simgeyle eklentiler paneline geçiyoruz. Üç eklenti kuracağız. **Oxc**, koddaki olası hataların altını çizer; bir yazım denetimi gibi. Projede oxlint kullanılıyor, bu eklenti onun VS Code'daki karşılığı. **Prettier**, kodu düzenli bir biçimde hizalar; AI'ın yazdığı kod herkesin ekranında aynı görünür. **GitLens**, bir satırı kimin, ne zaman değiştirdiğini gösterir; AI'ın neye dokunduğunu takip ederken çok işimize yarayacak. Her birini aratıp Install diyoruz. Eklenti panelinde başka önerileri de görebilirsiniz; şimdilik bu üçü yeter. Projede de kapsam dışı paket eklemiyoruz, kendi ofisimizde de öyle."

**Sahne 5 · [Mentör ekranı: AI asistanı paneli]**
"Şimdi yazılım ekibimizi işe alıyoruz. Atölyede kullanılacak AI kod asistanını, katılımcı sayfasındaki yönergeye göre kuruyoruz ve hesabımızla giriş yapıyoruz. Giriş ekranını kayıttan çıkardık; sizin ekranınızda tarayıcı açılıp onay isteyebilir.

Asistan paneli açıldı. İlk soruyu yazıyorum: 'Merhaba. Bana Node.js'in ne işe yaradığını tek cümleyle açıklar mısın?' Cevap geldi. Bakın, cevabı okuyup bir önceki videoda söylediğimizle karşılaştırıyorum. Atölye boyunca yapacağımız şey tam olarak bu: AI'a iş vermek ve cevabını denetlemek. AI'ın sözüne değil, kontrol ettiğimiz sonuca güveniyoruz.

Bir alışkanlığı da baştan kazanalım: AI bir komut çalıştırmak ya da bir dosyayı değiştirmek için onay istediğinde, okumadan 'evet' demiyoruz. Bazı asistanlarda 'her şeyi otomatik onayla' gibi bir ayar bulunur; atölyede bu ayar kapalı kalıyor. Sohbete de hiçbir zaman şifre, token ya da gizli anahtar yapıştırmıyoruz. Bir sonraki videolarda bu kuralın neden bu kadar önemli olduğunu göreceksiniz."

**Sahne 6 · [Mentör]**
"Kontrol sorusu: asistan cevap veriyor mu? Veriyorsa K2 tamam. Sıradaki videoda GitHub hesabını açıp ilk push'umuzu yapacağız."

### ✅ Kontrol sorusu

Asistan cevap veriyor mu?

**Beklenen cevap:** Evet: VS Code içindeki AI asistanı basit bir soruya anlamlı bir cevap veriyor. Cevap gelmiyorsa giriş ya da erişim sorunudur; mentöre yazılır.

### 📝 Video açıklaması (YouTube)

Sprint 0: VS Code kurulumu, Oxc (oxlint), Prettier ve GitLens eklentileri, AI kod asistanına ilk soru (Kurulum günü · K2).
İlk soru: "Merhaba. Bana Node.js'in ne işe yaradığını tek cümleyle açıklar mısın?"
Katılımcı kontrol listesi: el kitabında "Başlarken" sayfası.
Kaynaklar: https://code.visualstudio.com · https://code.visualstudio.com/docs

---

## 0.3 GitHub hesabı ve ilk push (8 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici starter deposunu fork'lamış, bilgisayarına klonlamış, ilk commit'ini yapıp GitHub'a göndermiş olur. |
| **Neden önemli (proje dili)** | GitHub projenin ortak arşivi ve teslim noktası; ödevler, PR'lar ve Pazar kabul toplantısı buradaki commit'lere bakılarak yapılır. |
| **Canlı derste karşılığı** | Kurulum günü, 50–80. dakika: fork, clone, ilk commit ve push · **K3** GitHub'da kendi deposu ve ilk commit'i var |
| **Kaydeden** | Mentör · Mentör ekranı |

### 🎬 Hazırlık

- [ ] Kayda özel GitHub hesabı (gerçek ad ve e-posta görünmez; örnek ad "Atölye Mentör", e-posta `eposta@ornek.com`)
- [ ] `web-gis-vibe-starter` deposunun `main` dalı GitHub'da açık
- [ ] Şema: `paket-0-git-yolculugu.excalidraw`
- [ ] Gösterilecek komutlar: "Başlarken" sayfasındaki "3. İlk depo" bloğu
- [ ] Kimlik doğrulama için GitHub CLI (`gh auth login`) kurulu; token ya da tek kullanımlık kod ekranda görünmez

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Mentör | Kamera | Açılış |
| 2 | 1:30 | Mentör | Şema: Git yolculuğu | Neden: fork, clone, commit, push dört adımı |
| 3 | 1:00 | Mentör ekranı | github.com | Hesap açma notu, starter deposunu fork'lama |
| 4 | 2:00 | Mentör ekranı | Terminal | `git config`, `git clone`, `cd`, `git checkout -b ilk-adim` |
| 5 | 2:00 | Mentör ekranı | Terminal + GitHub | Değişiklik, commit, push; `gh auth login`; GitHub'da commit'i görme |
| 6 | 1:00 | Mentör | Kamera | Kapanış: `.env` uyarısı, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Mentör]**
"Üçüncü videodayız. Bu videonun sonunda GitHub'da kendi deponuz olacak ve içinde kendi adınızla bir commit göreceksiniz. Bu, kurulum gününün belki de en önemli kontrolü; çünkü dört hafta boyunca bütün ödevleriniz buradan teslim edilecek."

**Sahne 2 · [Mentör · Ekran: Git yolculuğu şeması]**
"Şemada dört adım var. Birincisi **fork**: atölyenin starter deposunu kendi GitHub hesabınıza kopyalamak. Proje arşivinden kendi çalışma dosyanızı çıkarmak gibi düşünün. İkincisi **clone**: GitHub'daki o kopyayı kendi bilgisayarınıza indirmek. Üçüncüsü **commit**: projenin o anki hâlinin bir fotoğrafını çekip altına açıklama yazmak. Dördüncüsü **push**: bu fotoğrafları GitHub'a geri göndermek.

Sahadan bir benzetme: eskiden pafta arşivinde her revizyon ayrı bir kopya olarak saklanır, kimin neyi değiştirdiği bir deftere yazılırdı. Git bunu otomatik yapan defter. AI ile çalışırken bu defter sizin geri alma tuşunuz olacak; bunu Paket 1'de ayrıntılı konuşacağız."

**Sahne 3 · [Mentör ekranı: github.com]**
"Henüz hesabınız yoksa github.com'da Sign up ile açıyorsunuz; ücretsiz hesap yeterli. Kullanıcı adınızı düşünerek seçin, ödevlerinizin adresinde görünecek.

Şimdi starter deposunun sayfasındayız: `web-gis-vibe-starter`. İçine kısaca bakalım: bir README, işe yarayan promptları saklayacağımız `prompts.md`, örnek veri klasörü `data` ve ileride veritabanı değişikliklerinin kaydedileceği `supabase/migrations` klasörü. Henüz uygulama kodu yok; onu Salı günü AI ile birlikte üreteceğiz. Sağ üstteki **Fork** düğmesine basıyorum, sahibi olarak kendi hesabımı seçiyorum ve Create fork diyorum. Birkaç saniye sonra adres çubuğunda artık kendi kullanıcı adımı görüyorum. Bu depo artık benim."

**Sahne 4 · [Mentör ekranı: terminal]**
"Terminale geçiyoruz. Git'e önce kim olduğumuzu söylememiz gerekiyor; commit'lerin altına bu imza düşer. `git config --global user.name` ve ardından tırnak içinde adınız soyadınız. Sonra `git config --global user.email` ve GitHub'da kullandığınız e-posta. Ben örnek bir ad ve örnek bir e-posta kullanıyorum.

GitHub'da kendi fork'umun sayfasında yeşil **Code** düğmesine basıp adresi kopyalıyorum. Terminalde `git clone` ve adresi yapıştırıyorum. Depo indi. `cd web-gis-vibe-starter` ile klasöre giriyorum.

Son olarak kendime bir çalışma dalı açıyorum: `git checkout -b ilk-adim`. Dal, projenin paralel bir kopyası demek; ana dalı bozmadan denemeler yaparız. Hazır ders adımları da atölye boyunca dallarda duracak."

**Sahne 5 · [Mentör ekranı: terminal ve GitHub]**
"İlk değişikliği yapıyoruz: README dosyasına bir satır ekliyorum, 'Benim Web GIS uygulamam'. Şimdi kaydediyoruz. `git add .` değişiklikleri fotoğrafa hazırlar, `git commit -m "İlk commit"` fotoğrafı çeker. Sonra `git push -u origin ilk-adim`.

Burada çoğu kişi takılır: GitHub artık şifreyle push kabul etmiyor. En kolay yol GitHub CLI: terminalde `gh auth login` yazıyorum, GitHub.com'u ve tarayıcıyla girişi seçiyorum. Ekranda tek kullanımlık bir kod çıkıyor; onu kayıtta bulanıklaştırdık. Tarayıcıda kodu girip onaylıyorum. Şimdi push'u tekrarlıyorum ve bu sefer geçti.

GitHub sayfamı yeniliyorum, dal menüsünden `ilk-adim`'ı seçiyorum ve işte commit'im: kendi adım ve 'İlk commit' mesajı. Commit'e tıklayınca neyin değiştiğini de görüyorum: README dosyasına eklenen tek satır yeşil renkte. Buna diff diyoruz; AI'ın neyi değiştirdiğini ileride tam olarak böyle göreceğiz.

Push sırasında 'reddedildi' ya da 'izin yok' gibi bir mesaj alırsanız çoğunlukla başkasının deposunu, yani fork'lamadan doğrudan starter deposunu klonlamışsınızdır. Adres çubuğunda kendi kullanıcı adınızın olduğunu kontrol edin."

**Sahne 6 · [Mentör]**
"Bir güvenlik kuralıyla bitirelim. İlerleyen haftalarda Supabase adresinizi ve anahtarınızı `.env` adlı bir dosyaya koyacağız. Starter deposundaki `.gitignore` dosyası bu dosyanın GitHub'a gitmesini engelliyor; o satırı asla silmeyin.

Kontrol sorusu: kendi commit'ini görüyor musun? Görüyorsanız K3 tamam. Sıradaki video isteğe bağlı Docker kurulumu; Docker'a ihtiyacınız yoksa doğrudan 0.5'e geçebilirsiniz."

### ✅ Kontrol sorusu

Kendi commit'ini görüyor musun?

**Beklenen cevap:** Evet: GitHub'da kendi fork'umun `ilk-adim` dalında, kendi adımla atılmış "İlk commit" görünüyor. Görünmüyorsa çoğunlukla push kimlik doğrulamasında kalmıştır; `gh auth login` ile tekrar denenir.

### 📝 Video açıklaması (YouTube)

Sprint 0: GitHub hesabı, starter deposunu fork'lama, clone, ilk commit ve push (Kurulum günü · K3).
Depo: `web-gis-vibe-starter` · dal: `ilk-adim` (kendi oluşturduğunuz)
Komutlar: el kitabında "Başlarken" sayfası, "3. İlk depo" bölümü.
Kaynaklar: https://docs.github.com · https://cli.github.com · https://git-scm.com/doc

---

## 0.4 Docker Desktop (isteğe bağlı) (5 dk)

| | |
|---|---|
| **Bu videonun sonunda** | Docker'a ihtiyacı olup olmadığını bilen izleyici, gerekiyorsa Docker Desktop'ı kurup `hello-world` testini çalıştırmış olur. |
| **Neden önemli (proje dili)** | Docker, Supabase'i kendi bilgisayarında çalıştırmak isteyen ileri katılımcılar için bir "taşınabilir şantiye"; temel görevler için gerekmez. |
| **Canlı derste karşılığı** | Kurulum günü kontrol listesinde zorunlu değil; "Başlarken" sayfasındaki isteğe bağlı satır |
| **Kaydeden** | Mentör · Mentör ekranı |

### 🎬 Hazırlık

- [ ] Tarayıcıda [docs.docker.com](https://docs.docker.com) "Docker Desktop" kurulum sayfası açık
- [ ] Windows'ta WSL 2 gereksinimi için tek not kartı
- [ ] Gösterilecek komut: `docker run hello-world`
- [ ] Şema: `paket-0-kurulum-haritasi.excalidraw` (Docker kutusu kesik çizgili)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Mentör | Kamera | Açılış ve "bu video sizin için mi?" |
| 2 | 1:00 | Mentör | Şema: kurulum haritası | Neden isteğe bağlı, kimler kurmalı |
| 3 | 1:30 | Mentör ekranı | docs.docker.com, kurulum sihirbazı | İndirme, WSL 2 notu, ilk açılış |
| 4 | 1:30 | Mentör ekranı | Terminal | `docker run hello-world`, çıktıyı okuma |
| 5 | 0:30 | Mentör | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Mentör]**
"Bu video isteğe bağlı. Bu videonun sonunda Docker'a ihtiyacınız olup olmadığını bileceksiniz; gerekiyorsa kurup ilk testini çalıştırmış olacaksınız. İhtiyacınız yoksa gönül rahatlığıyla bir sonraki videoya geçin."

**Sahne 2 · [Mentör · Ekran: kurulum haritası, Docker kutusu kesik çizgili]**
"Atölyede veritabanımız Supabase'in bulutunda duruyor; her katılımcı kendi ücretsiz geliştirme projesini açıyor. Bu yüzden temel görevlerin hiçbiri Docker gerektirmiyor.

Docker ne işe yarar? Bir uygulamayı bütün bağımlılıklarıyla birlikte paketleyip her bilgisayarda aynı şekilde çalıştırır. Taşınabilir bir şantiye konteyneri gibi düşünün: içi hazır döşenmiş, nereye koyarsanız aynı. Supabase'i internete çıkmadan kendi bilgisayarınızda çalıştırmak isteyen, kod merakı olan ileri katılımcılar için faydalı. Kurumsal bilgisayarlarda genellikle yönetici izni ister; izin yoksa zorlamayın, atölyede hiçbir şey kaybetmezsiniz.

Bilmeniz gereken bir şey daha: Docker bilgisayarınızda epey bellek ve disk alanı kullanır. Eski ya da düşük bellekli bir bilgisayarda diğer araçları yavaşlatabilir. Kural basit: emin değilseniz kurmayın; ihtiyaç duyarsanız atölyenin ortasında da kurabilirsiniz. Gerçek projelerde de böyledir; her ekip üyesinin her aracı kurması gerekmez, ihtiyaç kadar kurulum yapılır."

**Sahne 3 · [Mentör ekranı: docs.docker.com, kurulum sihirbazı]**
"Docker'ın resmî belgelerinde Docker Desktop sayfasına gidiyoruz ve işletim sistemimize uygun kurulum dosyasını indiriyoruz. Windows'ta kurulum WSL 2 adlı bir bileşen ister; sihirbaz bunu kendisi önerir, varsayılanı bırakın. Kurulum bitince bilgisayar yeniden başlatma isteyebilir.

Docker Desktop ilk açıldığında hizmet koşullarını onaylamanızı ister ve bir hesapla giriş önerir; atölye için hesap şart değil, bu adımı atlayabilirsiniz. Sol alttaki göstergede motorun çalıştığını görüyoruz."

**Sahne 4 · [Mentör ekranı: terminal]**
"Şimdi test. Yeni bir terminal açıp `docker run hello-world` yazıyorum. Docker önce bu küçük test paketini internetten indiriyor, sonra çalıştırıyor. Çıktının başında 'Hello from Docker!' satırını görüyoruz; altındaki uzun açıklama, Docker'ın bu mesajı üretmek için hangi adımları attığını anlatıyor. Bu satırı gördüyseniz kurulum tamam.

Hata alırsanız en sık neden Docker Desktop'ın açık olmaması; uygulamayı başlatıp motorun çalıştığını bekleyin ve komutu tekrarlayın. Windows'ta sanallaştırmanın kapalı olduğunu söyleyen bir uyarı görürseniz bu bir BIOS ayarıdır; kurumsal bilgisayarda bilgi işlem biriminize, kişisel bilgisayarda kurulum gününde mentörlere danışın. Bu sorun sizi bir saatten fazla uğraştırıyorsa bırakın; Docker'sız devam etmek tamamen geçerli bir seçim."

**Sahne 5 · [Mentör]**
"Kontrol sorusu: `hello-world` çıktısı alındı mı? Aldıysanız hazırsınız. Sıradaki videoda Supabase ve Cloudflare hesaplarını açıyoruz; bu video herkes için."

### ✅ Kontrol sorusu

`hello-world` çıktısı alındı mı?

**Beklenen cevap:** Docker kuran katılımcı için evet: terminalde "Hello from Docker!" satırı görünüyor. Docker kurmayan katılımcı için bu soru atlanır; kurulum gününün hiçbir kabul kriteri Docker'a bağlı değil.

### 📝 Video açıklaması (YouTube)

Sprint 0, isteğe bağlı: Docker Desktop kurulumu ve `docker run hello-world` testi. Yalnızca Supabase'i yerelde çalıştırmak isteyen ileri katılımcılar için.
Kontrol komutu: `docker run hello-world` → "Hello from Docker!"
Kaynaklar: https://docs.docker.com/desktop/ · https://supabase.com/docs/guides/local-development

---

## 0.5 Supabase ve Cloudflare hesapları (6 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici Supabase'de atölyeye özel boş bir geliştirme projesi açmış ve Cloudflare hesabını oluşturmuş olur. |
| **Neden önemli (proje dili)** | Supabase projenin veritabanı sunucusu, Cloudflare yayın ortamı; ikisi de ekibin sahada çalışacağı "erişimler"dir ve geliştirme ortamı gerçek veriden ayrı tutulur. |
| **Canlı derste karşılığı** | Kurulum günü, 80–110. dakika · **K4** Supabase geliştirme projesi açık · **K6** Hiçbir gizli anahtar paylaşılmadı |
| **Kaydeden** | Mentör · Mentör ekranı |

### 🎬 Hazırlık

- [ ] Kayda özel Supabase ve Cloudflare hesapları; e-posta adresleri kurguda bulanıklaştırılır
- [ ] Proje adı önerisi: `kadikoy-kent-gelistirme`; bölge: Frankfurt
- [ ] Veritabanı şifresi bir şifre yöneticisinde üretilir, **ekranda gösterilmez**
- [ ] Project Settings → API ekranı gösterilecekse anahtarlar önceden bulanıklaştırma maskesiyle kapatılır
- [ ] Şema: `paket-0-kurulum-haritasi.excalidraw` (Supabase + Cloudflare kutusu)

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Mentör | Kamera | Açılış |
| 2 | 1:00 | Mentör | Şema: kurulum haritası | Neden: veritabanı ve yayın; geliştirme ortamı ayrımı |
| 3 | 2:00 | Mentör ekranı | supabase.com panel | Hesap, yeni proje, bölge, şifre, proje paneli |
| 4 | 1:00 | Mentör ekranı | Supabase Project Settings (bulanık) | İki anahtar türü, service role key kuralı |
| 5 | 1:00 | Mentör ekranı | dash.cloudflare.com | Cloudflare hesabı, panelde Workers & Pages yeri |
| 6 | 0:30 | Mentör | Kamera | Kapanış |

### 🎙️ Konuşma metni

**Sahne 1 · [Mentör]**
"Beşinci videodayız. Bu videonun sonunda Supabase'de atölyeye özel, boş bir geliştirme projeniz ve bir Cloudflare hesabınız olacak."

**Sahne 2 · [Mentör · Ekran: kurulum haritası şeması]**
"Kadıköy Kent Platformu'nun iki dış hizmete ihtiyacı var. **Supabase**, PostgreSQL ve PostGIS üzerine kurulu bir bulut veritabanı: yeşil alanlar, deprem kayıtları ve kullanıcılar orada duracak. **Cloudflare**, son haftada uygulamamızı internete açacağımız yayın ortamı.

En önemli kural şu: atölye için **ayrı bir geliştirme projesi** açıyoruz. Gerçek projelerde de test sunucusu ile canlı sunucu ayrıdır; denemeyi canlı veride yapmayız. Bu projeye gerçek ya da kişisel veri koymuyoruz, çünkü bir sonraki videoda AI asistanını bu veritabanına bağlayacağız.

Sahadan bir hatırlatma: birçoğumuz bir test sunucusunda 'sadece bir deneme' diye yapılan bir işlemin aslında canlı veritabanında yapıldığını görmüştür. Atölyede bunun önüne en baştan, ayrı bir proje açarak ve adını açıkça koyarak geçiyoruz."

**Sahne 3 · [Mentör ekranı: supabase.com panel]**
"supabase.com'da Start your project diyoruz ve GitHub hesabımızla giriş yapıyoruz; ayrı bir şifre ezberlemenize gerek kalmıyor. Ücretsiz plan atölye için yeterli.

New project. Proje adı: `kadikoy-kent-gelistirme`; adında 'geliştirme' geçmesi, ileride hangi projeye bağlandığınızı kontrol ederken işinizi kolaylaştırır. Veritabanı şifresini sihirbazın 'üret' düğmesiyle oluşturuyoruz ve bir şifre yöneticisine kaydediyoruz; ben ekranda göstermiyorum, siz de kimseyle paylaşmayın. Bölge olarak **Frankfurt**'u seçiyoruz, Türkiye'ye en yakın seçeneklerden biri. Create new project.

Proje birkaç dakikada hazırlanıyor. Hazır olunca panelde proje adımızı görüyoruz; soldaki menüde Table Editor boş. K4 kontrolü tam bu: proje açık ve içinde veri yok."

**Sahne 4 · [Mentör ekranı: Supabase Project Settings, anahtarlar bulanık]**
"Ayarlarda API anahtarlarının bulunduğu bölüme kısaca bakalım; değerleri kayıtta kapattık. İki tür anahtar var. Biri tarayıcıda kullanılan, herkese açık sayılan anahtar; ne görebileceğini veritabanındaki kurallar belirler. Diğeri **service role key**: bütün kuralları atlayan, tam yetkili anahtar. Bu anahtar sohbete, ekrana, GitHub'a ve AI'a asla girmez. Bir rehber, bir web sayfası ya da AI sizden bunu isterse reddedin. Bu K6'nın konusu ve dört hafta boyunca tekrar edeceğiz."

**Sahne 5 · [Mentör ekranı: dash.cloudflare.com]**
"Şimdi Cloudflare. dash.cloudflare.com adresinde Sign up ile ücretsiz hesap açıyoruz, e-postamızı doğruluyoruz. Panelde şimdilik hiçbir şey yapmıyoruz; sadece sol menüde Workers & Pages bölümünün yerini görelim. Dördüncü haftada uygulamamızı buradan yayına alacağız. Bugünkü iş yalnızca hesabın hazır olması.

Neden şimdiden açıyoruz? Çünkü hesap doğrulaması, e-posta onayı gibi adımlar bazen bir gün sürebilir. Projenin son haftasında yayın günü 'hesabım onaylanmadı' demek istemeyiz. Kurulum gününün vakasında konuştuğumuz gibi: erişimler de bir teslimattır ve son güne bırakılmaz."

**Sahne 6 · [Mentör]**
"Kontrol sorusu: Supabase paneline girebiliyor musun? Girebiliyor ve geliştirme projenizi görüyorsanız K4 tamam. Son videoda AI asistanını MCP ile bu projeye bağlayacağız."

### ✅ Kontrol sorusu

Supabase paneline girebiliyor musun?

**Beklenen cevap:** Evet: Supabase panelinde atölyeye özel geliştirme projesi görünüyor ve içinde gerçek ya da kişisel veri yok. Cloudflare hesabı da açık; service role key hiçbir yerde paylaşılmadı.

### 📝 Video açıklaması (YouTube)

Sprint 0: Supabase'de atölyeye özel geliştirme projesi (Frankfurt, ücretsiz plan) ve Cloudflare hesabı (Kurulum günü · K4, K6).
Kural: geliştirme projesine gerçek veri yok; service role key hiçbir yerde paylaşılmaz.
Kaynaklar: https://supabase.com/docs · https://developers.cloudflare.com

---

## 0.6 MCP bağlantıları (8 dk)

| | |
|---|---|
| **Bu videonun sonunda** | İzleyici AI asistanını Supabase MCP ile yalnızca kendi geliştirme projesine bağlamış ve test sorusuna cevap almış olur. |
| **Neden önemli (proje dili)** | MCP, yazılım ekibine (AI) veritabanına kontrollü bir erişim kartı vermek demektir: hangi projeye girebileceği sınırlı, yaptığı her iş onayımıza bağlı. |
| **Canlı derste karşılığı** | Kurulum günü, 80–110. dakika, MCP test sorusu · **K5** AI, MCP üzerinden veritabanına bağlanıyor · **K6** gizli anahtar paylaşılmadı |
| **Kaydeden** | Mentör · Mentör ekranı |

### 🎬 Hazırlık

- [ ] 0.5'te açılan boş geliştirme projesi; proje kimliği (`project_ref`) panelde bulunmuş
- [ ] AI asistanının MCP yapılandırma dosyası açık; içerik [MCP kurulumu](../../mcp/kurulum.md) sayfasındaki örnekle aynı
- [ ] Gösterilecek prompt: *"Veritabanımda hangi tablolar var? MCP araçlarını kullan."*
- [ ] [MCP güvenliği](../../mcp/guvenlik.md) sayfasındaki "Onaylamadan önce sor" kutusu tek slayt olarak hazır
- [ ] Şema: `paket-0-mcp-kopru.excalidraw`

### 🗺️ Sahne akışı

| # | Süre | Kim | Ekran | İçerik |
|---|---|---|---|---|
| 1 | 0:30 | Mentör | Kamera | Açılış |
| 2 | 1:30 | Mentör | Şema: MCP köprüsü | Neden: MCP nedir, hangi işleri AI'a yaptıracağız |
| 3 | 1:30 | Mentör | Slayt: güvenlik kuralları | Geliştirme projesi, `project_ref`, otomatik onay kapalı, service role key yok |
| 4 | 2:00 | Mentör ekranı | Supabase panel + yapılandırma dosyası | `project_ref` bulma, Supabase MCP satırı, OAuth onayı |
| 5 | 1:30 | Mentör ekranı | AI sohbeti | Test sorusu, onay isteğini sesli okuma, cevap |
| 6 | 1:00 | Mentör | Kamera | Kapanış: sık sorunlar, Cloudflare MCP notu, kontrol sorusu |

### 🎙️ Konuşma metni

**Sahne 1 · [Mentör]**
"Kurulum videolarının sonuncusundayız. Bu videonun sonunda AI asistanınız yalnızca kendi geliştirme projenize bağlı olacak ve 'veritabanımda hangi tablolar var' sorusuna cevap verecek. Boş bir liste de doğru cevaptır; projemiz henüz boş."

**Sahne 2 · [Mentör · Ekran: MCP köprüsü şeması]**
"MCP, Model Context Protocol'ün kısaltması. Basitçe: AI asistanının Supabase gibi araçlarda iş yapmasını sağlayan bir köprü. Şemada solda AI, sağda Supabase projemiz, ortada bu köprü var.

Neden buna ihtiyacımız var? Atölyede tablo oluşturmak, veriyi kontrol etmek, harita karolarını üreten fonksiyonu yazmak gibi işleri panelde tıklayarak yapmayacağız; AI'a MCP üzerinden yaptıracağız. AI SQL'i hazırlayacak, biz okuyup onaylayacağız. Sahadan benzetme: yükleniciye sunucu odasının anahtarını vermezsiniz; refakatli, tek odaya sınırlı bir giriş kartı verirsiniz ve her işlemi imzalatırsınız. MCP bağlantımız da tam böyle kurulacak."

**Sahne 3 · [Mentör · Ekran: güvenlik kuralları slaytı]**
"Bağlamadan önce dört kural. Bir: **yalnızca geliştirme projesi**; gerçek veri içeren bir projeyi MCP'ye bağlamıyoruz. İki: **tek projeye kısıtla**; bağlantı adresinde `project_ref` mutlaka bulunur, yoksa AI hesaptaki bütün projelere erişir. Üç: **otomatik onay kapalı**; AI'ın çalıştıracağı her işlem okunmadan onaylanmaz. Dört: **service role key yok**; MCP OAuth ile, yani tarayıcıda 'izin veriyorum' diyerek bağlanır, hiçbir anahtar kopyalanmaz.

Bir de ileride göreceğiniz bir risk var: veritabanındaki ya da bir web sayfasındaki bir metin AI'a talimat gibi görünebilir. Veriden gelen 'şunu yap' cümlelerine uyulmaz. Ayrıntılar el kitabındaki MCP güvenliği sayfasında."

**Sahne 4 · [Mentör ekranı: Supabase panel ve yapılandırma dosyası]**
"Önce proje kimliğimizi buluyoruz. Supabase panelinde proje ayarlarında 'Project ID' ya da 'Reference ID' yazan değer bu; adres çubuğunda da görünür. Gizli bir anahtar değil, projenin adresi gibi düşünebilirsiniz.

Şimdi AI asistanımızın MCP yapılandırmasını açıyoruz. Asistandan asistana dosyanın yeri değişir; katılımcı sayfasındaki yönergede yazıyor. İçeriği el kitabındaki örnekle aynı: `supabase` adlı bir sunucu, türü `http`, adresi `mcp.supabase.com/mcp`, sonunda soru işareti ve `project_ref=` ardından kendi proje kimliğimiz. Kaydediyoruz ve asistanı yeniden başlatıyoruz.

Asistan bağlanmaya çalışınca tarayıcıda Supabase'in onay sayfası açılıyor. Burada iki şeye bakıyorum: doğru hesap mı ve erişim istenen organizasyon doğru mu? Onaylıyorum. Gördüğünüz gibi hiçbir anahtar kopyalamadık."

**Sahne 5 · [Mentör ekranı: AI sohbeti]**
"Test sorusunu yazıyorum: 'Veritabanımda hangi tablolar var? MCP araçlarını kullan.'

AI bir MCP aracını çalıştırmak için onay istiyor. Otomatik onaylamıyoruz; önce soruları sesli okuyoruz. Hangi projeye bağlanıyor? Ekranda gördüğüm proje kimliği paneldekiyle aynı, adı 'geliştirme'. Sadece listeleme mi yapıyor? Evet, aracın adı tabloları listelemek; ne `DROP` var ne `DELETE`. Bir anahtar istiyor mu? Hayır. Üçü de tamam, onaylıyorum.

Cevap geldi: projede henüz bizim oluşturduğumuz bir tablo yok. Bu bir hata değil, beklediğimiz sonuç. Ders 2'de ilk tabloyu yine MCP ile oluşturacağız.

Bir de kötü bir senaryoyu düşünelim. AI bu soru yerine 'bir tablo oluşturayım' ya da 'şu anahtarı ver' deseydi ne yapardık? Onaylamazdık ve 'Önce planı açıkla, kod yazma' derdik. Basit bir listeleme sorusu için silme ya da anahtar gerekmez; beklenmedik bir istek, durup sormamız için yeterli sebeptir. Atölye boyunca AI'ın her MCP isteğinde bu beş soruyu soracağız: hangi proje ve tablo, silme var mı, `SECURITY DEFINER` var mı, gizli anahtar istiyor mu, geri alınabilir mi?"

**Sahne 6 · [Mentör]**
"Araçlar görünmüyorsa üç şeyi deneyin: bağlantıyı yeniden yetkilendirin, asistanı yeniden başlatın, `project_ref` değerini kontrol edin. AI'ın bağlandığı proje paneldeki geliştirme projesi değilse bağlantıyı kesip yeniden kurun.

Cloudflare'in MCP sunucuları da var; onları dördüncü haftada yayına alırken ekleyeceğiz, bugün gerekmiyor.

Kontrol sorusu: AI tabloları listeliyor mu? Boş liste de dahil bir cevap aldıysanız K5 tamam ve kurulumunuz bitti. Topluluk kanalına ✅ yazın; Salı akşamı ilk sprintte görüşmek üzere."

### ✅ Kontrol sorusu

AI tabloları listeliyor mu?

**Beklenen cevap:** Evet: AI, MCP aracıyla geliştirme projesine bağlanıp tabloları listeliyor; proje boş olduğu için boş bir liste de doğru cevaptır. Bağlantı `project_ref` ile tek projeye kısıtlı ve hiçbir anahtar paylaşılmadı.

### 📝 Video açıklaması (YouTube)

Sprint 0: AI asistanını Supabase MCP ile yalnızca geliştirme projesine bağlamak (`project_ref`, OAuth onayı) ve test sorusu (Kurulum günü · K5, K6).
Test promptu: "Veritabanımda hangi tablolar var? MCP araçlarını kullan." (el kitabı: MCP kurulumu)
Güvenlik kuralları: el kitabında "MCP güvenliği" sayfası.
Kaynaklar: https://supabase.com/docs/guides/ai-tools/mcp · https://github.com/supabase/mcp · https://github.com/cloudflare/mcp-server-cloudflare
