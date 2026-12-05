# Ders 4 · Dashboard ve buffer analizi

> Hafta 2 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 4](../videolar/README.md) · Sunum: [ders-4.html](../sunumlar/ders-4.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 2, ikinci gün

Salı günü platform kullanıcıyla konuşmaya başladı: tıklanıyor, aranıyor, tablo Excel'e iniyor. Bu kez talep belediye yönetiminden geliyor: *"Her noktaya tek tek tıklayacak vaktim yok. Bana durumu birkaç sayıyla ve bir grafikle özetleyin; seçtiğim bir yerin çevresinde ne olduğunu da ölçebileyim."*

Bugün Sprint 2'nin ikinci günü: **yönetici için dashboard ve analiz.** Sprint Pazar günkü takım demosuyla kapanıyor.

## 🎯 Çıkış kriteri

**Filtreyle değişen sayılar, aylık grafik ve metre cinsinden buffer.**

Üç KPI kartı, depremlerin aylara göre dağılımı ve buffer içindeki depremlerin sayısı; Turf ve PostGIS sonucu yan yana.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir belediye afet koordinasyon yöneticisi olarak**, depremlerin genel durumunu birkaç sayı ve bir grafikte görmek ve haritada seçtiğim bir noktanın belirli bir mesafe çevresinde kaç deprem olduğunu ölçmek istiyorum, **böylece** öncelik ve kaynak kararlarını haritaya tek tek bakmadan, veriye dayanarak verebilirim.

**Gösterge tanımları** *(sahadan vakadaki ders: tanım ve birim gereksinimde yazılır)*

| Gösterge | Tanım | Birim |
|---|---|---|
| Toplam deprem | Seçili en küçük büyüklük ve üstündeki deprem sayısı | adet |
| En büyük büyüklük | Bu depremler içindeki en büyük büyüklük | büyüklük (magnitude) |
| Son 30 gün | Son 30 günde olan deprem sayısı | adet |
| Buffer mesafesi | Seçilen noktadan yarıçap | **metre** (varsayılan 500) |

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Üç KPI kartı görünüyor: toplam, en büyük büyüklük, son 30 gün | Sayılar mantıklı mı? Son 30 gün toplamdan büyük olamaz |
| K2 | Büyüklük filtresi değişince KPI'lar ve grafik birlikte değişiyor | En küçük büyüklüğü artır: sayılar azalıyor |
| K3 | Depremlerin aylara göre dağılımı çubuk grafikte | Aylar sırayla, çubukların toplamı "Toplam deprem" kartıyla tutarlı |
| K4 | "Analiz" düğmesiyle haritada nokta seçiliyor, mesafe metre olarak giriliyor | Kutuda varsayılan 500 yazıyor |
| K5 | Buffer yarı saydam ve yarıçapı ölçekle tutarlı | 500 m birkaç sokak kadar; ilçeyi ya da İstanbul'u kaplamıyor |
| K6 | Buffer içindeki depremler sayılıyor ve vurgulanıyor | Sayı ekranda; yakınlaşıp uzaklaşınca değişmiyor |
| K7 | "Temizle" düğmesi analizi kaldırıyor, gerçek veri yerinde kalıyor | Temizle'ye bas: daire ve vurgular gider; yeşil alanlar, KPI'lar ve tablo yerinde |
| K8 | Turf ve PostGIS sonucu yan yana | İki sayı aynı ya da fark açıklanabiliyor |

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–05 | Slayt | Bugünün çıkışı | Yöneticinin talebini ve gösterge tanımlarını okur | Salı'dan kalan sorunları not eder |
| 05–10 | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 10–15 | Slayt | Paket 4 özeti | Dört fikri anlatır | — |
| 15–30 | Canlı | İstatistikler ve KPI | Adım 1'i çalıştırır, AI'ın gösterdiği SQL'i **onaylamadan önce sesli okur**, K1–K2'yi denetletir | SQL'i kontrol eder, migration dosyasını izler |
| 30–45 | Canlı | Grafik | "Çubukların toplamı kartla tutuyor mu?" sorusunu sordurur (K3) | Grafik hatalarını çözer |
| 45–70 | Canlı | Turf.js buffer | Prompt 5'i çalıştırır, planı sesli okur, "daire ölçekle tutarlı mı?" diye sorar (K4–K7) | Konsolu izler, birim hatasını yakalar |
| 70–80 | Canlı | PostGIS ile karşılaştır | Adım 4'ün SQL'ini sesli okur, iki sayıyı yan yana karşılaştırtır (K8) | Fark çıkarsa nedenini açıklar |
| 80–90 | Slayt | Hafta 2 ödevi | K1–K8 için ✅ / ❌ sayımını yapar, ödevi ve demoyu anlatır | Takılanların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Aynı gösterge, iki sonuç'"
    **Proje:** Bir il belediyesi için kent göstergeleri raporu (2010'ların sonu).
    **Ne isteniyordu?** Toplantı tutanağında tek satır: "Mahalle bazında kişi başına yeşil alan hesaplanacak."
    **Ne oldu?** İki birim aynı göstergeyi ayrı ayrı hesapladı. Biri yalnızca parkları, mahalle nüfusuna bölüp m² verdi. Diğeri refüjleri de saydı, sonucu hektar olarak yazdı ve mahalle sınırına 500 birimlik bir tampon ekledi; birimin metre mi kilometre mi olduğu hiçbir yerde yazmıyordu. Rapor meclise iki çelişen tabloyla gitti, sayılar yeniden hesaplanana kadar karar ertelendi.
    **Ders:** Bir gösterge gereksinimde **tanımı, kapsamı ve birimiyle** yazılır: neyi sayıyoruz, neye bölüyoruz, sonuç hangi birimde? Mesafe varsa birimi (metre / km) açıkça söylenir. Bugünkü "Gösterge tanımları" tablosu ve Prompt 5'teki `units: 'meters'` satırı tam bu yüzden var.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **Saymayı veritabanına yaptır:** Bütün satırları indirip tarayıcıda sayma, veritabanından sadece sonucu iste. Hızlıdır ve sonuç her zaman tüm veriye dayanır.
- **Birimi yaz:** Mesafenin birimi verilmezse Turf kilometre varsayar; 500 metre 500 kilometreye dönüşür *(teknik ad: `units: 'meters'`)*.
- **Analiz ayrı katmanda:** Kullanıcının çizdiği analiz gerçek veriye karışmaz; "Temizle" deyince sadece analiz gider.
- **Grafiği güncelle** *(teknik not, ileri seviye için)*: Her seferinde yeniden yaratma, kapanınca destroy et.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | İstatistik fonksiyonları | MCP ile event_stats ve events_by_month, sonra KPI kartları | 15–30 dk |
| 2 | Grafik | Chart.js çubuk grafiği, filtreyle güncelleniyor | 30–45 dk |
| 3 | Buffer | Turf.js, metre, içindeki depremler | 45–70 dk |
| 4 | PostGIS ile karşılaştır | ST_DWithin sonucu Turf ile yan yana | 70–80 dk |

## 🧾 Ana prompt · Prompt 5

Promptun her satırının hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir.

```text
Turf.js ile buffer analizi ekle:
1. 'Analiz' düğmesiyle kullanıcı haritada bir nokta seçsin.        ← K4
2. Mesafe metre cinsinden girilsin (varsayılan 500).               ← K4
3. turf.buffer'da units: 'meters' kullan.                          ← K5
4. Buffer'ı ayrı bir GeoJSON kaynağında yarı saydam göster.        ← K5, K7
5. İçindeki depremleri bul, say ve vurgula.                        ← K6
6. 'Temizle' düğmesi analiz katmanını boşaltsın.                   ← K7
Fonksiyonları src/analysis/ altında ayrı dosyalara böl.
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

**Planı onaylamadan önce sor:** Altın kural geçerli: promptun sonuna *"Şimdilik KOD YAZMA, önce planı açıkla"* ekleyip önce planı isteyin. Plan K4–K7'yi karşılıyor mu? Mesafenin birimi planda açıkça "metre" olarak geçiyor mu? Analiz gerçek veri tablosuna bir şey yazıyor mu? (Yazmamalı.) Yeni bir paket ekleniyorsa hangisi ve neden?

> Soru: buffer içindeki depremleri nereden aldık? Sadece yüklü tile'lar sayılıyorsa sonuç zoom'a göre değişir.

### Adım 1 · İstatistikler (MCP + Prompt 4)

```text
Supabase MCP araçlarını kullan. events tablosu için iki fonksiyon yaz (migration olarak, önce göster):
1. event_stats(min_mag numeric): toplam sayı, en büyük büyüklük, son 30 gündeki sayı.   ← K1, K2
2. events_by_month(min_mag numeric): ay ve sayı (date_trunc ile).                      ← K3, K2
SECURITY INVOKER ve STABLE olsun; anon ve authenticated için EXECUTE izni ver. Sonra ikisini de örnek bir değerle test et.
```

**SQL'i onaylamadan önce sor** *(eğitmen sesli okur, teknik asistan teyit eder; bkz. [MCP güvenliği](../mcp/guvenlik.md))*:

- [ ] SQL'de `DROP`, `DELETE` ya da "tabloyu yeniden oluştur" var mı? **Olmamalı.** Bu adım sadece okuyan iki fonksiyon ekler.
- [ ] `SECURITY DEFINER` var mı? **Olmamalı.** Promptta `SECURITY INVOKER` istedik; AI "izin hatasını çözmek için" bunu değiştirmeye kalkarsa reddedin.
- [ ] Hangi tabloya dokunuyor? Sadece `events` tablosunu **okumalı**, hiçbir tabloyu değiştirmemeli.
- [ ] Değişiklik `supabase/migrations/` klasörüne de kaydediliyor mu?

Biri bile şüpheliyse onaylamayın: *"Dur, bu satırı neden ekledin?"* diye sorun.

### Adım 2 · Grafik

```text
Chart.js ile depremlerin aylara göre dağılımını gösteren bir çubuk grafik ekle.
1. Veriyi events_by_month(min_mag) fonksiyonundan al; tarayıcıda satır satır sayma.   ← K3
2. Aylar soldan sağa sırayla dizilsin, ay adları okunur olsun.                         ← K3
3. Büyüklük filtresi değişince grafik KPI kartlarıyla birlikte güncellensin.           ← K2
4. Grafiği her seferinde yeniden yaratma: verisini değiştirip chart.update() çağır;
   bileşen kapanınca chart.destroy() çağır.                                            ← K2
5. KPI kartları ve grafik aynı min_mag değerini kullansın.                             ← K3
Şimdilik KOD YAZMA, önce planı açıkla.
```

**Planı onaylamadan önce sor:** Veri `events_by_month` fonksiyonundan mı geliyor, yoksa bütün depremler tarayıcıya indirilip orada mı sayılıyor? (İkincisi olmamalı.) Filtre değişince grafik yeniden mi yaratılıyor, güncelleniyor mu? Chart.js dışında yeni bir paket ekleniyor mu? Kontrol: çubukların toplamı "Toplam deprem" kartıyla aynı olmalı.

### Adım 3 · Buffer

Bu adımın promptu yukarıdaki [Ana prompt · Prompt 5](#ana-prompt-prompt-5). Önce planı isteyin, plan sorularını sorun, sonra kodu onaylayın.

### Adım 4 · PostGIS ile karşılaştırma

```text
MCP ile events_within(lon, lat, meters) fonksiyonu yaz; ST_DWithin ve geography kullansın.   ← K8, K6
SECURITY INVOKER olsun; anon ve authenticated için EXECUTE izni ver.
Uygulamada Turf sonucu ile bu fonksiyonun sonucunu yan yana göster.                         ← K8
```

**SQL'i onaylamadan önce sor:** Adım 1'deki dört soru burada da geçerli (`DROP` / `DELETE` yok, `SECURITY DEFINER` yok, sadece `events` okunuyor, migration kaydı var). Ek olarak: fonksiyonun mesafe parametresi gerçekten **metre** mi? (İçinde `geography` geçiyorsa metredir.)

### Değişikliği denetle

```text
Bu adımda hangi dosyaları oluşturdun ya da değiştirdin? Her birini tek cümleyle açıkla.
İstemediğim bir paket ya da özellik ekledin mi?
```

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana bakarak:

- [ ] **K1** Üç KPI kartı var; sayılar mantıklı (son 30 gün ≤ toplam, en büyük büyüklük gerçekçi bir değer)
- [ ] **K2** En küçük büyüklüğü artır: kartlar ve grafik birlikte azalıyor. **Sayılar filtreyle değişmiyorsa** kriter karşılanmadı
- [ ] **K3** Aylar sırayla; çubukların kabaca toplamı "Toplam deprem" kartıyla tutuyor
- [ ] **K4** "Analiz" ile bir nokta seçiliyor, mesafe kutusunda 500 yazıyor
- [ ] **K5** Buffer yarıçapı ölçekle tutarlı mı? 500 m birkaç sokak kadardır; daire bütün ilçeyi ya da İstanbul'u kaplıyorsa birim yanlış
- [ ] **K6** Buffer içindeki deprem sayısı ekranda; yakınlaşıp uzaklaşınca **değişmiyor**. Not: depremler denizde olduğu için Kadıköy'de 500 m içinde sayı 0 çıkar, bu doğru bir sonuçtur; vurguyu görmek için mesafeyi 25 000 m yapın
- [ ] **K7** "Temizle" sonrası daire ve vurgular gidiyor; yeşil alanlar, KPI'lar ve tablo yerinde
- [ ] **K8** Turf ve PostGIS sayıları yan yana; fark varsa nedeni söylenebiliyor
- [ ] AI'ın "neyi değiştirdin" cevabında kapsam dışı bir şey yok

✅ **Kontrol noktası:** Turf ve PostGIS aynı sayıyı mı verdi? Fark varsa neden?

## 🔍 Teknik kontrol · teknik asistan

- [ ] turf.buffer'da units: 'meters' var mı?
- [ ] Grafik yeniden yaratılmadan mı güncelleniyor?
- [ ] KPI fonksiyonlarına filtre parametresi gidiyor mu?
- [ ] Analiz sonucu ayrı bir kaynakta mı?

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki dört adımı kendi deponda tamamla | K1–K8 karşılandı, Turf ve PostGIS sonucu yan yana |
| **İleri** | Kendi temana bir gösterge ekle (ör. buffer içindeki yeşil alan sayısı). Promptu yazmadan önce kullanıcı hikâyesini, kabul kriterlerini ve gösterge tanımını (neyi sayıyor, birimi ne) yaz | Hikâye, kriterler ve tanım `prompts.md` dosyasında; gösterge filtreyle değişiyor, birimi ekranda yazıyor |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| Buffer tüm İstanbul'u kaplıyor (sanki metre değil kilometre ya da derece) | units verilmemiş | { units: 'meters' } | Eğitmen fark eder, asistan çözer |
| Canvas is already in use | Grafik yok edilmeden yaratılıyor | chart.destroy() ya da güncelleme | Asistan |
| KPI'lar filtreyle değişmiyor | Filtre parametresi gönderilmiyor | RPC'ye min_mag ekle | Eğitmen fark eder, asistan çözer |
| Sayım zoom'a göre değişiyor | Sadece yüklü tile'lar sayılıyor | Depremleri Supabase'den tümüyle al ya da PostGIS fonksiyonunu kullan | Eğitmen fark eder, asistan çözer |
| Grafikteki çubukların toplamı "Toplam deprem" kartıyla tutmuyor | Grafik ve kart farklı filtre değeriyle çağrılıyor | AI'a iki sayıyı ve ekran görüntüsünü verip "ikisi aynı filtreyi kullansın" deyin | Eğitmen |
| AI izin hatası için `SECURITY DEFINER` öneriyor | RLS'i aşmak en kısa yol gibi görünüyor | Reddedin, hatayı teknik asistana gösterin | Eğitmen / asistan |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-4-step-K`; dersin sonu `lesson-4-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Hafta 2 ödevi

**Kendi verinle dashboard ve analiz**

1. En az üç KPI ve bir grafik
2. Kullanıcının belirlediği mesafeyle buffer analizi
3. Takım arkadaşının PR'ını incele

_Teslim: Cumartesi 24:00 PR · Pazar 20:30 takım demosu_

---

[← Dersler](README.md) · [Ders 5 →](ders-5.md)
