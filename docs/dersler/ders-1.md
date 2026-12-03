# Ders 1 · Proje iskeleti ve ilk harita

> Hafta 1 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 1](../videolar/README.md) · Sunum: [ders-1.html](../sunumlar/ders-1.html)

---

## 🎯 Çıkış kriteri

**Kendi deponda, Kadıköy merkezli bir harita ve üç panel.**

Katman paneli, arama alanı ve detay paneli şimdilik boş. GitHub'da ilk commit'in duruyor.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–10 dk | Slayt | Hoş geldiniz ve atölye modeli |
| 10–20 dk | Slayt | Paket 1 özeti |
| 20–30 dk | Canlı | Plan iste |
| 30–50 dk | Canlı | Kodu üret ve çalıştır |
| 50–60 dk | Canlı | Commit ve push |
| 60–80 dk | Canlı | Kod inceleme |
| 80–90 dk | Slayt | Perşembe'ye hazırlık |

## 💡 Videolardan dört fikir (özet slaytı)

- **8 adımlı döngü** — Problemi tanımla, kodu oku, çalıştır, test et, commit et.
- **Promptun 5 parçası** — Rol, bağlam, gereksinimler, kısıtlar, çıktının biçimi.
- **Git geri alma tuşun** — Denemeden önce commit, çalışınca yine commit.
- **Harita React'in dışında** — useRef + useEffect, temizlikte map.remove().

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Plan iste | Prompt 1a: kod yok, sadece klasör yapısı ve bileşenler | 20–30 dk |
| 2 | Kodu üret | Prompt 1b: Vite projesi ve başlangıç bileşenleri | 30–40 dk |
| 3 | Çalıştır | npm install · npm run dev · localhost | 40–50 dk |
| 4 | Commit ve push | Diff'e birlikte bak, anlamlı bir mesaj yaz | 50–60 dk |

## 🧾 Ana prompt · Prompt 1a

```text
ROL:
Sen deneyimli bir Web GIS yazılım mimarısın.
BAĞLAM VE TEKNOLOJILER:
React + Vite + TypeScript · MapLibre GL JS · Tailwind CSS
GEREKSINIMLER:
1. Tam ekran harita: OpenFreeMap liberty, merkez Kadıköy [29.03, 40.99], zoom 13
2. Solda katman paneli, üstte arama, sağda detay paneli
3. Responsive, bileşen tabanlı mimari
KISITLAR:
Tek dosyada toplama. Henüz veritabanı bağlama.
Şimdilik KOD YAZMA: klasör yapısını ve bileşenlerin görevini açıkla.
```

> Planı onayladıktan sonra Prompt 1b ile kodu istiyoruz: useRef, useEffect, map.remove() ve maplibre-gl.css importu.

### Adım 2 · Kodu üret (Prompt 1b)

```text
Planı onaylıyorum. Şimdi Vite projesini oluşturacak komutları ve başlangıç bileşenlerini yaz.
Harita bileşeninde haritayı useRef ile tut, useEffect içinde bir kez oluştur ve temizlik fonksiyonunda map.remove() çağır.
maplibre-gl.css dosyasını import etmeyi unutma.
```

## 🔍 Kod inceleme listesi

- [ ] map.remove() temizlik fonksiyonu var mı?
- [ ] Harita kabının yüksekliği tanımlı mı?
- [ ] Bileşenler ayrı dosyalarda mı, App sadece bir araya mı getiriyor?
- [ ] AI istenmeyen bir paket ya da özellik eklemiş mi?

✅ **Kontrol noktası:** Kadıköy haritasını ve üç paneli görenler sohbete ✅ yazsın.

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| Sayfa boş, harita yok | Harita kabının yüksekliği 0 | Kaba h-screen ya da 100vh ver |
| Zoom düğmeleri dağınık | maplibre-gl.css import edilmemiş | CSS importunu ekle |
| Geliştirmede iki harita | Temizlik fonksiyonu yok | return () => map.remove() |
| npm create hata veriyor | Eski Node.js sürümü | Node LTS kur (Video 0.1) |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-1-step-K`; dersin sonu `lesson-1-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Temanı ve sorunu netleştir**

1. Takımla temayı kesinleştir
2. Temadaki kendi sorunu README'ye yaz
3. İlk GeoJSON dosyanı data/ klasörüne koy ve commit et

_Perşembe 20:30 · Ders 2: Supabase, MCP ve MVT_

---

[← Dersler](README.md) · [Ders 2 →](ders-2.md)
