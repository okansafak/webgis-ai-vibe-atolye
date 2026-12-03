# Ders 8 · Deploy ve final hazırlığı

> Hafta 4 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 8](../videolar/README.md) · Sunum: [ders-8.html](../sunumlar/ders-8.html)

---

## 🎯 Çıkış kriteri

**Canlı adres, otomatik yayın ve 3 dakikalık sunum taslağı.**

GitHub'a her push yayına çıkar, giriş canlıda da çalışır, hatalar MCP ile okunur.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–05 dk | Slayt | Deploy kontrol listesi |
| 05–12 dk | Slayt | Paket 8 özeti |
| 12–25 dk | Canlı | Build ve kontrol |
| 25–45 dk | Canlı | İlk deploy |
| 45–60 dk | Canlı | Otomatik yayın |
| 60–72 dk | Canlı | MCP ile kontrol |
| 72–85 dk | Canlı | Sunum provası |

## 💡 Videolardan dört fikir (özet slaytı)

- **VITE_ herkese açıktır** — Anon key sorun değil, gizli anahtar asla.
- **SPA yönlendirmesi** — not_found_handling: single-page-application
- **Üç klasik hata** — Boş harita, localhost'a dönen giriş, yenilemede 404.
- **Loglar MCP'den** — Builds, Observability ve Supabase.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Deploy öncesi kontrol | Prompt 9a: kod değiştirmeden tara | 12–25 dk |
| 2 | İlk deploy | wrangler.jsonc + wrangler deploy | 25–45 dk |
| 3 | Otomatik yayın | GitHub, VITE_ değişkenleri, Supabase yönlendirme | 45–60 dk |
| 4 | MCP ile kontrol | Build durumu ve canlı hatalar | 60–72 dk |
| 5 | Sunum provası | Bir gönüllü, 3 dakika | 72–85 dk |

## 🧾 Ana prompt · Prompt 9a

```text
React + Vite + Supabase uygulamamı Cloudflare Workers Static Assets ile yayınlayacağım.
KOD DEĞİŞTİRMEDEN önce kontrol listesi çıkar ve depoyu tara:
- Kaynak kodda gizli anahtar var mı? .env .gitignore'da mı?
- Sadece VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY mi kullanılıyor?
- npm run build hatasız mı?
- /story gibi alt sayfalar yenilenince çalışacak mı?
SONRA:
wrangler.jsonc: assets.directory './dist', not_found_handling 'single-page-application'
```

> Canlı gösterim: build ortam değişkenini bilerek silin ve hatayı Cloudflare Builds MCP ile bulun.

### Adım 2 · İlk deploy

```text
Depoya wrangler.jsonc ekle: assets.directory './dist', not_found_handling 'single-page-application'.
Sonra wrangler ile deploy et.
```

### Adım 4 · MCP ile kontrol

```text
Cloudflare Builds MCP ile son build'in durumunu getir. Başarısızsa logdaki hatayı açıkla.
Observability MCP ile canlı uygulamadaki son hataları getir.
Supabase MCP ile son 10 dakikadaki hatalı API isteklerini getir.
```

## 🔍 Kod inceleme listesi

- [ ] Kaynak kodda ve dist/ içinde gizli anahtar yok
- [ ] Cloudflare build ayarlarında iki VITE_ değişkeni var
- [ ] Canlı adres Supabase yönlendirme listesinde
- [ ] /story sayfası yenilenince 404 vermiyor

✅ **Kontrol noktası:** Canlı adresinde haritanı görenler linki sohbete bıraksın.

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| Canlıda harita boş | Build sırasında VITE_ değişkenleri yok | Build ayarlarına ekle, yeniden build |
| Giriş sonrası localhost | Canlı adres yönlendirme listesinde yok | URL Configuration'a ekle |
| Yenilemede 404 | SPA ayarı eksik | not_found_handling |
| wrangler login açılmıyor | Tarayıcı izni ya da kurumsal ağ | API token ile giriş |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-8-step-K`; dersin sonu `lesson-8-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Final · Hafta 5 · Salı ve Perşembe 20:30

**3 dakikada uygulaman**

1. 0:00–0:30 · Tema ve kendi sorun
2. 0:30–1:45 · Canlı adreste demo
3. 1:45–2:45 · En iyi prompt ve bir hata-çözüm
4. 2:45–3:00 · GitHub ve canlı adres

_README: canlı adres, promptlar, hata-çözüm notu · Jüri: ana eğitmen ve 2 grup mentörü_

---

[← Dersler](README.md)
