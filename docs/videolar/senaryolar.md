# 🎙️ Konuşma metinleri · Paket 1–2

> **[Ekran: …]** notları o anda ekranda ne gösterileceğini anlatır. Metinler okunmak için değil, kendi cümlelerinizle anlatmanız için bir omurgadır.
>
> **Kim konuşur, kim ekranı kullanır?**
>
> - **[Eğitmen]** Ana eğitmen anlatır: kavram, neden, gereksinim, sahadan örnek. Ekranda şema ya da slayt vardır.
> - **[Asistan ekranı]** Teknik asistan ekranı kullanır (VS Code, Supabase, terminal, tarayıcı); eğitmen anlatmaya devam eder ya da sonradan seslendirir. Kod yazılmaz, okunur.
>
> Ayrıntı: [Kim neyi kaydeder?](README.md#kim-neyi-kaydeder)

---

## 1.1 Vibe Coding nedir? (10 dk)

**[Eğitmen]** "Merhaba, OpenGIS Türkiye Web GIS atölyesine hoş geldiniz. Bu videonun sonunda dört hafta boyunca nasıl çalışacağımızı bileceksiniz.

Vibe Coding'i kısaca şöyle tanımlayabiliriz: kodu satır satır kendimiz yazmak yerine ne istediğimizi yapay zekâya anlatıyoruz. Ürettiği kodu okuyor, çalıştırıyor, test ediyor ve yönlendiriyoruz. Klavyedeki rolümüz değişiyor ama sorumluluğumuz değişmiyor. Kod sizin kodunuz.

**[Eğitmen · Ekran: 8 adımlı döngü]** Her özelliği aynı döngüyle geliştireceğiz: problemi tanımla, gereksinimi yaz, promptla üret, değişikliği oku (gerekirse AI'a açıklat), çalıştır, test et, hatayı AI'a geri ver, commit et. En sık atlanan adım dördüncüsü: okumak. Kodu satır satır anlamanız gerekmiyor; AI'a "bu adımda neyi, neden değiştirdin?" diye sorup cevabı gereksinimle karşılaştırmak da okumaktır.

Bir kural: küçük adımlar. 'Bana dashboard'lu, login'li, 3D haritalı bir uygulama yaz' derseniz bir şey üretir, ama bozulduğunda nedenini bulamazsınız. Projede işi nasıl iş paketlerine bölüyorsak burada da öyle: her prompt tek ve test edilebilir bir parça üretmeli.

**[Asistan ekranı: Kadıköy Kent Platformu'nun son hâli]** Dört haftanın sonunda elinizde bu olacak: veritabanından gelen katmanlar, dashboard, buffer analizi, zaman animasyonu, 3D Story Map, kullanıcı girişi ve canlı bir adres.

**[Eğitmen]** Haftalık ritmimiz bir sprint: pazartesi videolar, salı ve perşembe 20:30'da canlı ders, hafta sonu ödev, pazar akşamı sprint demosu ve kabul toplantısı olarak mentör oturumu."

## 1.2 İyi bir prompt nasıl yazılır? (12 dk)

**[Eğitmen]** "Bu videonun sonunda yapay zekâya tahmin yaptırmayan promptlar yazabileceksiniz.

**[Eğitmen · Ekran: solda 'harita uygulaması yap', sağda Prompt 1a]** Soldaki prompt da bir sonuç üretir, ama her şey AI'ın tahminine kalır; tıpkı tek satırlık bir şartname gibi. Sağdaki bir gereksinim belgesi. Beş parçadan oluşuyor: **rol** — cevabın seviyesini belirler; **bağlam** — ne yapıyoruz, mevcut durum ne; **gereksinimler** — numaralı liste, sonra kontrol etmesi kolay; **kısıtlar** — 'tek dosyada toplama, henüz veritabanı bağlama'; **çıktı biçimi** — 'önce planı açıkla, sonra kodu yaz'.

**[Asistan ekranı: AI asistanında plan çıktısı]** Önce plan istemek, kod yazılmadan yanlış yönü yakalamamızı sağlar. Planı okuyoruz, kabul kriterleriyle (K1, K2, …) eşleşiyor mu bakıyoruz, sonra kodu istiyoruz. Bu tam bir proje yöneticisi işi; kod bilmeyi gerektirmez.

**[Eğitmen]** Hata aldığınızda: 'çalışmıyor' yerine hatanın tam metni, ne yaptığınız ve ne beklediğiniz. Ve işe yarayan promptları `prompts.md` dosyasına kaydedin."

## 1.3 Git ve GitHub: geri alma tuşun (10 dk)

**[Eğitmen]** "Yapay zekâyla çalışırken Git sizin geri alma tuşunuzdur. Üç kavram: repository projenin bütün geçmişi; commit bir anın fotoğrafı ve açıklaması; push bu fotoğrafları GitHub'a göndermek.

**[Asistan ekranı: VS Code Source Control, diff]** Diff'e bakmak AI'ın neyi değiştirdiğini görmenin en hızlı yolu. Commit mesajında ne yaptığınızı yazın: 'Katman paneline opaklık kaydırıcısı eklendi'.

**[Eğitmen]** Kural: kabul kriteri karşılanan her adımdan sonra commit; AI ile yeni bir şey denemeden önce de commit.

**[Asistan ekranı: `git checkout lesson-2-done`]** Geride kalırsanız o dersin branch'inden devam edebilirsiniz. **[Asistan ekranı: `.gitignore` içinde `.env`]** Anahtarlar `.env` dosyasında durur ve bu dosya asla commit edilmez."

## 1.4 React + Vite + MapLibre iskeleti (12 dk)

**[Eğitmen]** "Bu videonun sonunda AI'ın ürettiği React projesinin yapısını tanıyacaksınız: hangi parça ne iş yapar, sorun çıkınca nereye bakılır. *(İleri seviye katılımcılar için teknik ayrıntı asistan ekranındadır.)*

**[Asistan ekranı: `npm create vite@latest`, react-ts, `npm run dev`]** Vite hem geliştirme sunucusu hem derleme aracı. Arayüz bileşenlerden oluşur: harita, katman paneli, arama, detay paneli. State bir bileşenin hatırladığı veridir.

**[Eğitmen]** Kritik nokta: MapLibre React'in dışında yaşar. Haritayı `useRef` ile tutar, `useEffect` içinde bir kez oluştururuz. **[Asistan ekranı: `new maplibregl.Map({ style: 'https://tiles.openfreemap.org/styles/liberty', center: [29.03, 40.99], zoom: 13 })` ve `return () => map.remove()`]** Son satır temizlik fonksiyonu; olmazsa haritalar üst üste oluşur. AI'ın harita kodunda ilk bakacağınız yer burası. Altlık olarak OpenFreeMap kullanıyoruz, API anahtarı gerekmiyor."

---

## 2.1 Neden mekânsal veritabanı? (12 dk)

**[Eğitmen]** "Bir tabloda enlem-boylam sütunları tutabilirsiniz, ama 'bu parka 500 metreden yakın depremler hangileri?' sorusuna cevap vermezler. PostGIS geometriyi bir veri tipi yapar.

**[Asistan ekranı: `select ST_AsText(geom) from locations limit 5`]** Tipi `geometry(Point, 4326)`. 4326 enlem-boylam, derece cinsinden. Web haritaları 3857 kullanır, metre cinsinden. Veriyi 4326'da saklar, haritaya gönderirken 3857'ye dönüştürürüz.

**[Asistan ekranı: `ST_Distance(a.geom::geography, b.geom::geography)`]** Metre için `geography` tipine dönüştürürüz; AI'ın mesafe sorgularında en sık göreceğiniz hata budur. **[Asistan ekranı: GIST indeksi]** Geometri sütunu olan her tabloya mekânsal indeks ekleriz."

## 2.2 Supabase ve MCP ile tablo ve veri (10 dk)

**[Eğitmen]** "Supabase, PostgreSQL'in üstüne hazır bir API, kimlik doğrulama ve panel ekler.

**[Asistan ekranı: AI sohbeti, Supabase MCP bağlı]** Tabloyu panelde elle oluşturmuyoruz, AI'a MCP üzerinden yaptırıyoruz: 'PostGIS'i aç, locations tablosunu oluştur, GIST indeksi ekle, uygulamadan önce SQL'i göster.' **[Asistan ekranı: önerilen SQL · Eğitmen anlatır]** Asıl iş burada: onaylamadan önce okuyoruz. Hangi tabloya dokunuyor, `DROP` ya da `DELETE` var mı? Geometri tipi doğru mu, SRID 4326 mı, indeks var mı? Emin değilsek AI'a SQL'i satır satır açıklatıyoruz.

**[Asistan ekranı: Project Settings → API, anahtarlar bulanık]** İki anahtar var. Anon key tarayıcı için; erişimi RLS belirler. Service role key bütün kuralları atlar; frontend'e, GitHub'a ve AI sohbetine asla girmez. AI 'service role key kullanalım' derse reddedin."

## 2.3 Vektör tile (MVT) mantığı (10 dk)

**[Eğitmen]** "Bütün veriyi tek GeoJSON olarak göndermek yüz nokta için sorun değil; on bin poligonda dosya megabaytlarca büyür.

**[Eğitmen · Ekran: z/x/y piramidi]** Vektör karolarda dünya her zoom seviyesinde karelere bölünür. Harita yalnızca ekranda görünen kareleri ister; her karede sadece oraya düşen, o zoom'a göre sadeleştirilmiş geometriler bulunur.

**[Asistan ekranı: Network sekmesinde `.pbf` istekleri]** Altlık haritamız zaten böyle çalışıyor. Biz de kendi verimizi PostGIS'e ürettirerek aynı biçimde sunacağız."

## 2.4 MVT fonksiyonu ve MapLibre (12 dk)

"**[Asistan ekranı: fonksiyon · Eğitmen anlatır]** z, x, y tam sayı olarak gelir; bu, dışarıdan SQL sızdırılmasını da engeller. `ST_TileEnvelope` karenin sınırını verir, `ST_AsMVTGeom` geometriyi karenin koordinatlarına sığdırır, `ST_AsMVT` sonucu ikili karoya paketler.

**[Eğitmen]** Fonksiyon `SECURITY INVOKER` olmalı; tablo kuralları fonksiyon içinde de geçerli kalır. AI bazen 'izin hatası için' `SECURITY DEFINER` önerir — bu RLS'i atlar. Bu bir kırmızı bayrak: gerekçesini sorarız. Ders 7'deki yeni kullanıcı tetikleyicisi gibi bilinçli istisnalar dışında kabul etmeyiz, MVT fonksiyonunda asla.

**[Asistan ekranı: `select length(locations_mvt(13, 4756, 3072))`]** Önce SQL'de test. **[Asistan ekranı: `maplibregl.addProtocol` ve fetch, `Accept: application/octet-stream`]** MapLibre'ye karoları nereden alacağını özel bir protokolle söylüyoruz. İkili veri istemek için bu başlık önemli; yoksa karo metin olarak gelir ve katman boş kalır."
