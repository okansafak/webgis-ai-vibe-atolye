# 🧱 Starter deposu (`web-gis-vibe-starter`)

Katılımcıların fork'layacağı başlangıç deposu. Bu el kitabından ayrı bir depo olarak hazırlanır.

## Yayın kontrolü (her dönem başı)

> 4 Aralık 2026 itibarıyla depo henüz yayında değil. Aşağıdakiler tamamlanınca Ders 0'daki uyarıyı kaldırın.

- [ ] Depo herkese açık ve `main` dalı klonlanabiliyor
- [ ] `lesson-N-step-K` ve `lesson-N-done` dalları listeleniyor
- [ ] `data/seed.sql` temiz bir Supabase projesinde hatasız çalışıyor
- [ ] `data/locations.geojson`, `data/events.geojson`, `public/data/moda_buildings.geojson` yerinde
- [ ] `npm install && npm run dev` her dalda açılıyor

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

- [ ] Veri setleri [veri sayfasına](../veri/veri-setleri.md) göre hazırlandı, her biri 5 MB altında
- [ ] `seed.sql` temiz bir Supabase projesinde hatasız çalışıyor
- [ ] Bütün branch'ler `npm install && npm run dev` ile açılıyor
- [ ] `lesson-8-done` Cloudflare'e deploy edildi ve canlı adresi README'de
- [ ] Issue ve PR şablonları `.github/` klasöründe; sprint hikâyeleri issue olarak açıldı ve `sprint-N` etiketleriyle işaretlendi
- [ ] Her dersin teknik asistanı o dersin dal adlarını ve son test tarihini biliyor
