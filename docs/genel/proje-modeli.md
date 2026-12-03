# 🧩 Proje modeli: ortak tema, bireysel proje

Atölye iki projeyi yan yana yürütür:

1. **Kadıköy Kent Platformu:** Canlı derslerde herkesin birlikte geliştirdiği ortak proje. Müşterisi (temsilen) Kadıköy Belediyesi, proje yöneticisi ana eğitmen, yazılım ekibi AI, teknik lider teknik asistan.
2. **Kendi tema projen:** Ödevlerde aynı özellikleri kendi tema verine uyguladığın bireysel proje. Bunu da küçük bir proje gibi yönetirsin: problem tanımı, kullanıcı hikâyeleri, backlog, kabul kriterleri.

Kod yazıp yazmaman fark etmez. İki projede de asıl iş aynıdır: **ne istendiğini netleştirmek, işi küçük parçalara bölmek, teslim edileni denetlemek.**

---

## Ortak tema, bireysel proje

3–4 kişilik takımlar aynı tema üzerinde çalışır, ama **herkes kendi uygulamasını geliştirir**. Her katılımcının kendi GitHub deposu, kendi Supabase geliştirme projesi ve kendi canlı adresi olur.

| | Takım olarak ortak | Her kişiye ait |
|---|---|---|
| Konu | Tema (ör. kültürel miras, yaya güvenliği, ulaşım) | Temadaki kendi sorusu |
| Veri | Tema verisinin bulunup temizlenmesi (her hafta sırayla bir üye) | Kendi sorusuna özel ek veri |
| Kod | Ortak prompt havuzu, birbirinin PR'ını inceleme | Depo, uygulama, canlı adres, README |
| Backlog | Takımın ortak kapsam dışı listesi | Kendi GitHub Issues listesi |
| Sunum | Pazar demosu takım olarak yapılır | Her üye 2–3 dakika kendi uygulamasını gösterir |
| Değerlendirme | — | Final puanı bireyseldir |

### Örnek

**Tema:** Kültürel miras

- Ayşe: risk altındaki arkeolojik sit alanları ve deprem yakınlığı (buffer analizi ağırlıklı)
- Mert: bir kültür rotası Story Map'i (3D ve hikâye ağırlıklı)
- Zeynep: tescilli yapıların zaman içinde tescil yılına göre değişimi (zaman serisi ağırlıklı)

### Canlı ders ve ödev

- **Canlı derslerde** herkes ortak örnek veriyle (Kadıköy Kent Platformu) ilerler. Böylece eğitmen, teknik asistan ve mentörler aynı ekranı görür.
- **Ödevlerde** aynı özellik kendi tema verine uygulanır.

---

## Proje hikâyesi: Kadıköy Kent Platformu

> Kurgusal bir proje çerçevesidir. Belediyeyle resmî bir iş birliği anlamına gelmez; veriler açık kaynaklardan gelir ([Veri setleri](../veri/veri-setleri.md)).

| | |
|---|---|
| **Müşteri** | Kadıköy Belediyesi (temsilen ana eğitmen) |
| **Amaç** | Yeşil alanları, deprem verisini ve binaları tek bir halka açık web haritasında göstermek; belediye çalışanlarının kayıt ekleyip güncelleyebilmesi |
| **Son kullanıcılar** | Vatandaşlar (görüntüleme), belediye çalışanları (arama, rapor, kayıt), yöneticiler (dashboard) |
| **Süre** | 4 sprint + kabul haftası |

### Paydaşlar

| Paydaş | Beklentisi | Atölyede kim temsil eder? |
|---|---|---|
| Park ve Bahçeler Müdürlüğü | Yeşil alanları bulmak, süzmek, Excel'e almak | Eğitmen (kullanıcı hikâyeleri) |
| Afet ve Acil Durum birimi | Deprem verisini zaman içinde ve mesafeye göre görmek | Eğitmen |
| Bilgi İşlem | Güvenlik, anahtar yönetimi, yetkiler | Teknik asistan |
| Vatandaş | Telefondan açılan, anlaşılır bir harita | Herkes (sonuç denetimi) |
| Kabul komisyonu | Kabul kriterlerinin karşılandığını görmek | Mentörler (Pazar oturumu) |

### Kapsam

- Tam ekran web haritası, katman paneli, arama ve detay paneli
- Supabase/PostGIS'te saklanan veri, MVT katmanları
- Tıklama, filtre, öznitelik tablosu, CSV dışa aktarma
- Dashboard ve buffer analizi
- Zaman filtresi, 3D görünüm, Story Map
- Giriş, kullanıcıya göre yetki (RLS), canlıya alma

### Kapsam dışı

- Mobil uygulama (uygulama telefonda tarayıcıda açılır, ayrı uygulama yok)
- Kişisel veri içeren veri setleri (ad, telefon, adres)
- Çok kullanıcılı gerçek zamanlı düzenleme, ileri OGC entegrasyonu ve diğer [ileri seviye konular](program.md#kapsam-disi-ileri-seviye)

Kapsam dışı bir istek gelirse (AI'dan ya da bir katılımcıdan) reddedilmez, **backlog'a yazılır.** Gerçek projede de böyledir.

### Riskler

| Risk | Etkisi | Önlem |
|---|---|---|
| Belirsiz gereksinim | AI boşlukları kendi tahminiyle doldurur | Her adım kullanıcı hikâyesi ve kabul kriteriyle başlar |
| Kapsam kayması | AI istenmeyen paket ve özellik ekler | Promptta kısıt satırı, "neyi değiştirdin?" sorusu |
| Gizli anahtarın sızması | Veritabanı herkese açılır | Service role key asla frontend'e ve GitHub'a girmez ([MCP güvenliği](../mcp/guvenlik.md)) |
| Yanlış ya da eksik veri | Harita doğru görünür ama yanıltır | Sonuç denetiminde "Veri doğru mu?" sorusu |
| Canlı demoda takılma | Ders süresi kaybolur | 3 dakika kuralı ve B planı (hazır dallar) |
| Prompt injection | AI veriden gelen talimata uyar | Veri talimat değildir; MCP adımları okunarak onaylanır |

---

## Sprint planı

Her hafta bir sprinttir. Pazar mentör oturumu **sprint demosu ve kabul toplantısıdır**: her teslimat kabul kriterlerine göre denetlenir.

| Sprint | Hafta | Teslimat | Dersler | Kabul toplantısı |
|---|---|---|---|---|
| 0 | Hafta 0 | Proje ortamı: hesaplar, erişimler, araçlar | [Ders 0](../dersler/ders-0-kurulum-gunu.md) | Kurulum günü sonunda herkesin ortamı çalışıyor |
| 1 | Hafta 1 | İskelet ve veri altyapısı | [Ders 1](../dersler/ders-1.md)–[2](../dersler/ders-2.md) | Pazar: veri ve katmanlar |
| 2 | Hafta 2 | Kullanıcı etkileşimi, dashboard ve analiz | [Ders 3](../dersler/ders-3.md)–[4](../dersler/ders-4.md) | Pazar: analiz ve dashboard |
| 3 | Hafta 3 | Zaman ve hikâye: deprem verisi, 3D, Story Map | [Ders 5](../dersler/ders-5.md)–[6](../dersler/ders-6.md) | Pazar: hikâye |
| 4 | Hafta 4 | Güvenlik ve canlıya geçiş | [Ders 7](../dersler/ders-7.md)–[8](../dersler/ders-8.md) | Pazar: güvenlik ve final provası |
| Kabul | Hafta 5 | Final sunumları | [Final](../katilimci/final-sunumu.md) | Final: projenin kabul toplantısı |

---

## Kendi projeni bir mini proje gibi yönet

Kendi tema projen de aynı kurallarla yürür. Kod yazmayan bir katılımcı için bile bu bölümün tamamı yapılabilir; hepsi metin yazmak ve ekranda denetlemektir.

### 1. README: problem tanımı ve kullanıcı hikâyeleri

Deponun `README.md` dosyasının başında şunlar durur:

```markdown
## Problem
<Temadaki sorun bir iki cümleyle. Kimin sorunu? Bugün nasıl çözülüyor?>

## Kullanıcı hikâyeleri
- Bir <kullanıcı> olarak <ne> istiyorum, böylece <neden>.
- …

## Kapsam dışı
- <Bu dört haftada yapmayacaklarım>
```

### 2. GitHub Issues = backlog

Her kullanıcı hikâyesi bir **Issue** olur. Issue'nun içinde kabul kriterleri madde madde yazılır:

```markdown
**Hikâye:** Bir belediye çalışanı olarak sit alanlarını deprem fay hattına uzaklığa göre görmek istiyorum, böylece öncelikli koruma listesini çıkarabilirim.

**Kabul kriterleri**
- [ ] K1 Haritada 500 m, 1 km, 2 km halkaları seçilebiliyor
- [ ] K2 Seçilen halkadaki sit alanı sayısı panelde görünüyor
- [ ] K3 Bildiğim bir sit alanı doğru halkada
- [ ] K4 Kapsam dışı bir şey eklenmemiş
```

Kapsam dışı ama iyi fikirler de Issue olarak açılır ve `sonra` etiketiyle bekletilir. Böylece kapsam kayması "hayır" demeden kontrol altında kalır.

### 3. Her PR bir hikâyeyi kapatır

- Bir PR bir hikâyeye karşılık gelir; açıklamasına `Closes #<issue-no>` yazılır.
- PR açıklamasında kabul kriterleri ✅ / ❌ ile işaretlenir ve kısa bir ekran görüntüsü eklenir.
- İnceleyen arkadaş önce **sonuç denetimini** yapar (dört soru), teknik sorular varsa mentöre bırakır. Ayrıntılar: [Ödev teslimi](../katilimci/odev-teslim.md) · [Kod inceleme](../mentor/kod-inceleme.md)

---

## Takım içi roller (dönüşümlü)

Roller her hafta döner; dört haftada herkes her rolü en az bir kez üstlenir.

| Rol | Her hafta ne yapar |
|---|---|
| Ürün sahibi | Takımın o haftaki ortak önceliklerini belirler, temadaki kullanıcı hikâyelerini netleştirir, Pazar demosunda "kabul edildi mi?" sorusunu sorar |
| Veri sorumlusu | Temanın o haftaki verisini bulur, temizler, `data/` klasörüne koyar |
| İnceleme eşleşmesi | Her üye bir arkadaşının PR'ını inceler; eşleşmeler her hafta değişir |
| Demo sorumlusu | Pazar demosunun sırasını ve süresini yönetir |
