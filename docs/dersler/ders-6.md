# Ders 6 · 3D ve Story Map

> Hafta 3 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 6](../videolar/README.md) · Sunum: [ders-6.html](../sunumlar/ders-6.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 3, ikinci gün

Salı günü Kadıköy Belediyesi **Kent Platformu** depremleri zaman içinde oynatabilir hâle geldi. Ama vatandaş bir harita ekranında ne arayacağını bilmez; ona bir **hikâye** anlatmak gerekir.

Bugün belediyenin iletişim birimi için teslimat: araziyi ve Moda'nın binalarını 3D gösteren, kaydırdıkça adım adım ilerleyen bir **Story Map.** Hikâyenin metni ve kamera konumları koddan ayrı durmalı ki iletişim ekibi yazılımcı beklemeden düzenleyebilsin.

## 🎯 Çıkış kriteri

**3D arazi, Moda'nın binaları ve kaydırdıkça ilerleyen bir hikâye.**

Hikâye story.json dosyasında durur; kod değişmeden düzenlenebilir.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir belediye iletişim uzmanı olarak**, Kadıköy'ün arazisini, binalarını ve deprem verisini kaydırdıkça ilerleyen bir hikâyede göstermek istiyorum, **böylece** vatandaşa bölgenin deprem riskini harita bilgisi gerektirmeden anlatabilirim.

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | 3D arazi ve gölgelendirme var, bir düğmeyle açılıp kapanıyor | Haritayı eğ: tepeler kabarık, diken ya da çukur yok; düğmeye basınca düzleşiyor |
| K2 | Arazi verisinin atfı haritada görünüyor | Atıf alanında yükselti kaynağı yazıyor |
| K3 | Moda'nın binaları 3D, sadece yakın zoomda görünüyor | Moda'ya yaklaş: binalar yükseliyor, renk yükseklikle koyulaşıyor; uzaklaşınca kayboluyor |
| K4 | Yüksekliği bilinmeyen binalar da düz değil, yükseklikler mantıklı | Hiç düz bina yok; bildiğin bir yapı çevresine göre makul boyda |
| K5 | `/story` adresinde kaydırdıkça kamera ve katmanlar değişiyor | Üç bölüm arasında kaydır: her bölümde harita başka bir yere uçuyor |
| K6 | Hikâye story.json'da, kod değişmeden düzenlenebiliyor | story.json'da bir zoom değerini değiştir, kaydet: hikâye değişiyor |
| K7 | Mobilde harita üstte, metin altta | Tarayıcıyı daralt: düzen alt alta geçiyor |
| K8 | Zamanlı adımda deprem animasyonu oynuyor | timeRange olan bölüme gelince Salı günkü animasyon başlıyor |

## 🧰 Hazırlık

Starter deposunda `public/data/moda_buildings.geojson` (Overture'dan küçük bir kutu, 3.108 bina) ve örnek `story.json` hazırdır. Dosyada `height` her binada doludur: ölçüm yoksa kat × 3 m, o da yoksa 12 m tahmin (`height_source` alanı söyler); bu yüzden prompttaki `coalesce` varsayılanı (6 m) bu dosyada hiç devreye girmez, kendi verinizde girer ([şablon](https://github.com/okansafak/webgis-ai-vibe-atolye/blob/main/sablonlar/proje/story.json)).

> **Tarih aralığı:** `story.json` içindeki `timeRange` sabittir. Şablon her dönem başında güncellenir; ders öncesi provada "son bir yıl" penceresinin bugünü kapsadığını kontrol edin (ör. 2025-12-04 → 2026-12-04).

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–05 | Slayt | Bitmiş bir Story Map | Bitmiş örneği kaydırarak gösterir, "bugünün hedefi bu" der | Sohbeti izler |
| 05–10 | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 10–15 | Slayt | Paket 6 özeti | Dört fikri anlatır | — |
| 15–30 | Canlı | 3D arazi | Hikâyeyi ve kriterleri okur, Adım 1 promptunu çalıştırır, K1–K2'yi kontrol ettirir | Arazi karolarının yüklenmesini ve konsolu izler |
| 30–45 | Canlı | Binalar | Adım 2'yi çalıştırır, "yükseklikler mantıklı mı?" diye sorar | Yükseklik ifadesini ve zoom sınırını kontrol eder |
| 45–75 | Canlı | Story Map | Prompt 7'yi çalıştırır, planı sesli okur, ✅ / ❌ sayar; story.json'u canlı değiştirir | Mevcut harita bileşeninin kullanıldığını doğrular, hataları çözer |
| 75–85 | Canlı | Zaman + hikâye | Zamanlı adımı gösterir (K8) | Animasyonun adım değişince durduğunu kontrol eder |
| 85–90 | Slayt | Hafta 3 ödevi | Ödevi ve PR incelemesini anlatır | Takılanların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Bu bina neden bu kadar yüksek?'"
    **Proje:** Bir belediye için 3D şehir modeli ve kentsel dönüşüm sunumu.
    **Ne isteniyordu?** "Bütün binalar 3D gösterilsin." Yükseklik verisi binaların yalnızca bir kısmında vardı.
    **Ne oldu?** Eksik binalar için ekip "kat sayısı × 3 m" varsayımı yapmış ama bunu hiçbir yere yazmamıştı. Meclis sunumunda bir üye, bildiği bir binanın neden olduğundan alçak göründüğünü sordu. Salonda kimse yüksekliklerin nereden geldiğini açıklayamadı, modelin tamamına güven sarsıldı.
    **Ders:** Varsayımları ve veri kaynağını uygulamada ve README'de görünür yazın; hikâyede atıf verin. Bugünkü yükseklik ifadesi aynı varsayımı kullanıyor, fark şu: biz onu açıkça yazıyoruz.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **Kamera:** Pitch eğim, bearing yön; flyTo uçar, easeTo kayar. Hikâyenin her adımı aslında bir kamera konumudur.
- **Terrarium kodlaması** *(teknik not, ileri seviye için)*: encoding: 'terrarium' unutulursa dağlar bozulur.
- **Boş yükseklik:** Yüksekliği bilinmeyen bina için sıra şu: varsa ölçülen yükseklik (height), yoksa kat × 3 m, o da yoksa varsayılan. *(Teknik adı: coalesce.)* Bu bir varsayımdır, belgelenmelidir.
- **Hikâye veride:** story.json değişir, kod değişmez. Metni iletişim ekibi düzenler, yazılımcı beklenmez.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | 3D arazi | AWS Terrarium karoları, setTerrain, hillshade | 15–30 dk |
| 2 | Binalar | fill-extrusion, coalesce, zoom 15+ | 30–45 dk |
| 3 | Story Map | story.json + IntersectionObserver + flyTo | 45–75 dk |
| 4 | Zaman + hikâye | timeRange olan adımda animasyon oynar | 75–85 dk |

## 🧾 Ana prompt · Prompt 7

Promptun her satırının hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir.

```text
/story adresinde scroll tabanlı bir Story Map oluştur:              ← K5
- Solda hikâye bölümleri, sağda yapışık (sticky) harita.
- Bölümleri public/story.json'dan oku:                             ← K6
  title, text, image, camera {center, zoom, pitch, bearing}, layers
- Bölüm ekranın ortasına gelince IntersectionObserver ile algıla,   ← K5
  o kameraya flyTo yap ve katmanları ayarla.
- Mobilde harita üstte, metin altta.                               ← K7
- Mevcut harita bileşenini yeniden kullan.
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

> Canlı gösterim: story.json'da bir zoom değerini değiştirip kaydedin; kod değişmeden hikâye değişir.

**Planı onaylamadan önce sor:** Hikâye metni ve kamera konumları story.json'da mı, yoksa koda mı gömülüyor? AI yeni bir harita mı kuruyor, yoksa mevcut harita bileşenini mi kullanıyor? Mobil düzen planda var mı? Kapsam dışı bir şey (yeni sayfa düzeni kütüphanesi, ek paket, yönetim paneli) var mı? Varsa AI'a "bunu plandan çıkar" deyin.

### Adım 1 · 3D arazi

```text
Haritaya raster-dem kaynağı ekle:                                                                        ← K1
tiles https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png, encoding 'terrarium', tileSize 256, maxzoom 15.
setTerrain ile exaggeration 1.5 uygula. Hillshade katmanı ve 3D'yi açıp kapatan bir düğme ekle. Atfı haritada göster.   ← K1, K2
```

### Adım 2 · Binalar

```text
public/data/moda_buildings.geojson'u fill-extrusion katmanı olarak ekle.                    ← K3
Yükseklik için ['coalesce', ['get','height'], ['*', ['get','num_floors'], 3], 6] kullan.    ← K4
Renk yükseklikle koyulaşsın. Bu katman sadece zoom 15 ve üzerinde görünsün.                 ← K3
```

> İkinci satırdaki `6`, hiç bilgi olmayan binalar için varsayılan 6 metredir. Sahadan vakadaki gibi, bu varsayım README'ye yazılmalıdır.

### Adım 4 · Zaman + hikâye

```text
story.json'daki adımlarda isteğe bağlı bir timeRange ["başlangıç", "bitiş"] alanı var.   ← K6, K8
- timeRange olan bölüme gelince Ders 5'teki zaman animasyonunu bu aralıkta başlat.       ← K8
- Bölümden çıkınca ya da sayfadan ayrılınca animasyonu durdur
  (cancelAnimationFrame) ve tarih filtresini temizle.                                    ← K8
- timeRange olmayan bölümlerde animasyon çalışmasın.                                     ← K8
- Ders 5'teki animasyon kodunu yeniden kullan; aralığı ve tarihleri koda gömme.          ← K6
Şimdilik KOD YAZMA, önce planı açıkla.
```

**Planı onaylamadan önce sor:** Tarih aralığı story.json'dan mı okunuyor, yoksa koda mı yazılıyor? Ders 5'teki animasyon mu kullanılıyor, yoksa ikinci bir animasyon mu yazılıyor? Bölümden çıkınca animasyonun durduğu ve filtrenin temizlendiği planda açıkça yazıyor mu? Kontrol: "Son bir yılın depremleri" bölümüne gel, animasyon başlasın; sonraki bölüme geç, noktalar kıpırdamasın.

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana bakarak:

- [ ] **K1** Haritayı eğince tepeler kabarık; diken ya da çukur yok; düğme 3D'yi kapatıyor
- [ ] **K2** Arazi atfı görünüyor; bina verisinin kaynağı (Overture) da belirtilmiş
- [ ] **K3** Moda'da binalar yükseliyor, uzaklaşınca kayboluyor
- [ ] **K4** Yükseklikler mantıklı: Moda'nın konut dokusunda gökdelen ya da yerde yatan bina yok
- [ ] **K5** Üç bölüm arasında kaydırdıkça kamera ve katmanlar değişiyor
- [ ] **K6** story.json'da bir değer değişince hikâye değişiyor, kod değişmiyor
- [ ] **K7** Dar ekranda harita üstte, metin altta
- [ ] **K8** Zamanlı bölümde deprem animasyonu oynuyor
- [ ] Hikâyedeki konumlar doğru: "Moda" diyen bölüm gerçekten Moda'yı gösteriyor
- [ ] AI'ın "neyi değiştirdin" cevabında kapsam dışı bir şey yok

✅ **Kontrol noktası:** Üç bölüm arasında kaydırdıkça kamera ve katmanlar değişiyor mu?

## 🔍 Teknik kontrol · teknik asistan

- [ ] raster-dem kaynağında encoding: 'terrarium' var mı?
- [ ] Yükseklik için coalesce ile varsayılan verilmiş mi?
- [ ] Hikâye adımları koddan ayrı bir JSON'da mı?
- [ ] Yeni bir harita mantığı mı yazılmış, yoksa mevcut bileşen mi kullanılmış?

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki adımları kendi deponda tamamla | K1–K8 karşılandı |
| **İleri** | Hikâyenin sonuna "Veri ve varsayımlar" bölümü ekletmeden önce bunun kullanıcı hikâyesini ve kabul kriterlerini yaz: veri kaynakları ve atıfları, yükseklik varsayımı (kat × 3 m, yoksa 6 m). Sonra promptu ondan üret ve aynı bilgiyi README'ye yazdır | Hikâye + kriterler `prompts.md` dosyasında; bölüm story.json'dan geliyor, README'de varsayım yazıyor |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| Dağlar çukur ya da diken | encoding eksik | encoding: 'terrarium' | Asistan |
| Arazi çok yavaş | AWS karoları tarayıcıdan yavaş | maxzoom'u düşür (ör. 12), gerekirse hillshade'i kapat | Asistan |
| Binalar düz | height boş, varsayılan yok | coalesce ifadesi | Asistan |
| Kamera zıplıyor | Birden fazla bölüm tetikleniyor | Eşik ve rootMargin ayarı | Asistan |
| Bütün binalar aynı boyda ya da bazıları gerçek dışı yüksek | Yükseklik verisi çoğu binada boş, hep varsayılan kullanılmış ya da kat sayısı hatalı | Bildiğin bir binayla karşılaştır; varsayımı README'ye yaz, gerekirse asistana sor | Eğitmen / mentör |
| Atıf görünmüyor | Prompttaki "Atfı haritada göster" satırı göz ardı edildi | AI'a "atfı haritada göster" deyin | Eğitmen |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-6-step-K`; dersin sonu `lesson-6-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Hafta 3 ödevi

**Kendi Story Map'in**

1. Kendi temanla en az üç adım
2. En az bir adımda zaman filtresi ya da animasyon
3. Takım arkadaşının PR'ını incele

_Teslim: Cumartesi 24:00 PR · Pazar 20:30 takım demosu_

---

[← Dersler](README.md) · [Ders 7 →](ders-7.md)
