# 🎬 Video üretim planı

> 9 paket · 38 video · yaklaşık 6,5 saat. Paket 0'ı mentörler kaydeder. Paket 1–8'de **ana eğitmen** kavramı, nedeni, gereksinimi ve sahadan vakayı anlatır; **demo bölümleri teknik asistanla** (ya da teknik prova ekibiyle) birlikte kaydedilir.

## Kim neyi kaydeder? { #kim-neyi-kaydeder }

Ana eğitmen kod yazmaz; videolarda da yazmaz. Videolar, canlı dersteki iş bölümünün aynısıyla hazırlanır ([Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)).

| Bölüm | 🎤 Ana eğitmen | 🛠️ Teknik asistan |
|---|---|---|
| Açılış, neden, kavram | Anlatır, şemayı gösterir | — |
| Gereksinim | Videonun kullanıcı hikâyesini okur | — |
| Demo | Ne beklediğimizi söyler, ekrandakini yorumlar ("şimdi planı okuyoruz") | Ekranı kullanır: VS Code, Supabase, tarayıcı |
| Sahadan vaka, kapanış | Anlatır, kontrol sorusunu sorar | — |

İki kayıt yolu var, ikisi de olur:

- **Birlikte kayıt:** Aynı görüşmede asistan ekranını paylaşır, eğitmen konuşur. En doğal sonuç budur.
- **Sonradan seslendirme:** Asistan demoyu sessiz kaydeder, eğitmen kurguda üstüne anlatır. Asistan her ekran kaydıyla birlikte 3–4 satırlık "burada ne oluyor" notu verir.

## Takvim

Program başlamadan önce yalnızca Paket 0, 1 ve 2'nin hazır olması gerekir. Kalan paketler bir hafta önceden kaydedilir ve her Pazartesi yayınlanır.

| Paket | Konu | Video | Anlatım · Demo ekranı | Kayıt bitişi | Yayın |
|---|---|---|---|---|---|
| 0 | Kurulum | 6 | Mentörler · Mentörler | Başlangıçtan 3 hafta önce | Kayıt açılınca |
| 1 | Vibe Coding, prompt, Git, React + Vite | 4 | Ana eğitmen · Teknik asistan | 2 hafta önce | Kayıt açılınca |
| 2 | PostGIS, Supabase, MVT | 4 | Ana eğitmen · Teknik asistan | 2 hafta önce | Kayıt açılınca |
| 3 | Etkileşim ve öznitelik tablosu | 4 | Ana eğitmen · Teknik asistan | 1 hafta önce | Hafta 2 Pazartesi |
| 4 | Dashboard ve Turf.js | 4 | Ana eğitmen · Teknik asistan | 1 hafta önce | Hafta 2 Pazartesi |
| 5 | Zaman serisi | 4 | Ana eğitmen · Teknik asistan | Hafta 1 sonu | Hafta 3 Pazartesi |
| 6 | 3D ve Story Map | 4 | Ana eğitmen · Teknik asistan | Hafta 1 sonu | Hafta 3 Pazartesi |
| 7 | Auth ve RLS | 4 | Ana eğitmen · Teknik asistan | Hafta 2 sonu | Hafta 4 Pazartesi |
| 8 | Build ve deploy | 4 | Ana eğitmen · Teknik asistan | Hafta 2 sonu | Hafta 4 Pazartesi |

Kayıt ve kurgu genelde videonun kendi süresinin iki katı kadar sürer. Sonradan seslendirmede buna eğitmenle asistanın 15 dakikalık bir ön görüşmesini ekleyin.

## Video listesi

| # | Video | Süre | Kontrol sorusu |
|---|---|---|---|
| 0.1 | Node.js (LTS) ve Git kurulumu | 6 dk | Üç komut da sürüm döndürüyor mu? |
| 0.2 | VS Code, eklentiler ve AI asistanı | 6 dk | Asistan cevap veriyor mu? |
| 0.3 | GitHub hesabı ve ilk push | 8 dk | Kendi commit'ini görüyor musun? |
| 0.4 | Docker Desktop (isteğe bağlı) | 5 dk | `hello-world` çıktısı alındı mı? |
| 0.5 | Supabase ve Cloudflare hesapları | 6 dk | Supabase paneline girebiliyor musun? |
| 0.6 | MCP bağlantıları | 8 dk | AI tabloları listeliyor mu? |
| 1.1 | Vibe Coding nedir? | 10 dk | Döngünün en sık atlanan adımı hangisi, neden tehlikeli? |
| 1.2 | İyi bir prompt nasıl yazılır? | 12 dk | "Henüz veritabanı bağlama" satırı hangi proje riskini önler? |
| 1.3 | Git ve GitHub: geri alma tuşun | 10 dk | AI ile denemeden önce neden commit? |
| 1.4 | React + Vite + MapLibre iskeleti | 12 dk | `map.remove()` silinirse ne olur? |
| 2.1 | Neden mekânsal veritabanı? | 12 dk | 4326 ile 3857 farkı nedir? |
| 2.2 | Supabase ve MCP ile tablo ve veri | 10 dk | Anon key ile service role key farkı? |
| 2.3 | Vektör tile (MVT) mantığı | 10 dk | Neden tek GeoJSON göndermiyoruz? |
| 2.4 | MVT fonksiyonu ve MapLibre | 12 dk | Neden `SECURITY INVOKER`? |
| 3.1 | Click, hover, identify | 10 dk | Hover neden `feature-state` ile? |
| 3.2 | Popup ve detay paneli | 10 dk | `setHTML`'in riski ne? |
| 3.3 | Filtreleme ve MapLibre ifadeleri | 12 dk | Filtre haritada mı, veritabanında mı? Kullanıcı farkı nasıl görür? |
| 3.4 | Öznitelik tablosu ve CSV | 12 dk | Tablo ve harita nasıl senkron olur? |
| 4.1 | Dashboard ve KPI kartları | 10 dk | KPI neden filtreyle senkron olmalı? |
| 4.2 | Chart.js ile grafik | 10 dk | Gruplama nerede yapılmalı? |
| 4.3 | Turf.js ve buffer | 12 dk | Buffer hangi birimde verilir? |
| 4.4 | Alan, uzunluk, analiz katmanı | 12 dk | Sonuç neden ayrı katmanda? |
| 5.1 | Zamansal veri | 10 dk | Zaman neden UTC saklanır? |
| 5.2 | Tarih filtresi ve `setFilter` | 12 dk | Tarih MVT'ye neden sayı olarak konur? |
| 5.3 | Time Slider ve Play/Pause | 12 dk | Animasyon durunca ne temizlenmeli? |
| 5.4 | Zamansal değişimi anlatmak | 10 dk | Birikimli ve pencereli farkı? |
| 6.1 | Kamera: pitch, bearing, flyTo | 10 dk | `flyTo` ile `easeTo` farkı? |
| 6.2 | DEM ve 3D arazi | 12 dk | `encoding` unutulursa ne olur? |
| 6.3 | Bina extrusion | 10 dk | Boş yükseklik nasıl ele alınır? |
| 6.4 | Scroll tabanlı Story Map | 12 dk | Hikâye neden ayrı JSON'da? |
| 7.1 | Kimlik doğrulama ve yetkilendirme | 10 dk | Hangi soruyu hangi katman cevaplar? |
| 7.2 | Supabase Auth | 12 dk | Yönlendirme adresleri neden önceden tanımlanır? |
| 7.3 | RLS | 12 dk | RLS açık ama politika yoksa? |
| 7.4 | Yetkisiz erişim testi ve güvenlik uyarıları | 10 dk | Bir politikanın çalıştığını hangi denemeyle kanıtlarsın? |
| 8.1 | Build ve ortam değişkenleri | 10 dk | `VITE_` neden gizli değildir? |
| 8.2 | Cloudflare'e deploy | 12 dk | SPA yönlendirmesi yoksa ne olur? |
| 8.3 | Deploy sonrası hata ayıklama (MCP ile) | 12 dk | Canlıda giriş çalışmıyorsa ilk nereye bakılır? |
| 8.4 | Performans ve final kontrol listesi | 10 dk | Kabul toplantısında hangi maddeleri canlı adreste denersin? |

Konuşma metinleri ve video hazırlıkları: [Paket 0–8 senaryoları](senaryolar.md)

## Video şablonu

| Bölüm | Süre | Ne olur | Kim |
|---|---|---|---|
| Açılış | 30 sn | "Bu videonun sonunda … yapabileceksiniz." | 🎤 Eğitmen |
| Gereksinim | 30 sn | Bu videonun kullanıcı hikâyesi: *"Bir … olarak … istiyorum, böylece …"* | 🎤 Eğitmen |
| Neden | 1–2 dk | Bu kavram olmadan ne olur? Mümkünse kısa bir sahadan örnek | 🎤 Eğitmen |
| Kavram | 3–5 dk | Excalidraw şeması veya kısa slayt | 🎤 Eğitmen |
| Demo | 3–4 dk | VS Code, Supabase ya da tarayıcıda kısa uygulama; kod yazılmaz, okunur | 🛠️ Asistan ekranı, 🎤 eğitmen anlatır |
| Kapanış | 30–60 sn | Kontrol sorusu ve canlı dersin habercisi | 🎤 Eğitmen |

**Kavramı kaydedin, kodu canlıya bırakın.** AI her seferinde farklı kod üretir; videolar kavramı anlatırsa çabuk eskimez.

## Araçlar ve standartlar

| İş | Araç |
|---|---|
| Kayıt | [OBS Studio](https://obsproject.com) · MKV kaydet, MP4'e remux · mikrofona Noise Suppression |
| Kurgu | [Kdenlive](https://kdenlive.org) veya DaVinci Resolve (ücretsiz) |
| Altyazı | [Whisper](https://github.com/openai/whisper) ile .srt, teknik terimler elle düzeltilir |
| Şema | [Excalidraw](https://excalidraw.com) |
| Yayın | YouTube (liste dışı) + topluluk platformu |

- 1920×1080, 30 fps · VS Code yazı boyutu 18–20 · tarayıcı %125
- Bildirimler kapalı · gerçek anahtar ekranda gösterilmez; görünürse bulanıklaştırılır ve anahtar yenilenir
- Her videonun açıklamasında branch, kullanılan prompt ve kaynak bağlantıları
