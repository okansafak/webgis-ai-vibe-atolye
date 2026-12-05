# Ders 3 · Etkileşim, filtre ve öznitelik tablosu

> Hafta 2 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 3](../videolar/README.md) · Sunum: [ders-3.html](../sunumlar/ders-3.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 2, ilk gün

Kadıköy Kent Platformu'nun ilk sprinti kapandı: harita açılıyor, veri Supabase'den geliyor. Belediyeden gelen ilk geri bildirim net: *"Haritada noktaları görüyoruz ama üzerlerine tıklayınca hiçbir şey olmuyor."*

Sprint 2 **kullanıcı etkileşimi** sprinti. Bugün kullanıcının veriyle konuşmasını sağlıyoruz: tıklamak, aramak, filtrelemek ve aynı veriyi tablo olarak görüp Excel'e almak.

## 🎯 Çıkış kriteri

**Tıkla, ara, filtrele; tablo ve harita aynı seçimi paylaşıyor.**

Popup ve detay paneli, hover vurgusu, kategori filtresi, sıralanabilir tablo ve Excel'de doğru açılan CSV.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir park ve bahçeler müdürlüğü çalışanı olarak**, haritada bir yeşil alana tıklayıp bilgilerini görmek, adına göre aramak, kategoriye göre süzmek ve aynı listeyi tablo olarak Excel'e alabilmek istiyorum, **böylece** vatandaş taleplerine ve aylık raporlara haritayla tablo arasında gidip gelmeden cevap verebilirim.

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Bir nesneye tıklayınca ad ve kategori popup'ta görünüyor | Bildiğin bir parka tıkla: adı doğru mu? |
| K2 | Tıklanan nesnenin tüm bilgileri sağdaki detay panelinde | Panel doluyor, alanlar boş değil |
| K3 | Fareyle üzerine gelince nesne vurgulanıyor, imleç el oluyor | Fareyi noktaların üzerinde gezdir |
| K4 | Arama kutusu ada göre süzüyor, Türkçe harflerde şaşırmıyor | Bir adı küçük ve büyük harfle (ör. "çamlık" / "ÇAMLIK") ara, sonuç aynı |
| K5 | Kategori kutuları haritayı ve tabloyu birlikte süzüyor | Bir kategoriyi kapat: haritadan da tablodan da kayboluyor |
| K6 | Tablo açılıp kapanıyor, sütun başlığıyla sıralanıyor, sayfa sayfa geliyor | Başlığa tıkla, sıra değişiyor; sayfa başına 50 satır |
| K7 | Tablo ve harita aynı seçimi paylaşıyor | Tabloda satıra tıkla, harita oraya uçuyor; haritada tıkla, satır vurgulanıyor |
| K8 | CSV Excel'de doğru açılıyor | İndir, Excel'de aç: ğ, ş, ı, İ, ö, ü, ç bozulmamış; satır sayısı filtreyle aynı |

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–07 | Slayt | Hafta 1'den örnekler | Takımların kullanıcı hikâyelerinden ikisini gösterir | Hafta 1'den kalan kurulum ve veri sorunlarını not eder |
| 07–12 | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 12–18 | Slayt | Paket 3 özeti | Dört fikri anlatır | — |
| 18–35 | Canlı | Click, hover, popup | Hikâyeyi ve kriterleri okur, Adım 1 promptunu çalıştırır, planı sesli okur, K1–K3'ü denetletir | Konsolu izler, popup'ın nasıl yazıldığına bakar |
| 35–50 | Canlı | Arama ve filtre | Adım 2'yi çalıştırır, Türkçe harfle arama yaptırır (K4, K5) | Filtre ifadesi hatalarını çözer |
| 50–70 | Canlı | Öznitelik tablosu | "Tablo ve harita aynı şeyi mi gösteriyor?" sorusunu sordurur (K6, K7) | Supabase sorgusunu ve seçim mantığını izler |
| 70–80 | Canlı | CSV dışa aktarma | Katılımcılara dosyayı Excel'de açtırır (K8) | Bozuk karakter çıkanlara yardım eder |
| 80–90 | Slayt | Perşembe'ye hazırlık | K1–K8 için ✅ / ❌ sayımını yapar, ödevi anlatır | Takılanların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Tablo teslim edildi'"
    **Proje:** Bir büyükşehir belediyesi için envanter yönetim uygulaması (2010'ların sonu).
    **Ne isteniyordu?** Şartnamede "Öznitelik tablosu Excel'e aktarılabilmelidir" yazıyordu.
    **Ne oldu?** Kabul toplantısında düğmeye basıldı, dosya indi, madde onaylandı. Bir hafta sonra müdürlükten telefon geldi: Excel'de açılan dosyada "Şişli", "Üsküdar", "Ağaç" gibi bütün Türkçe karakterler anlamsız işaretlere dönmüştü. Kabul testini son kullanıcı değil, yüklenici ekip kendi bilgisayarında yapmıştı. Düzeltme yeni bir sürüm ve ek bir kabul turu demekti.
    **Ders:** "Dışa aktarılabilir" yetmez; kabul kriterine **"Excel'de Türkçe karakterlerle doğru açılıyor"** yazılır ve son kullanıcının bilgisayarında denenir. Bugünkü K8 ve Adım 4'teki "UTF-8 BOM" satırı tam bu yüzden var.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **Harita ve tablo aynı seçimi paylaşır:** Seçili nesne tek bir yerde tutulur, harita da tablo da oradan okur. Böylece ikisi asla farklı şey göstermez *(teknik adı: tek seçim state'i, harita ve tablo aynı id'yi okur)*.
- **Veriden gelen metin kod gibi çalışmamalı:** Popup'a yazılan metin veritabanından gelir; içine kötü niyetli bir kod gizlenmişse çalışmamalıdır *(teknik not, ileri seviye için: setHTML değil setText)*.
- **Hover = feature-state** *(teknik not, ileri seviye için)*: Katmanı yeniden çizmeden tek nesneyi vurgula.
- **Filtre ifadeleri** *(teknik not, ileri seviye için)*: Bir operatör ve argümanları: match, in, all.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Click, hover, popup | Popup setText ile, detay paneli dolu | 18–35 dk |
| 2 | Arama ve filtre | setFilter + 300 ms debounce | 35–50 dk |
| 3 | Öznitelik tablosu | Sayfalı, sıralanabilir, flyTo ile senkron | 50–70 dk |
| 4 | CSV | UTF-8 BOM ile Türkçe karakterler doğru | 70–80 dk |

## 🧾 Ana prompt · Adım 1

Promptun her satırının hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir.

```text
locations katmanına etkileşim ekle:
- Tıklayınca ad ve kategoriyi gösteren bir popup aç.                        ← K1
  İçeriği setHTML ile DEĞİL, setText ya da React bileşeniyle yaz.
- Tıklanan nesnenin tüm alanlarını sağdaki detay panelinde göster.           ← K2
- Hover'da nesneyi feature-state ile vurgula; imleci pointer yap.            ← K3
- Olay dinleyicilerini bileşen kapanınca kaldır.
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır. İşaretsiz satırlar teknik asistanın deneyimiyle eklenmiş **önleyici gereksinimlerdir** (güvenlik ve bellek sızıntısı).

**Planı onaylamadan önce sor:** Altın kural geçerli: promptun sonuna *"Şimdilik KOD YAZMA, önce planı açıkla"* ekleyip önce planı isteyin. Plan K1–K3'ü karşılıyor mu? Hangi dosyalara dokunacak? Kapsam dışı bir şey (yeni paket, veritabanı değişikliği, düzenleme formu) var mı? Varsa AI'a "bunu plandan çıkar" deyin.

> Tartışma: filtre haritada mı, veritabanında mı yapılmalı? Az veride harita, büyük veride MVT fonksiyonu.

### Adım 2 · Arama ve filtre

```text
Üstteki arama kutusu ada göre, katman panelindeki kutular kategoriye göre filtrelesin.   ← K4, K5
Filtreyi MapLibre ifadesi olarak kur ve setFilter ile uygula ('match' ve 'in' kullan).
Arama için yazım bitene kadar 300 ms bekle (debounce). Türkçe büyük/küçük harf farkını göz önünde tut.   ← K4
```

### Adım 3 · Öznitelik tablosu

```text
Haritanın altına açılır kapanır bir öznitelik tablosu ekle. Veriyi Supabase'den sayfalı (50 satır) çek.   ← K6
Sütun başlığına tıklayınca sıralasın. Haritadaki filtre tabloya da uygulansın.                          ← K6, K5
Seçili nesnenin id'sini tek bir state'te tut: tabloda satıra tıklayınca harita flyTo ile oraya gitsin,   ← K7
haritada tıklayınca tablodaki satır vurgulansın.
```

**Planı onaylamadan önce sor:** Tablo veriyi nereden alıyor, haritayla aynı kaynaktan mı? Filtre tabloya nasıl ulaşıyor? Plan veritabanında bir şeyi değiştirmeyi öneriyorsa (yeni tablo, yeni sütun) durun: bu adımda veritabanına yazılmaz.

### Adım 4 · CSV

```text
Filtrelenmiş tablo verisini CSV olarak indiren bir düğme ekle.            ← K8
Excel'de Türkçe karakterlerin bozulmaması için dosyanın başına UTF-8 BOM ekle.   ← K8
```

### Değişikliği denetle

```text
Bu adımda hangi dosyaları oluşturdun ya da değiştirdin? Her birini tek cümleyle açıkla.
İstemediğim bir paket ya da özellik ekledin mi?
```

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana bakarak:

- [ ] **K1** Bildiğin bir parka tıkla: popup'taki ad ve kategori doğru mu, park haritada doğru yerde mi?
- [ ] **K2** Detay paneli doluyor, alanlar anlamlı (boş ya da "undefined" yok)
- [ ] **K3** Fareyle gezince nesne vurgulanıyor, imleç el oluyor
- [ ] **K4** Aynı adı küçük ve büyük harfle ara: sonuç aynı; aramaya yazarken harita titremiyor
- [ ] **K5** Bir kategoriyi kapat: haritadaki nokta sayısı da tablodaki satır sayısı da azalıyor. **Sayılar filtreyle değişmiyorsa** kriter karşılanmadı
- [ ] **K6** Sütun başlığına tıkla, sıra değişiyor; sayfalar arasında geçiş çalışıyor
- [ ] **K7** Tablodan bir satıra tıkla, harita oraya uçuyor; haritada başka bir noktaya tıkla, tabloda o satır vurgulanıyor
- [ ] **K8** CSV'yi Excel'de aç: Türkçe karakterler doğru, satır sayısı ekrandaki filtreyle aynı
- [ ] AI'ın "neyi değiştirdin" cevabında kapsam dışı bir şey yok

✅ **Kontrol noktası:** Tablodan bir satıra tıklayınca harita o parka uçuyor mu? ✅ / ❌

## 🔍 Teknik kontrol · teknik asistan

- [ ] Popup içeriği setText, textContent'li DOM düğümü (setDOMContent) ya da React bileşeniyle mi yazılıyor? (setHTML / innerHTML yok)
- [ ] Olay dinleyicileri temizleniyor mu?
- [ ] Seçim tek bir state'te mi tutuluyor?
- [ ] Arama her tuşta sorgu atıyor mu?

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki dört adımı kendi deponda tamamla | K1–K8 karşılandı, CSV Excel'de doğru açılıyor |
| **İleri** | Katman panelindeki her kategori kutusunun yanında o kategorideki nesne sayısını göstermek için önce kullanıcı hikâyesini ve kabul kriterlerini yaz, sonra promptu ondan üret | Hikâye + kriterler `prompts.md` dosyasında; sayılar arama ve filtreyle birlikte değişiyor, tablodaki satır sayısıyla tutarlı |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| Hover vurgusu çalışmıyor | MVT'de feature id yok | Kaynağa promoteId: 'id' ekle (id uuid) | Asistan |
| Popup'ta `<b>` etiketi görünüyor | setText kullanılıyor (doğru) | Biçim için React bileşeni | Asistan |
| Filtre sonrası harita boş | İfade sözdizimi hatalı | Konsoldaki hatayı AI'a aynen ver | Asistan |
| Her tuşta yeni sorgu | Debounce yok | 300 ms debounce | Asistan |
| Kategori kapatılınca haritada nokta azalıyor ama tablodaki satır sayısı değişmiyor | Filtre tabloya uygulanmamış | AI'a "Haritadaki filtre tabloya da uygulansın" satırını hatayla birlikte tekrar verin | Eğitmen fark eder, asistan çözer |
| CSV Excel'de açılınca ş, ğ, İ yerine garip işaretler | Dosyanın başında UTF-8 BOM yok | AI'a Adım 4'ün ikinci satırını tekrar verin | Eğitmen fark eder, asistan çözer |
| CSV Excel'de tek sütunda açılıyor | Türkçe Windows'ta Excel sütun ayracı olarak `;` bekler (virgül ondalık işaretidir) | AI'a "Ayraç olarak noktalı virgül kullan; dosyaya `sep=;` satırı ekleme (BOM'u bozar)" deyin | Asistan |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-3-step-K`; dersin sonu `lesson-3-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Paket 4 videolarını izle**

1. Dashboard ve Turf.js videolarını izle
2. Kendi temanda hangi üç sayının sorunu özetlediğini düşün
3. Bugünkü adımları commit et

_Perşembe 20:30 · Ders 4: Dashboard ve buffer analizi_

---

[← Dersler](README.md) · [Ders 4 →](ders-4.md)
