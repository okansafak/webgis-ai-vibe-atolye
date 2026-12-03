# 🧱 Starter deposu (`web-gis-vibe-starter`)

Katılımcıların fork'layacağı başlangıç deposu. Bu el kitabından ayrı bir depo olarak hazırlanır.

## İçerik

```
web-gis-vibe-starter/
├── README.md               # sablonlar/proje/README-sablonu.md'den
├── prompts.md              # sablonlar/proje/prompts.md'den
├── .env.example            # sablonlar/proje/.env.example'dan
├── .gitignore              # .env, node_modules, dist
├── wrangler.jsonc          # sablonlar/proje/wrangler.jsonc'den
├── data/
│   ├── README.md           # kaynak, indirme tarihi, lisans
│   ├── locations.geojson   # Kadıköy yeşil alanları
│   ├── events.geojson      # Marmara depremleri
│   └── seed.sql            # iki tablonun INSERT komutları
├── public/
│   ├── story.json          # sablonlar/proje/story.json'dan
│   └── data/moda_buildings.geojson
└── supabase/migrations/    # boş; MCP ile doldurulur
```

## Branch planı

| Branch | İçerik |
|---|---|
| `main` | Yukarıdaki iskelet, uygulama kodu yok |
| `lesson-1-step-3`, `lesson-1-done` | Harita iskeleti |
| `lesson-2-step-3`, `lesson-2-done` | Supabase, MVT katmanı, katman paneli |
| `lesson-3-…` – `lesson-8-done` | Her dersin ara adımları ve son hali |
| `week-1` – `week-4` | Haftanın sonundaki hal (ödev öncesi) |

Branch'ler teknik prova ekibi tarafından ders planlarındaki promptlarla üretilir ve her dönem başında yeniden test edilir.

## Hazırlık listesi

- [ ] Veri setleri [veri sayfasına](../veri/veri-setleri.md) göre hazırlandı, her biri 5 MB altında
- [ ] `seed.sql` temiz bir Supabase projesinde hatasız çalışıyor
- [ ] Bütün branch'ler `npm install && npm run dev` ile açılıyor
- [ ] `lesson-8-done` Cloudflare'e deploy edildi ve canlı adresi README'de
