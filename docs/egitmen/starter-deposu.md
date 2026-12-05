# 🧱 Starter deposu (`web-gis-vibe-starter`)

Katılımcıların fork'layacağı başlangıç deposu. Bu el kitabından ayrı bir depo olarak hazırlanır.

## Yayın kontrolü (her dönem başı)

> **Durum (5 Aralık 2026):** depo [`okansafak/web-gis-vibe-starter`](https://github.com/okansafak/web-gis-vibe-starter) **herkese açık**; `main` dalı anonim olarak klonlanabiliyor, fork açık. Atölye katılımı açık, sertifika yalnızca atölyeyi başarıyla bitirenlere verilir.

- [x] Depo herkese açık ve `main` dalı klonlanabiliyor *(5 Aralık 2026: public; anonim klon ve fork doğrulandı)*
- [x] `lesson-N-step-K`, `lesson-N-done` ve `week-1` – `week-4` dalları listeleniyor (47 dal)
- [x] `data/seed.sql` temiz bir yerel Supabase'de hatasız çalışıyor (79 yeşil alan, 679 deprem)
- [x] `data/locations.geojson`, `data/events.geojson`, `public/data/moda_buildings.geojson` yerinde
- [x] Her ders adımı yerel Supabase ile tarayıcıda denendi; `npm run build` hatasız *(bulut Supabase projesinde ve Cloudflare'de henüz denenmedi)*
- [x] Sprint hikâyeleri issue olarak açıldı (#1–#9), `sprint-0` – `sprint-4` etiketli

## İçerik

```
web-gis-vibe-starter/
├── README.md               # sablonlar/proje/README-sablonu.md'den
├── prompts.md              # sablonlar/proje/prompts.md'den
├── .env.example            # sablonlar/proje/.env.example'dan
├── .gitignore              # .env, node_modules, dist
├── wrangler.jsonc          # sablonlar/proje/wrangler.jsonc'den
├── .github/
│   ├── ISSUE_TEMPLATE/kullanici-hikayesi.md   # bu el kitabının .github klasöründen
│   └── PULL_REQUEST_TEMPLATE.md               # sonuç denetimi bölümüyle
├── data/
│   ├── README.md           # kaynak, indirme tarihi, lisans
│   ├── locations.geojson   # Kadıköy yeşil alanları
│   ├── events.geojson      # Marmara depremleri
│   └── seed.sql            # iki tablonun INSERT komutları
├── public/
│   ├── story.json          # sablonlar/proje/story.json'dan
│   └── data/moda_buildings.geojson
└── supabase/migrations/    # main'de boş; MCP ile doldurulur (ders dallarında dolu)
```

## Branch planı

| Branch | İçerik |
|---|---|
| `main` | Yukarıdaki iskelet, uygulama kodu yok |
| `lesson-N-step-K` | Ders N'nin **K. canlı adımı bitmiş** hâli. Kod üretmeyen adımlar (plan, veri yükleme, MCP denetimi, av, deploy) bir önceki adımla aynı commit'e işaret eder |
| `lesson-N-done` | Dersin son hâli (son adımla aynı) |
| `week-1` – `week-4` | Haftanın sonu: `lesson-2-done`, `lesson-4-done`, `lesson-6-done`, `lesson-8-done` |

Her adım tek bir commit'tir; `git log --oneline lesson-8-done` dersleri sırayla gösterir (ör. "Ders 3 · Adım 2: arama…"). Veritabanı değişiklikleri `supabase/migrations/` altında tarih sırasıyla durur: bir dala geçen katılımcı, o dala kadarki migration'ları kendi Supabase projesinde uygulamış olmalıdır (Ders 2 · Adım 2'de de `data/seed.sql`).

| Ders | Adımlar → commit | Not |
|---|---|---|
| 1 | step-1 = `main` (yalnızca plan) · step-2…4 = iskelet | MapLibre **5** sabit (6'da Vite worker sorunu) |
| 2 | step-1 tablolar · step-2 = step-1 (seed) · step-3 `locations_mvt` · step-4 protokol · step-5 katman paneli | |
| 3 | popup/detay · arama+filtre · tablo · CSV | |
| 4 | KPI · grafik · Turf buffer · `events_within` | |
| 5 | `events_mvt` · tarih filtresi · kaydırıcı/Play · ısı haritası | |
| 6 | arazi · binalar · `/story` · `timeRange` animasyonu | |
| 7 | giriş · RLS + ekle/düzenle/sil · step-3, step-4 = step-2 (denetim, av) | |
| 8 | step-1…4 = Ders 7 sonu (`wrangler.jsonc` baştan beri var) · step-5 doldurulmuş README ve sunum taslağı | Canlı adres her takımın kendisi |

Branch'ler teknik prova ekibi tarafından ders planlarındaki promptlarla üretilir ve her dönem başında yeniden test edilir.

> **Dalların sahibi teknik ekiptir.** Ana eğitmen kod yazmayabilir; branch'leri üretmek, test etmek ve canlı derste B planı için `lesson-N-step-K` dalına geçmek **teknik prova ekibi ve teknik asistanın** işidir. Eğitmenin bilmesi gereken tek şey dalların adı ve hangi adımın sonuna denk geldiğidir; bunu ders öncesi provada asistanla birlikte not eder ([Ders öncesi](ders-oncesi.md)). Bir dal güncellenirse teknik prova ekibi o dersin teknik asistanına haber verir.

## Kullanıcı hikâyeleri (issue'lar)

Starter deposu, Kadıköy Kent Platformu'nun sprint planını **hazır issue'lar** olarak taşır. Her ders dosyasındaki kullanıcı hikâyesi ve kabul kriterleri, el kitabının `.github/ISSUE_TEMPLATE/kullanici-hikayesi.md` şablonuyla birer issue olarak açılır ve sprintine göre etiketlenir. Fork işlemi issue'ları kopyalamadığı için katılımcılar ya da takımlar, Pazar oturumunun sprint planlama bölümünde o haftanın hikâyelerini aynı şablonla kendi depolarında açar (metni starter deposundaki issue'dan kopyalayarak) ve PR'larını `Closes #…` ile bağlar; Pazar [sprint demosunda](../mentor/pazar-oturumu.md) bu kriterlere göre kabul ya da revize kararı verilir.

| Sprint | Etiket | Hikâyeler (ders dosyasından) |
|---|---|---|
| 0 | `sprint-0` | Proje ekibi üyesi: araçlar ve erişimler hazır ([Ders 0](../dersler/ders-0-kurulum-gunu.md)) |
| 1 | `sprint-1` | Belediye çalışanı: harita iskeleti ([Ders 1](../dersler/ders-1.md)) · veritabanından gelen katman ([Ders 2](../dersler/ders-2.md)) |
| 2 | `sprint-2` | Park ve bahçeler: tıkla, ara, süz, tablo ([Ders 3](../dersler/ders-3.md)) · afet koordinasyonu: dashboard ve buffer ([Ders 4](../dersler/ders-4.md)) |
| 3 | `sprint-3` | Afet ekibi: zaman filtresi ve animasyon ([Ders 5](../dersler/ders-5.md)) · iletişim uzmanı: 3D ve Story Map ([Ders 6](../dersler/ders-6.md)) |
| 4 | `sprint-4` | CBS birimi: giriş ve yetki ([Ders 7](../dersler/ders-7.md)) · bilgi işlem: canlıya geçiş ([Ders 8](../dersler/ders-8.md)) |

Takımlar kendi temaları için ek hikâyeleri aynı şablonla açar. Issue'ların metni ders dosyalarıyla aynı kalmalıdır: ders dosyasında bir kriter değişirse issue da güncellenir.

## Hazırlık listesi

- [x] Veri setleri [veri sayfasına](../veri/veri-setleri.md) göre hazırlandı, her biri 5 MB altında (en büyüğü binalar, 782 KB)
- [x] `seed.sql` temiz bir Supabase projesinde hatasız çalışıyor *(yerel Supabase CLI ile; bulut projede dönem başı provada tekrar)*
- [x] Bütün branch'ler `npm install && npm run dev` ile açılıyor *(her adım üretilirken tarayıcıda denendi, 4 Aralık 2026)*
- [ ] `lesson-8-done` Cloudflare'e deploy edildi ve canlı adresi README'de
- [x] Issue ve PR şablonları `.github/` klasöründe; sprint hikâyeleri issue olarak açıldı ve `sprint-N` etiketleriyle işaretlendi
- [ ] Her dersin teknik asistanı o dersin dal adlarını ve son test tarihini biliyor
