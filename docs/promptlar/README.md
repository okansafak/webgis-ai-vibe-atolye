# 🧾 Prompt kütüphanesi

> Atölyede kullanılan ana promptlar. Katılımcıların işe yarayan promptları prompt küratörü tarafından buraya eklenir.
> Kod yazmayan katılımcılar için de yazılmıştır: bu sayfadaki her prompt, bir proje yöneticisinin zaten yazdığı türden bir belgedir.

## Prompt = gereksinim belgesi

İyi bir promptun beş parçası, proje yönetiminde zaten yazdığınız belgelerin karşılığıdır. Ayrıntılar: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

| Promptun parçası | Proje dilinde | Örnek |
|---|---|---|
| **Rol** | Kime iş veriyoruz? | "Sen deneyimli bir Web GIS yazılım mimarısın." |
| **Bağlam** | Proje tanımı, mevcut durum | "Kadıköy Belediyesi için kent platformu. React + Vite + MapLibre; harita bileşeni `src/components/MapView.tsx`." |
| **Gereksinimler** | Kapsam, kullanıcı hikâyesi, kabul kriterleri | Numaralı liste; her madde bir kabul kriterine bağlı (`← K1`) |
| **Kısıtlar** | Kapsam dışı, standartlar, riskler | "Tek dosyada toplama. Service role key kullanma. Mevcut kaynakları yeniden oluşturma." |
| **Çıktı biçimi ve sıra** | Teslimat ve onay adımı | "Önce planı açıkla, kod yazma." / "Migration olarak hazırla, uygulamadan önce göster." |

> **Altın kural:** Önce plan, sonra kod. Plan onaylanmadan, plan da kabul kriterleriyle karşılaştırılmadan kod yazdırılmaz.

## Kullanıcı hikâyesinden prompta

Önce hikâye ve kabul kriterleri yazılır, prompt onlardan üretilir. Her gereksinim satırının sonuna hangi kritere hizmet ettiği yazılır; böylece sonuç denetiminde neyi kontrol edeceğiniz baştan bellidir.

### Şablon

```text
KULLANICI HİKÂYESİ (prompta yapıştırmadan önce kendin için):
Bir <kullanıcı> olarak <ne> istiyorum, böylece <neden>.
K1 <ekranda kontrol edilebilir koşul>
K2 …
Kn Kapsam dışı bir şey eklenmemiş

ROL:
Sen deneyimli bir <uzmanlık> uzmanısın.
BAĞLAM:
<Proje, mevcut durum, ilgili dosyalar ve tablolar>
GEREKSİNİMLER:
1. <…>                                   ← K1
2. <…>                                   ← K2
KISITLAR:
<Kapsam dışı olanlar, dokunulmayacak dosyalar, güvenlik kuralları>   ← Kn
ÇIKTI:
Şimdilik KOD YAZMA. Önce planı ve değiştireceğin dosyaları listele;
her adımın hangi gereksinime karşılık geldiğini yaz.
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

### Örnek: "Konumumu göster" düğmesi

**Kullanıcı hikâyesi**

> **Bir vatandaş olarak**, platformu telefonumdan açtığımda haritada nerede olduğumu görmek istiyorum, **böylece** çevremdeki yeşil alanları kendi konumuma göre bulabilirim.

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Haritada zoom düğmelerinin yakınında bir konum düğmesi var | Ekrana bak |
| K2 | Düğmeye basınca tarayıcı izin ister; izin verilirse harita konuma gider ve konum işaretlenir | Düğmeye bas, izin ver: işaret bulunduğun yerde mi? |
| K3 | İzin verilmezse anlaşılır bir Türkçe mesaj çıkar, harita bozulmaz | İzni reddet: harita çalışmaya devam ediyor |
| K4 | Telefon genişliğinde düğme başka bir paneli kapatmıyor | Tarayıcıyı daralt |
| K5 | Konum hiçbir yere kaydedilmiyor, kapsam dışı bir şey eklenmemiş | AI'ın "neyi değiştirdin" cevabında veritabanı ya da yeni paket yok |

**Prompt**

```text
ROL:
Sen deneyimli bir Web GIS ön yüz geliştiricisisin.
BAĞLAM:
Kadıköy Kent Platformu. React + Vite + TypeScript + MapLibre GL JS.
Harita bileşeni src/components/MapView.tsx.
GEREKSİNİMLER:
1. Zoom düğmelerinin altına MapLibre'nin kendi konum düğmesini ekle              ← K1
2. İzin verilince harita kullanıcının konumuna gitsin ve konumu işaretlesin       ← K2
3. İzin reddedilir ya da konum bulunamazsa kısa bir Türkçe uyarı göster           ← K3
4. Dar ekranda düğme panellerin üstüne binmesin                                   ← K4
KISITLAR:
Yeni paket kurma. Konumu veritabanına, localStorage'a ya da loglara yazma.        ← K5
Sadece MapView.tsx ve gerekiyorsa tek bir yeni bileşen dosyası.                   ← K5
ÇIKTI:
Şimdilik KOD YAZMA. Önce planı ve değiştireceğin dosyaları listele;
her adımın hangi gereksinime karşılık geldiğini yaz.
```

> K5 bir **sahadan ders**tir: konum kişisel veridir. Gerçek projelerde "konumu saklama" satırı şartnameye yazılmazsa sonradan KVKK sorusu olarak geri döner.

**Sonra:** Planı aşağıdaki "planı kabul kriterleriyle karşılaştır" kalıbıyla denetleyin, onaylayın, kodu ürettirin ve K1–K5'i ekranda tek tek işaretleyin.

## Ana promptlar

| # | Prompt | Ders |
|---|---|---|
| 1a / 1b | Önce plan, sonra proje iskeleti | [Ders 1](../dersler/ders-1.md) |
| 2 | MVT fonksiyonu (MCP) | [Ders 2](../dersler/ders-2.md) |
| 3 | Katman paneli | [Ders 2](../dersler/ders-2.md) |
| — | Etkileşim, filtre, öznitelik tablosu | [Ders 3](../dersler/ders-3.md) |
| 4 | İstatistik fonksiyonları ve dashboard (MCP) | [Ders 4](../dersler/ders-4.md) |
| 5 | Buffer analizi | [Ders 4](../dersler/ders-4.md) |
| 6 | Zaman animasyonu | [Ders 5](../dersler/ders-5.md) |
| 7 | Story Map | [Ders 6](../dersler/ders-6.md) |
| 8 | Auth ve RLS (MCP) | [Ders 7](../dersler/ders-7.md) |
| 9a | Deploy öncesi kontrol | [Ders 8](../dersler/ders-8.md) |

Promptların tam metni, kullanıcı hikâyesi ve kabul kriterleriyle birlikte ilgili ders sayfasındadır.

## Her işte işe yarayan kalıplar

```text
Şimdilik KOD YAZMA. Önce planı ve değiştireceğin dosyaları listele.
```

```text
Bu hatayı alıyorum: <hatanın tam metni>
Ne yaptım: <adım>
Ne bekliyordum: <beklenen>
Sadece hatanın nedenini açıkla ve en küçük düzeltmeyi öner.
```

```text
Supabase MCP araçlarını kullan. Migration olarak hazırla ve UYGULAMADAN ÖNCE SQL'i göster.
```

```text
Bu dosyadaki değişikliği açıkla: neyi, neden değiştirdin? Başka dosyaya dokundun mu?
```

```text
Kod değiştirmeden bu depoyu güvenlik açısından tara: gizli anahtar, SECURITY DEFINER,
RLS'i olmayan tablo, setHTML ile basılan kullanıcı verisi.
```

## Kod okumadan denetim kalıpları

Kod bilmeyenler için yazıldı. Hepsi [sonuç denetiminin dört sorusuna](../egitmen/kod-bilmeyen-egitmen.md#kod-okumadan-denetim-dort-soru) hizmet eder ve hiçbiri kod değiştirtmez.

**Planı kabul kriterleriyle karşılaştır** *(plan onayından önce)*

```text
Kod yazma. Planını şu kabul kriterleriyle tek tek karşılaştır:
<K1 … Kn>
Her kriter için: planın hangi adımı karşılıyor? Karşılanmayan kriter var mı?
Planda kriterlerde olmayan bir şey (yeni paket, ekran, tablo) var mı? Varsa ayrıca listele.
```

**Neyi değiştirdin?** *(her adımın sonunda)*

```text
Bu adımda hangi dosyaları oluşturdun, değiştirdin ya da sildin? Her birini tek cümleyle açıkla.
İstemediğim bir paket, özellik ya da ayar ekledin mi? Bir şeyi kaldırdın mı?
```

**Kodu bana proje yöneticisi diliyle açıkla**

```text
Bu kodu, yazılım bilmeyen bir CBS proje yöneticisine anlatır gibi açıkla:
- Kullanıcı ekranda ne görür, ne yapabilir?
- Veri nereden geliyor, nereye yazılıyor?
- Hangi kabul kriterini karşılıyor?
- Riskli ya da sonradan sorun çıkarabilecek bir nokta var mı?
Teknik terim kullanırsan yanına parantez içinde tek cümlelik açıklama ekle.
```

**Bu SQL neyi değiştiriyor, geri alınabilir mi?** *(MCP ile SQL onaylamadan önce)*

```text
Bu SQL'i çalıştırmadan önce açıkla:
1. Hangi tabloları, fonksiyonları ya da kuralları oluşturuyor, değiştiriyor ya da siliyor?
2. Var olan veri silinir ya da değişir mi? Kaç satır etkilenir?
3. Geri alınabilir mi? Geri almak için ne gerekir? (Geri alma SQL'ini de göster, çalıştırma.)
4. Güvenliği etkiliyor mu? (RLS, SECURITY DEFINER, yetkiler)
```

> Cevapta `DROP`, `DELETE`, `SECURITY DEFINER` ya da "geri alınamaz" geçiyorsa onaylamadan önce teknik asistana sorun. Bkz. [Kod bilmeyen eğitmen için: kırmızı bayraklar](../egitmen/kod-bilmeyen-egitmen.md).

**Sonuç denetimini benimle yap**

```text
Kod yazma. Şu kabul kriterlerini ekranda nasıl kontrol edeceğimi adım adım söyle:
<K1 … Kn>
Her kriter için: nereye tıklamalıyım, ne görmeliyim, hangi sonuç ❌ sayılır?
```

## Katkı

Katılımcı promptları şu biçimde eklenir:

````markdown
### <Kısa başlık>
- **Ders / hafta:** …
- **Ne için:** …
- **Kullanıcı hikâyesi (isteğe bağlı):** Bir … olarak … istiyorum, böylece … · K1 … K2 …
- **Ekleyen:** @kullanici-adi
```text
<prompt>
```
- **Neden işe yaradı:** …
````
