# 🧯 Sorun giderme

> Önce: tarayıcı konsolu → Network sekmesi → loglar (Supabase ve Cloudflare MCP ile). Hatayı AI'a verirken üçünden gelen bilgiyi birlikte verin.

**Kim çözer?** 🛠️ asistan: canlı derste teknik asistan · 🎤 eğitmen: ana eğitmen ("fark eder" = kod okumadan, sonuca bakarak yakalar) · 🧑‍🏫 mentör: Kurulum günü, alt odalar ve Pazar kliniği.

## 🎤 Eğitmen olarak ilk ne yaparım?

Hatayı sizin çözmeniz gerekmiyor; akışı yönetmeniz yeterli.

1. **Hata metnini alın.** "Çalışmıyor" değil: konsoldaki ya da terminaldeki tam metin. Katılımcıdan geliyorsa sohbete yapıştırmasını isteyin.
2. **Kalıbı kullanın.** Hata metnini, ne yaptığımızı ve ne beklediğimizi AI'a verin, sadece nedeni ve en küçük düzeltmeyi isteyin:

    ```text
    Bu hatayı alıyorum: <hatanın tam metni>
    Ne yaptım: <adım>
    Ne bekliyordum: <beklenen>
    Sadece hatanın nedenini açıkla ve en küçük düzeltmeyi öner.
    ```

3. **3 dakika kuralı.** Üç dakikada çözülmediyse B planını ilan edin: teknik asistan hazır dala geçer, hata Pazar kliniğine kalır.

Aşağıdaki tablolarda belirti tanıdıksa "Kim çözer?" sütununa bakıp işi doğru kişiye verin. Ayrıntı: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md), "Hata çıktığında" bölümü.

## Kurulum

| Belirti | Neden | Çözüm | Kim çözer? |
|---|---|---|---|
| `node` / `git` tanınmıyor | Terminal yeniden açılmamış ya da PATH eksik | Terminali kapatıp aç; kurulumu "PATH'e ekle" seçeneğiyle tekrarla | 🧑‍🏫 mentör |
| `git push` şifre kabul etmiyor | GitHub şifreyle push'a izin vermiyor | `gh auth login` ya da kişisel erişim tokenı | 🧑‍🏫 mentör |
| MCP araçları görünmüyor | OAuth onayı yok, istemci yeniden başlatılmamış | Yeniden yetkilendir (OpenCode: `opencode mcp auth supabase`), istemciyi yeniden başlat, `project_ref`'i kontrol et | 🧑‍🏫 mentör · 🛠️ asistan |

## Harita

| Belirti | Neden | Çözüm | Kim çözer? |
|---|---|---|---|
| Sayfa boş, harita yok | Harita kabının yüksekliği 0 | Kaba `100vh` ya da `h-screen` | 🛠️ asistan |
| Kontroller dağınık | `maplibre-gl.css` import edilmemiş | CSS importunu ekle | 🛠️ asistan |
| Build hatası: `"default" is not exported by maplibre-gl` | MapLibre 6'da varsayılan dışa aktarım yok; AI eski `import maplibregl from 'maplibre-gl'` kalıbını yazmış | `import * as maplibregl from 'maplibre-gl'` | 🛠️ asistan |
| Harita gri kalıyor, konsolda `Worker failed to load. Check that the worker URL is correct.` | MapLibre 6'nın worker dosyası Vite'ın bağımlılık önbelleğinden yüklenemiyor | Önerilen: `npm install maplibre-gl@5`, sonra geliştirme sunucusunu durdurup `node_modules/.vite` klasörünü silin ve yeniden başlatın. 6'da kalınacaksa haritadan önce: `import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'` ve `maplibregl.setWorkerUrl(workerUrl)`; `vite.config.ts`'e `worker: { format: 'es' }` | 🛠️ asistan |
| Geliştirmede iki harita | Temizlik fonksiyonu yok | `return () => map.remove()` | 🛠️ asistan |
| Noktalar Kadıköy yerine Suudi Arabistan'da | Enlem/boylam ters | Sıra her zaman boylam, enlem | 🎤 eğitmen fark eder · 🛠️ asistan |
| Hover çalışmıyor | Feature id yok | Kaynakta `promoteId: 'id'` (uuid MVT feature id'si olamaz) | 🛠️ asistan |

## Supabase ve MVT

| Belirti | Neden | Çözüm | Kim çözer? |
|---|---|---|---|
| İstek 401/403, `42501 permission denied` | Supabase'in yeni projelerinde tablo ve fonksiyonlar API'ye kendiliğinden açılmaz; GRANT verilmemiş | Okuma için `grant select on ... to anon, authenticated`, fonksiyon için `grant execute`; yazma izni yalnız Ders 7'de RLS ile | 🛠️ asistan |
| Katman boş, istek 406 (PGRST107) | PostgREST, `bytea` döndüren RPC'de `application/octet-stream` kabul etmiyor | `Accept: application/json`; dönen hex metnini (`\x...`) `ArrayBuffer`'a çevir | 🛠️ asistan |
| Katman boş, istekler 200 | Karo ikili değil metin (hex) olarak geliyor | JSON yanıtındaki `\x` önekini atıp hex'i çöz (`supabaseMvt.ts`); alternatif: media-type domain | 🛠️ asistan |
| 401 / 403 | `apikey` başlığı eksik ya da RLS açık ama politika yok | Başlıkları ve okuma politikasını kontrol et | 🛠️ asistan |
| `source-layer` bulunamadı | MVT katman adı farklı | `ST_AsMVT(..., 'locations')` ile aynı ad | 🛠️ asistan |
| Mesafe saçma çıkıyor | 4326'da `geometry` ile ölçülmüş | `::geography` | 🎤 eğitmen fark eder · 🛠️ asistan |

## Analiz, zaman, 3D

| Belirti | Neden | Çözüm | Kim çözer? |
|---|---|---|---|
| Buffer şehri kaplıyor | Turf `units` verilmemiş | `{ units: 'meters' }` | 🎤 eğitmen fark eder · 🛠️ asistan |
| "Canvas is already in use" | Grafik yok edilmeden yaratılıyor | `chart.destroy()` ya da güncelleme | 🛠️ asistan |
| Zaman filtresi boş | Tarih MVT'de metin | Milisaniye sayısı (`t`) | 🛠️ asistan |
| Animasyon takılıyor | Her karede state güncelleniyor | `useRef`, seyrek güncelleme | 🛠️ asistan |
| Dağlar çukur | `encoding: 'terrarium'` eksik | Kaynağa ekle | 🎤 eğitmen fark eder · 🛠️ asistan |
| Binalar düz | `height` boş | `coalesce` ifadesi | 🛠️ asistan |

## Güvenlik ve deploy

| Belirti | Neden | Çözüm | Kim çözer? |
|---|---|---|---|
| RLS sonrası harita boş | Okuma politikası yok | `select` politikası | 🛠️ asistan |
| Kullanıcı kendini admin yapıyor | `profiles` tablosunda UPDATE izni ya da politikası var | `profiles` için UPDATE iznini ve politikasını kaldır; roller Supabase panelinden atanır | 🎤 eğitmen fark eder · 🛠️ asistan |
| Canlıda sayfa bembeyaz, konsolda Supabase adresi/anahtarı hatası | Build'de `VITE_` değişkenleri yok | Cloudflare build ayarlarına ekle, yeniden build | 🛠️ asistan · 🧑‍🏫 mentör |
| Onay e-postası ya da Google girişi localhost'a dönüyor | Site URL hâlâ localhost, canlı adres yönlendirme listesinde yok | Authentication → URL Configuration: Site URL ve Redirect URLs | 🛠️ asistan · 🧑‍🏫 mentör |
| Yenilemede 404 | SPA ayarı eksik | `not_found_handling: "single-page-application"` | 🛠️ asistan |
