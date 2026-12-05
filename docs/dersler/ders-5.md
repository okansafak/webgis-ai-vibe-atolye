# Ders 5 · Zaman filtresi ve animasyon

> Hafta 3 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 5](../videolar/README.md) · Sunum: [ders-5.html](../sunumlar/ders-5.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 3, ilk gün

Kadıköy Belediyesi **Kent Platformu**'nda ilk iki sprint tamamlandı: veriler veritabanından haritaya geliyor, tıklama, filtre ve tablo çalışıyor, dashboard ve buffer analizi Pazar demosunda kabul edildi.

Sprint 3'ün konusu **anlatmak.** Bugün ilk adım: **zaman.** Belediyenin afet ekibi, Marmara depremlerinin zaman içinde nasıl dağıldığını haritada görmek istiyor. Hangi dönemde yoğunlaştı, büyük bir depremden sonra ne oldu? Teslimat: tarih filtresi, oynatılabilir bir zaman çizelgesi ve ısı haritası.

## 🎯 Çıkış kriteri

**Tarih aralığı, kaydırıcı, Play/Pause ve heatmap.**

Veri yeniden indirilmeden filtrelenir, animasyon akıcıdır ve Pause'da tamamen durur.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir belediye afet ekibi uzmanı olarak**, depremleri bir tarih aralığına göre süzmek ve zaman içinde oynatarak izlemek istiyorum, **böylece** depremlerin hangi dönemlerde ve nerelerde yoğunlaştığını toplantıda kolayca anlatabilirim.

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Tarih aralığı seçilince sadece o aralıktaki depremler görünüyor | Aralığı daralt: noktalar azalıyor; genişlet: geri geliyor |
| K2 | Filtre değişince veri yeniden indirilmiyor | Harita yanıp sönmeden, anında güncelleniyor (asistan ağ sekmesinden doğrular) |
| K3 | Kaydırıcı, Play/Pause ve hız seçimi var; animasyon akıcı | Play'e bas: noktalar takılmadan akıyor; hızı 1 gün / 1 hafta / 1 ay arasında değiştir |
| K4 | Pause'da animasyon tamamen duruyor | Pause'a bas, birkaç saniye bekle: hiçbir şey kıpırdamıyor |
| K5 | Animasyonda son 7 günlük pencere gösteriliyor | Oynarken eski depremler ekrandan çıkıyor, yenileri giriyor |
| K6 | Heatmap büyüklüğe göre ağırlıklı, "Birikimli" seçeneği var | Büyük depremlerin olduğu yer daha sıcak; Birikimli açıkken noktalar birikiyor |
| K7 | Tarihler doğru günde | Bilinen bir depremi bul: tarih ve konum AFAD kataloğuyla aynı |

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–07 | Slayt | Hafta 2'den örnekler | Sprint 2 demolarından iki örnek gösterir | Sohbeti izler, takılanları not eder |
| 07–12 | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 12–18 | Slayt | Paket 5 özeti | Dört fikri anlatır, "pencereli mi birikimli mi?" sorusunu sorar | — |
| 18–30 | Canlı | Zaman alanı (MCP) | Hikâyeyi ve kriterleri okur, Adım 1 promptunu çalıştırır, migration'ı onaylamadan önce soruları sorar | Migration'ı okur, `t` alanını doğrular |
| 30–45 | Canlı | Tarih filtresi | Aralığı daraltıp genişletir, K1 ve K7'yi kontrol ettirir | Ağ sekmesinde yeni istek olmadığını gösterir (K2) |
| 45–70 | Canlı | Kaydırıcı ve Play/Pause | Prompt 6'yı çalıştırır, satırları kriterlerle eşleştirir, ✅ / ❌ sayar | React DevTools ile yeniden çizimleri gösterir, hataları çözer |
| 70–80 | Canlı | Heatmap | Birikimli ve pencereli görünümün hangi soruya cevap verdiğini tartıştırır | Katman ağırlığını kontrol eder |
| 80–90 | Slayt | Hikâye fikri | Perşembe'nin hikâye ödevini anlatır | Takılanların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Gece yarısı olayları'"
    **Proje:** Bir kamu kurumu için olay kayıtlarından aylık rapor üreten bir harita uygulaması.
    **Ne isteniyordu?** "Olaylar günlere göre haritada ve raporda gösterilsin." Zaman dilimi ve tarih biçimi şartnamede yazmıyordu.
    **Ne oldu?** Kayıtların bir kısmı yerel saatle, bir kısmı UTC ile tutulmuştu. Gece yarısına yakın olaylar bir önceki ya da sonraki güne düştü; ay sonu raporundaki sayılar sahadaki ekiplerin bildikleriyle uyuşmadı. Rapor geri çekildi, veri baştan temizlendi.
    **Ders:** Zaman dilimini ve tarih biçimini gereksinime yazın ("veri UTC saklanır, ekranda Türkiye saati gösterilir"). Teslim alırken tarihini bildiğiniz bir olayı kontrol edin. Bugünkü K7 tam bu yüzden var.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **UTC sakla, yerelde göster:** Veritabanında saat evrensel (UTC) tutulur, ekranda Türkiye saatiyle gösterilir. timestamptz ile gün kaymaz.
- **MVT'de tarih = sayı** *(teknik not, ileri seviye için)*: Milisaniye cinsinden `t` alanı. Harita karoları tarihi metin olarak süzemez.
- **requestAnimationFrame + useRef** *(teknik not, ileri seviye için)*: Her karede React state'i güncellenmez; animasyon bu yüzden akıcı kalır.
- **Pencereli mi, birikimli mi?** İki gösterim iki farklı soruya cevap verir: "şu hafta ne oluyor?" ile "bugüne kadar ne birikti?"

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Zaman alanı | MCP ile events_mvt ve t alanı | 18–30 dk |
| 2 | Tarih filtresi | setFilter, yeni istek yok | 30–45 dk |
| 3 | Kaydırıcı ve Play/Pause | Hız seçimi, 7 günlük pencere | 45–70 dk |
| 4 | Heatmap | Büyüklüğe göre ağırlık, birikimli görünüm | 70–80 dk |

## 🧾 Ana prompt · Prompt 6

Promptun her satırının hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir.

```text
Zaman animasyonu ekle:
- Kaydırıcı, Play/Pause ve hız seçimi (1 gün / 1 hafta / 1 ay per saniye).   ← K3
- requestAnimationFrame kullan; geçerli zamanı useRef'te tut.                 ← K3
- Her karede React state'ini değil, sadece haritanın filtresini güncelle.     ← K3
- Kaydırıcıyı saniyede en fazla 10 kez güncelle.                              ← K3
- Son 7 günlük pencereyi göster.                                              ← K5
- Pause'da ve bileşen kapanınca cancelAnimationFrame çağır.                   ← K4
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

> React DevTools 'Highlight updates' ile gösterin: doğru kodda animasyonda yalnızca kaydırıcının bulunduğu zaman paneli yeniden çiziliyor; harita ve diğer paneller çizilmiyor.

**Planı onaylamadan önce sor:** AI migration'ı ya da planını gösterdiğinde: Tarih alanı UTC olarak mı kalıyor, ekranda yerel saat mi gösterilecek? Plan her kabul kriterini karşılıyor mu? Kapsam dışı bir şey (yeni tablo, ek paket, veriyi yeniden yükleme) var mı? Varsa AI'a "bunu plandan çıkar" deyin.

### Adım 1 · Zaman alanı (MCP)

```text
events için locations_mvt'ye benzer bir events_mvt fonksiyonu yaz. id, magnitude (float8) ve event_date'i taşı.   ← K1, K6
Tarihi extract(epoch from event_date) * 1000 ile milisaniye cinsinden 't' adlı bir sayı olarak ekle.    ← K1, K7
SECURITY INVOKER olsun; anon ve authenticated için EXECUTE izni ver. Migration olarak önce göster, sonra test et.
```

> Son satır, projedeki **onay adımının** karşılığıdır: AI veritabanını değiştirmeden önce ne yapacağını gösterir. `DROP` ya da `DELETE` görürseniz durun ve teknik asistana sorun.

> **MVT'de sayı tuzağı:** PostgreSQL `numeric` sütunu MVT'ye **metin** olarak kodlanır. Stilde `['get','magnitude']` sayı beklediği için metin değerler `1` gibi sabit bir sonuç verir ve heatmap ağırlığı bozulur. Fonksiyonda `e.magnitude::float8` kullanın; alternatif olarak stilde `['to-number', ['get','magnitude']]` yazın.

### Adım 2 · Tarih filtresi

```text
Haritaya başlangıç ve bitiş tarihi seçilen bir tarih filtresi ekle.            ← K1
- Filtreyi events katmanında map.setFilter ile, MVT'deki sayısal 't' alanı
  (milisaniye) üzerinden uygula: ['all', ['>=', ['get','t'], başlangıç], ['<=', ['get','t'], bitiş]].   ← K1
- Filtre değişince kaynağı yeniden yükleme, yeni tile isteği yapma.            ← K2
- Tarih seçicide Türkiye saatiyle göster; karşılaştırmada UTC milisaniye kullan.   ← K7
- Bitiş günü dahil olsun (bitiş tarihinin gün sonu).                           ← K7
Şimdilik KOD YAZMA, önce planı açıkla.
```

**Planı onaylamadan önce sor:** Filtre haritada mı (`setFilter`) uygulanıyor, yoksa her değişiklikte veritabanından yeniden mi isteniyor? (Haritada olmalı; K2.) Tarih metin olarak mı karşılaştırılıyor, sayı (`t`) olarak mı? Veritabanındaki tarih alanını değiştiren bir migration var mı? (Olmamalı: UTC olarak kalır.) Teknik asistan ağ sekmesini açık tutar: filtre değişince yeni tile isteği görünmemeli.

### Adım 4 · Heatmap

```text
events için bir heatmap katmanı ekle; ağırlığı ['to-number', ['get','magnitude']] ile büyüklüğe bağla.   ← K6
'Birikimli' seçeneği açıkken filtre başlangıcı sabit kalsın, sadece bitiş ilerlesin.    ← K6
```

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana bakarak:

- [ ] **K1** Tarih aralığını daraltınca noktalar azalıyor, genişletince geri geliyor
- [ ] **K2** Filtre değişince harita yanıp sönmüyor, anında güncelleniyor
- [ ] **K3** Play'de noktalar akıcı ilerliyor, üç hız da çalışıyor
- [ ] **K4** Pause'da her şey duruyor
- [ ] **K5** Oynarken eski depremler ekrandan çıkıyor (7 günlük pencere)
- [ ] **K6** Heatmap'te büyük depremlerin yeri daha sıcak; Birikimli açıkken noktalar birikiyor
- [ ] **K7** Bilinen bir depremin (ör. son yıllarda Marmara'da hissedilen büyük bir deprem) tarihi ve konumu AFAD kataloğuyla aynı; gece yarısına yakın bir deprem doğru günde
- [ ] Sayılar mantıklı: Sprint 2'deki aylık grafikte yoğun görünen ay, animasyonda da yoğun görünüyor
- [ ] AI'ın "neyi değiştirdin" cevabında kapsam dışı bir şey yok

✅ **Kontrol noktası:** Pause'a basınca animasyon tamamen duruyor mu? ✅ / ❌

## 🔍 Teknik kontrol · teknik asistan

- [ ] t alanı MVT'de sayı (milisaniye) olarak mı geliyor?
- [ ] Animasyonda React state'i her karede güncelleniyor mu?
- [ ] cancelAnimationFrame çağrılıyor mu?
- [ ] Tarih filtresi yeni ağ isteği oluşturuyor mu?

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki adımları kendi deponda tamamla | K1–K7 karşılandı |
| **İleri** | Kaydırıcının yanına geçerli tarihi Türkiye saatiyle gösteren bir etiket ve "saatler TSİ" notu ekletmeden önce bunun kullanıcı hikâyesini ve kabul kriterlerini yaz, sonra promptu ondan üret | Hikâye + kriterler `prompts.md` dosyasında, etiketteki tarih bilinen bir depremle tutuyor |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| Filtre hiçbir şey göstermiyor | Tarih MVT'de metin | t alanını milisaniye sayısı ver | Asistan |
| Animasyon takılıyor | Her karede state güncelleniyor | useRef + seyrek kaydırıcı | Asistan |
| Pause sonrası sürüyor | cancelAnimationFrame yok | Kimliği sakla ve iptal et | Asistan |
| Depremler bir gün kaymış | Zaman dilimi dönüşümü yanlış | Veri UTC, gösterim yerel | Eğitmen fark eder, asistan çözer |
| AI migration'ı göstermeden veritabanını değiştirdi | "Önce göster" satırı atlanmış ya da göz ardı edildi | "Dur, önce migration'ı göster" deyin | Eğitmen |
| Heatmap her yerde aynı sıcaklıkta | Ağırlık büyüklüğe bağlanmamış | AI'a "ağırlığı büyüklüğe bağla" deyin | Eğitmen |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-5-step-K`; dersin sonu `lesson-5-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Hikâyeni düşün**

1. Kendi temanla 3 adımlık bir hikâye fikri yaz
2. Her adım için bir kamera konumu düşün
3. Paket 6 videolarını izle

_Perşembe 20:30 · Ders 6: 3D ve Story Map_

---

[← Dersler](README.md) · [Ders 6 →](ders-6.md)
