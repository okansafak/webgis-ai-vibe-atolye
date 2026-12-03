# 🧯 Sorun giderme

> Önce: tarayıcı konsolu → Network sekmesi → loglar (Supabase ve Cloudflare MCP ile). Hatayı AI'a verirken üçünden gelen bilgiyi birlikte verin.

## Kurulum

| Belirti | Neden | Çözüm |
|---|---|---|
| `node` / `git` tanınmıyor | Terminal yeniden açılmamış ya da PATH eksik | Terminali kapatıp aç; kurulumu "PATH'e ekle" seçeneğiyle tekrarla |
| `git push` şifre kabul etmiyor | GitHub şifreyle push'a izin vermiyor | `gh auth login` ya da kişisel erişim tokenı |
| MCP araçları görünmüyor | OAuth onayı yok, istemci yeniden başlatılmamış | Yeniden yetkilendir, istemciyi yeniden başlat, `project_ref`'i kontrol et |

## Harita

| Belirti | Neden | Çözüm |
|---|---|---|
| Sayfa boş, harita yok | Harita kabının yüksekliği 0 | Kaba `100vh` ya da `h-screen` |
| Kontroller dağınık | `maplibre-gl.css` import edilmemiş | CSS importunu ekle |
| Geliştirmede iki harita | Temizlik fonksiyonu yok | `return () => map.remove()` |
| Noktalar Afrika açıklarında | Enlem/boylam ters | Sıra her zaman boylam, enlem |
| Hover çalışmıyor | Feature id yok | MVT'de id'yi feature id yap ya da `promoteId` |

## Supabase ve MVT

| Belirti | Neden | Çözüm |
|---|---|---|
| Katman boş, istekler 200 | Karo ikili değil metin (hex) olarak geliyor | `Accept: application/octet-stream`; `supabase.rpc` yerine fetch |
| 401 / 403 | `apikey` başlığı eksik ya da RLS açık ama politika yok | Başlıkları ve okuma politikasını kontrol et |
| `source-layer` bulunamadı | MVT katman adı farklı | `ST_AsMVT(..., 'locations')` ile aynı ad |
| Mesafe saçma çıkıyor | 4326'da `geometry` ile ölçülmüş | `::geography` |

## Analiz, zaman, 3D

| Belirti | Neden | Çözüm |
|---|---|---|
| Buffer şehri kaplıyor | Turf `units` verilmemiş | `{ units: 'meters' }` |
| "Canvas is already in use" | Grafik yok edilmeden yaratılıyor | `chart.destroy()` ya da güncelleme |
| Zaman filtresi boş | Tarih MVT'de metin | Milisaniye sayısı (`t`) |
| Animasyon takılıyor | Her karede state güncelleniyor | `useRef`, seyrek güncelleme |
| Dağlar çukur | `encoding: 'terrarium'` eksik | Kaynağa ekle |
| Binalar düz | `height` boş | `coalesce` ifadesi |

## Güvenlik ve deploy

| Belirti | Neden | Çözüm |
|---|---|---|
| RLS sonrası harita boş | Okuma politikası yok | `select` politikası |
| Kullanıcı kendini admin yapıyor | Güncelleme politikası `role`'ü kapsıyor | `role` güncellemesini admine aç |
| Canlıda harita boş | Build'de `VITE_` değişkenleri yok | Cloudflare build ayarlarına ekle, yeniden build |
| Giriş sonrası localhost | Canlı adres Supabase yönlendirme listesinde yok | Authentication → URL Configuration |
| Yenilemede 404 | SPA ayarı eksik | `not_found_handling: "single-page-application"` |
