# 📖 Sözlük

## Teknik terimler

| Terim | Kısaca |
|---|---|
| **Vibe Coding** | Kodu satır satır yazmak yerine ne istediğini AI'a anlatıp üretilen kodu okuyarak, test ederek ve yönlendirerek geliştirme |
| **Prompt** | AI'a verilen talimat. İyi bir prompt rol, bağlam, gereksinim, kısıt ve çıktı biçimi içerir |
| **MCP** | Model Context Protocol. AI asistanının Supabase, Cloudflare gibi servislerde araç çalıştırmasını sağlayan bağlantı |
| **Migration** | Veritabanı şemasındaki bir değişikliğin sürümlenmiş SQL dosyası |
| **PostGIS** | PostgreSQL'e geometri tipi ve mekânsal fonksiyonlar ekleyen eklenti |
| **SRID / EPSG** | Koordinat sistemi kodu. 4326 enlem-boylam (derece), 3857 Web Mercator (metre) |
| **geometry / geography** | PostGIS'te düzlemsel ve küresel hesap tipleri. Metre cinsinden mesafe için `geography` |
| **GIST indeksi** | Mekânsal sorguları hızlandıran indeks |
| **MVT** | Mapbox Vector Tile. Veriyi z/x/y karolarına bölünmüş, sadeleştirilmiş ikili biçimde sunar |
| **z/x/y** | Karo adresi: zoom seviyesi, sütun, satır |
| **RPC** | Supabase'de bir SQL fonksiyonunu API üzerinden çağırmak |
| **Anon key** | Tarayıcıda kullanılan, herkese açık Supabase anahtarı. Yetkiyi RLS belirler |
| **Service role key** | Bütün kuralları atlayan gizli anahtar. Frontend'e asla girmez |
| **RLS** | Row Level Security. Her satır için "bu kullanıcı görebilir/değiştirebilir mi?" kuralı |
| **SECURITY INVOKER** | Fonksiyonun, çağıran kullanıcının yetkileriyle çalışması (RLS geçerli kalır) |
| **feature-state** | MapLibre'de katmanı yeniden çizmeden tek bir nesnenin görünümünü değiştirme |
| **DEM / Terrarium** | Yükseklik modeli; Terrarium, yüksekliği piksel rengine kodlayan bir karo biçimi |
| **fill-extrusion** | MapLibre'de poligonu yükseklik alanına göre 3D kaldıran katman tipi |
| **Story Map** | Metin ve haritanın birlikte kaydırıldığı hikâye anlatım sayfası |
| **SPA yönlendirmesi** | Bilinmeyen adreslerin uygulamanın ana sayfasına yönlendirilmesi (yenilemede 404 almamak için) |
| **PR** | Pull Request. Ödevin teslim edildiği ve incelendiği GitHub isteği |
| **Prompt injection** | Veri, web sayfası ya da dosya içine gizlenmiş "şunu yap" cümlesiyle AI'ı yönlendirme girişimi. Veri talimat değildir; bkz. [MCP güvenliği](../mcp/guvenlik.md) |

## Proje ve süreç terimleri

Kod bilmeyenler için en önemli bölüm budur: atölyedeki işin çoğu bu kavramlarla yürür.

| Terim | Kısaca |
|---|---|
| **Kullanıcı hikâyesi** | Bir isteğin kullanıcının ağzından tek cümlelik tarifi: "Bir … olarak … istiyorum, böylece …". Kimin, neyi, neden istediğini söyler; nasıl yapılacağını söylemez |
| **Kabul kriteri (K1, K2, …)** | Bir işin "bitti" sayılması için ekranda görülmesi gereken, evet/hayır ile cevaplanan koşul. Ör. "Bildiğim bir park doğru yerde görünüyor" |
| **Gereksinim belgesi** | Ne istendiğini yazan belge. Atölyede promptun kendisi bir gereksinim belgesidir: rol, bağlam, gereksinimler, kısıtlar, çıktı biçimi |
| **Sprint** | Sonunda gösterilebilir bir teslimat olan kısa çalışma dönemi. Atölyede her hafta bir sprinttir |
| **Sprint demosu / kabul toplantısı** | Sprint sonunda teslimatın gösterildiği ve kabul kriterlerine göre onaylandığı toplantı. Atölyede Pazar mentör oturumu, en sonda final sunumları |
| **Backlog** | Yapılacak işlerin öncelik sırasıyla tutulan listesi. Kendi projende GitHub Issues listesi |
| **Ürün sahibi** | Neyin önce yapılacağına ve bir işin kabul edilip edilmediğine karar veren kişi. Takımda haftalık dönen bir rol |
| **Kapsam / kapsam dışı** | Projede yapılacak ve bilerek yapılmayacak işler. Kapsam dışı bir fikir reddedilmez, backlog'a yazılır |
| **Kapsam kayması** | İstenmeyen özelliklerin işe sessizce eklenmesi. AI'da sık görülür: istenmemiş paket, giriş ekranı, ek düğme |
| **Önce plan, sonra kod** | AI'dan önce planı isteyip kabul kriterleriyle karşılaştırmak, onaylamadan kod yazdırmamak |
| **Sonuç denetimi (✅)** | Kod okumadan, ekrana bakarak yapılan kabul testi. Dört soru: Ne istedik? Ne görüyoruz? Veri doğru mu? AI neyi değiştirdi? Herkes yapar |
| **Teknik kontrol (🔍)** | Kodun ve veritabanının içine bakan ikinci denetim katmanı: anahtarlar, RLS, gereksiz paketler. Teknik asistan ve mentör yapar |
| **Teknik asistan** | Canlı derste ana eğitmenin yanındaki teknik lider. Terminali ve konsolu izler, kod sorunlarını canlı çözer |
| **B planı** | Canlı adım 3 dakikadan uzun takılırsa hazır dala (`lesson-N-step-K`) geçmek. Çözülmeyen hata Pazar kliniğine kalır |
| **Sahadan vaka** | Eğitmenin gerçek bir CBS projesinden anlattığı 5 dakikalık deneyim; o günkü derste neyin neden önemli olduğunu gösterir |
| **Issue** | GitHub'da bir iş ya da sorun kaydı. Atölyede her kullanıcı hikâyesi bir Issue olur |
| **Commit** | Projenin o anki hâlinin kaydı, bir "kurtarma noktası" |
| **Branch / dal** | Projenin paralel bir kopyası. Hazır adımlar dallarda durur |
| **Diff** | İki kayıt arasındaki farkların listesi. "AI neyi değiştirdi?" sorusunun cevabı burada görünür |
