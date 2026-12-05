# OpenGIS Türkiye · Web GIS + AI Vibe Coding Atölyesi

> Katılımcılar, mentörler ve eğitmenler için atölye el kitabı

Bu depo, OpenGIS Türkiye'nin 4 haftalık **Açık Kaynak Web GIS + AI Vibe Coding Atölyesi**'nin bütün eğitim materyalini bir arada tutar: program, rol rehberleri, kurulum günü ve 8 dersin planları ve sunumları, video senaryoları, MCP kurulumu, prompt kütüphanesi, veri setleri ve şablonlar.

---

## 🧭 Nereden başlamalıyım?

| Rolünüz | Önce bunu okuyun | Sonra |
|---|---|---|
| 🎓 **Katılımcı** | [Başlarken](docs/katilimci/baslarken.md) | [Haftalık akış](docs/katilimci/haftalik-akis.md) · [Ödev teslimi](docs/katilimci/odev-teslim.md) |
| 🧑‍🏫 **Mentör / mentör yardımcısı** | [Rol ve sorumluluklar](docs/mentor/rol-ve-sorumluluklar.md) | [Pazar oturumu](docs/mentor/pazar-oturumu.md) · [Kod inceleme](docs/mentor/kod-inceleme.md) |
| 🎤 **Ana eğitmen** | [Kod bilmeyen eğitmen için](docs/egitmen/kod-bilmeyen-egitmen.md) | [Ders öncesi kontrol](docs/egitmen/ders-oncesi.md) · [Dersler](docs/dersler/README.md) · [Sunumlar](docs/sunumlar/index.html) |

---

## 📅 Program bir bakışta

| | |
|---|---|
| **Süre** | 4 hafta + Hafta 0 kurulum günü + Hafta 5 final |
| **Canlı oturumlar** | Salı ve Perşembe 20:30–22:00 (ana eğitmen) · Pazar 20:30–22:00 (mentör oturumu) |
| **Toplam** | 26 saat yapılandırılmış eğitim: 12 sa canlı ders, 6 sa mentör oturumu, 6 sa video, 2 sa kurulum |
| **Model** | Hibrit (önce video, sonra canlı uygulama) · ortak tema, bireysel proje |
| **Sonuç** | Her katılımcının GitHub'da kodu ve canlı adresi olan bir Web GIS uygulaması |

| Hafta | Salı | Perşembe | Pazar |
|---|---|---|---|
| 0 | — | — | Kurulum günü |
| 1 | [Ders 1 · Proje iskeleti ve ilk harita](docs/dersler/ders-1.md) | [Ders 2 · Supabase, MCP ve MVT](docs/dersler/ders-2.md) | Mentör oturumu |
| 2 | [Ders 3 · Etkileşim ve öznitelik tablosu](docs/dersler/ders-3.md) | [Ders 4 · Dashboard ve buffer](docs/dersler/ders-4.md) | Mentör oturumu |
| 3 | [Ders 5 · Zaman serisi](docs/dersler/ders-5.md) | [Ders 6 · 3D ve Story Map](docs/dersler/ders-6.md) | Mentör oturumu |
| 4 | [Ders 7 · Auth ve RLS](docs/dersler/ders-7.md) | [Ders 8 · Deploy](docs/dersler/ders-8.md) | Final provası |
| 5 | Final | Final | — |

---

## 🛠️ Teknolojiler

| Katman | Araç |
|---|---|
| Arayüz | React + Vite + TypeScript, Tailwind CSS |
| Harita | MapLibre GL JS, OpenFreeMap altlık |
| Veritabanı ve backend | Supabase (PostgreSQL + PostGIS, Auth, RLS) |
| Analiz ve grafik | Turf.js, Chart.js |
| Yayın | Cloudflare Workers Static Assets |
| AI ile geliştirme | AI kod asistanı + Supabase MCP + Cloudflare MCP |
| Sürüm kontrolü | Git ve GitHub |

---

## 📁 Depo yapısı

```
webgis-ai-vibe-atolye/
├── README.md                  # Bu dosya
├── mkdocs.yml                 # El kitabını web sitesi olarak yayınlamak için
├── CONTRIBUTING.md            # Katkı rehberi
├── CODE_OF_CONDUCT.md         # Topluluk kuralları
├── .github/                   # PR (ödev) ve issue şablonları, site yayın iş akışı
├── docs/
│   ├── index.md               # Sitenin ana sayfası
│   ├── genel/                 # Program, proje modeli, mimari, sözlük
│   ├── katilimci/             # Katılımcı rehberi
│   ├── mentor/                # Mentör rehberi
│   ├── egitmen/               # Eğitmen rehberi
│   ├── dersler/               # 8 dersin planı + kurulum günü
│   ├── sunumlar/              # Ders 0–8 HTML sunumları (tarayıcıda açılır)
│   ├── videolar/              # Video üretim planı ve senaryolar
│   ├── araclar/               # OpenCode (terminal AI asistanı) kurulumu
│   ├── mcp/                   # Supabase ve Cloudflare MCP kurulumu ve güvenlik
│   ├── promptlar/             # Prompt kütüphanesi
│   ├── veri/                  # Veri setleri ve lisansları
│   ├── sorun-giderme/         # Sık karşılaşılan sorunlar
│   └── assets/                # Logo ve görseller
└── sablonlar/                 # Katılımcı projesi için başlangıç dosyaları
    ├── proje/                 # README, prompts.md, .env.example, wrangler.jsonc, story.json
    ├── sql/                   # Tablolar, MVT fonksiyonu, RLS politikaları (referans)
    └── frontend/              # MVT protokolü ve harita bileşeni örneği (referans)
```

---

## 🖥️ Sunumlar

Kurulum günü (Ders 0) ve 8 dersin sunumları `docs/sunumlar/` klasöründe tek dosyalık HTML olarak durur. Dosyayı tarayıcıda açmanız yeterli:

- **← →** slaytlar arasında gezinir, **N** konuşma notlarını, **F** tam ekranı açar
- **P** ile sunumu PDF olarak kaydedebilirsiniz

> Logo: `docs/assets/logo.jpg`, OpenGIS Türkiye logosu (kaynak: [github.com/opengisturkiye](https://github.com/opengisturkiye) profil görseli).

---

## 🌐 El kitabını web sitesi olarak açmak

**Canlı site:** https://okansafak.github.io/webgis-ai-vibe-atolye/

Yerelde çalıştırmak için:

```bash
pip install mkdocs-material
mkdocs serve          # http://127.0.0.1:8000
```

GitHub'a gönderdiğinizde `.github/workflows/docs.yml` siteyi otomatik olarak GitHub Pages'e yayınlar. Pages kaynağı **Settings → Pages → Source: `gh-pages` branch** olarak ayarlıdır; `main` dalına her push, iş akışı bitince (genellikle 1–2 dakika) siteye yansır.

---

## 🤝 Katkı ve lisans

Hata düzeltmeleri, yeni promptlar ve ders notları için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın.

- Dokümanlar: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.tr)
- Kod örnekleri (`sablonlar/`): [MIT](LICENSE)

**OpenGIS Türkiye — Açık Kaynak CBS Topluluğu** · *Öğren, üret, paylaş. Yapay zekâ ile geliştir, açık kaynakla güçlendir.*
