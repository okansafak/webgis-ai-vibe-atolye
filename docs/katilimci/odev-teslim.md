# 📮 Ödev teslimi

Her hafta ödev **kendi deponda bir Pull Request (PR)** olarak teslim edilir.

Her PR bir **kullanıcı hikâyesi issue'suna** bağlıdır. Önce ne istediğini yazarsın (issue), sonra AI ile üretirsin, en sonda teslim edileni kabul kriterlerine göre denetleyip PR'da gösterirsin. Gerçek bir projede iş paketi ve kabul tutanağı nasıl çalışıyorsa burada da öyle.

## Akış

```mermaid
flowchart LR
  I[Pazartesi–Cuma<br/>Kullanıcı hikâyesi<br/>issue'su aç] --> A[Cumartesi 24:00<br/>PR aç]
  A --> B[Takım arkadaşı<br/>sonuç denetimi]
  B --> C[Pazar 18:00<br/>mentör yardımcısı<br/>ilk yorum]
  C --> D[Pazar 20:30<br/>demo + kabul]
  D --> E[Merge]
```

## 1. Kullanıcı hikâyesi issue'su { #1-kullanici-hikayesi-issuesu }

Kendi deponda **Issues → New issue → Kullanıcı hikâyesi** şablonunu seç ([şablon](https://github.com/okansafak/webgis-ai-vibe-atolye/blob/main/.github/ISSUE_TEMPLATE/kullanici-hikayesi.md)). Doldurman gerekenler:

- **Hikâye:** *"Bir … olarak, … istiyorum, böylece …"*
- **Kabul kriterleri:** K1, K2, … Her biri ekranda kontrol edilebilir olmalı ("güzel görünsün" değil, "ilçe adına tıklayınca detay panelinde nüfus görünüyor").
- **Kapsam dışı:** Bu hikâyede *yapılmayacak* olanlar.
- **Veri ve varsayımlar:** Hangi veri, kaynağı ne, neyi varsaydın?

> İyi bir kabul kriteri nasıl yazılır? Bkz. [SSS](sss.md#kabul-kriteri-nasil-yazilir) ve ders sayfalarındaki **Gereksinim** bölümleri.

## 2. Çalış ve PR aç

```bash
git checkout -b hafta-2-odev
# ... çalış, kriter karşılandıkça commit et ...
git push -u origin hafta-2-odev
```

GitHub'da **Compare & pull request** düğmesine bas. PR açıklaması depodaki [PR şablonu](https://github.com/okansafak/webgis-ai-vibe-atolye/blob/main/.github/PULL_REQUEST_TEMPLATE.md) ile otomatik dolar. Açıklamaya `Closes #<issue-no>` yazarak PR'ı hikâyeye bağla.

## PR açıklamasında olması gerekenler

- [ ] Bağlı kullanıcı hikâyesi issue'su (`Closes #…`)
- [ ] Ne yaptın? (2–3 madde)
- [ ] **Kabul kriterleri** issue'dan kopyalanmış, her biri ✅ işaretli ya da ❌ ise nedeni yazılı
- [ ] **Sonuç denetimi:** ekran görüntüsü ya da kısa GIF / ekran kaydı ve dört sorunun cevabı (Ne istedik? Ne görüyoruz? Veri doğru mu? AI neyi değiştirdi?)
- [ ] Kullanılan promptlar (ayrıca [`prompts.md`](https://github.com/okansafak/webgis-ai-vibe-atolye/blob/main/sablonlar/proje/prompts.md) dosyasına ekle)
- [ ] **AI neyi değiştirdi?** AI'a sorulan "hangi dosyalara dokundun, neden?" sorusunun kısa özeti
- [ ] Karşılaştığın bir hata ve nasıl çözdüğün
- [ ] Güvenlik kontrolü: kodda gizli anahtar yok, `.env` commit edilmedi

> **Kod okumak zorunlu değil.** "AI kodunda elle incelediğim bölüm" artık isteğe bağlı bir *ileri* maddedir. Temel teslim, kriterlerin ekranda karşılandığını göstermektir. Teknik kontrolü (RLS, `SECURITY INVOKER`, migration dosyaları) takılırsan mentör yardımcısı ve teknik asistan birlikte yapar; şablondaki güvenlik maddelerini işaretlemeden önce emin değilsen sor.

## Haftalık ödevler

| Hafta | Ödev |
|---|---|
| 1 | Kendi tema verini MCP ile Supabase'e yükle; en az iki katman (katman panelinden açılıp kapanan) ve kategoriye göre renklendirme |
| 2 | En az üç KPI, bir grafik ve kullanıcının belirlediği mesafeyle buffer analizi |
| 3 | Kendi temanla en az üç adımlı Story Map; en az bir adımda zaman filtresi ya da animasyon |
| 4 | Kimlik doğrulama, RLS ve canlı deploy; README'de canlı adres, promptlar ve bir hata-çözüm notu |

Her hafta ayrıca **bir takım arkadaşının PR'ını** incele: önce onun kabul kriterlerini ekran görüntülerinden ve canlı uygulamasından tek tek kontrol et (sonuç denetimi), sonra istersen [kod inceleme listesine](../mentor/kod-inceleme.md) göz at ve yorum bırak.
