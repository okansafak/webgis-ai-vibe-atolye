# Ders 2 · Supabase, MCP ve MVT katmanı

> Hafta 1 · Perşembe · 20:30–22:00 · Video ön hazırlık: [Paket 2](../videolar/README.md) · Sunum: [ders-2.html](../sunumlar/ders-2.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 1, ikinci gün

Kadıköy Belediyesi Kent Platformu'nun iskeleti Salı günü teslim edildi: harita açılıyor, paneller yerinde. Ama haritada henüz belediyenin verisi yok.

Bugün projenin **veri altyapısı** kuruluyor: bir veritabanı, AI'a veritabanı üzerinde çalışabileceği araçların verilmesi (MCP) ve haritaya gelen ilk veri katmanı. Gerçek projelerde bu, "veri envanteri ve veritabanı tasarımı" toplantısının karşılığıdır.

## 🎯 Çıkış kriteri

**Veritabanından gelen katman haritanda, panelden açılıp kapanıyor.**

locations ve events tabloları dolu, MVT fonksiyonu test edildi, her şema değişikliği migration olarak depoda.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir belediye çalışanı olarak**, Kadıköy'deki noktaların veritabanından gelip haritada ayrı bir katman olarak görünmesini ve bu katmanı panelden açıp kapatabilmeyi istiyorum, **böylece** veri güncellendiğinde haritayı yeniden yaptırmak zorunda kalmam.

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | locations ve events tabloları oluşturuldu | Supabase panelinde Table Editor'da iki tablo görünüyor |
| K2 | Tablolar dolu | AI'ın sayım cevabında kayıt sayıları sıfırdan büyük; Table Editor'da satırlar var |
| K3 | Koordinat sistemi doğru: SRID 4326 | AI'ın kontrol cevabında SRID 4326 yazıyor; bildiğiniz bir yer haritada doğru konumda |
| K4 | MVT fonksiyonu çalışıyor | z=13, x=4756, y=3071 testi sıfırdan büyük; haritada Kadıköy merkezi (Moda, Caferağa) noktaları görünüyor |
| K5 | Katman haritada | Kadıköy'de kategoriye göre renklendirilmiş noktalar görünüyor |
| K6 | Katman panelden yönetiliyor | Kutucukla açılıp kapanıyor, kaydırıcıyla saydamlaşıyor |
| K7 | Her şema değişikliği depoda | GitHub'da `supabase/migrations` klasöründe dosyalar var |
| K8 | Gizli anahtar sızmadı | AI service role key istemedi; GitHub'da `.env` dosyası görünmüyor |

## 🧰 Hazırlık

Kurulum gününde herkesin Supabase geliştirme projesi açılmış ve MCP bağlantısı test edilmiş olmalı ([MCP kurulumu](../mcp/kurulum.md)). Starter deposunda `data/seed.sql` hazırdır.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–05 | Slayt | Bugünün mimarisi | Sprint 1'in ikinci gününü ve veri altyapısını anlatır | MCP bağlantısı çalışmayanları alt odaya alır |
| 05–10 | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 10–15 | Slayt | Paket 2 özeti | Dört fikri anlatır | — |
| 15–35 | Canlı | Gereksinim → MCP ile tablolar ve veri | Hikâyeyi ve kriterleri okur, Adım 1 promptunu çalıştırır, SQL'i onaylamadan önce onay sorularını sesli okur | SQL'de teknik sorun varsa not geçer |
| 35–60 | Canlı | MVT fonksiyonu ve harita | Prompt 2'yi çalıştırır, onay sorularını okur, katılımcıları ✅ / ❌ için yönlendirir | Konsolu ve ağ isteklerini izler, hataları çözer |
| 60–75 | Canlı | Katman paneli | Prompt 3'ü çalıştırır, "AI neyi değiştirdi?" sorusunu sordurur | Commit adımını gösterir |
| 75–85 | Canlı | **Sonuç denetimi** ve güvenlik incelemesi | Kabul kriterlerini tek tek kontrol ettirir | Teknik kontrol listesine bakar |
| 85–90 | Slayt | Hafta 1 ödevi | Ödevi anlatır | Takılanların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Koordinatlar zaten dosyada var'"
    **Proje:** Bir ilçe belediyesi için altyapı ve imar görüntüleyicisi (2010'ların sonu).
    **Ne isteniyordu?** Kurumun elindeki hat ve parsel verisinin yeni web haritasına aktarılması. Şartnamede koordinat sisteminden hiç söz edilmiyordu.
    **Ne oldu?** Veri eski bir yerel projeksiyondaydı, ama dosyadaki tanım eksikti ve WGS84 sanılarak yüklendi. Katmanlar altlık haritaya göre 100–200 metre kaymış göründü. İlk fark eden saha ekibi oldu; veri yeniden dönüştürüldü, iki hafta kaybedildi.
    **Ders:** Koordinat sistemi (SRID) bir gereksinimdir, şartnameye yazılır. Bugünkü promptta `geometry(Point, 4326)` satırı ve "SRID'i kontrol et" adımı tam bu yüzden var. MCP'nin önerdiği SQL'i onaylamadan önce geometri tipine ve SRID'e bakın, sonra bildiğiniz bir yerin haritada doğru konumda olduğunu doğrulayın.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **4326 sakla, 3857'de göster** — Veritabanında derece, haritada Web Mercator. Veri tek bir koordinat sisteminde saklanır, ekranda gösterim için dönüştürülür.
- **Anon key ve service role key** — Anon key tarayıcıya gider. Service role key asla. Biri misafir kartı, diğeri bütün kapıları açan ana anahtar.
- **z/x/y** — Harita sadece ekranda gördüğü kareleri ister. Bütün veri bir kerede inmez; bu yüzden veri büyüse de harita hızlı kalır.
- **SECURITY INVOKER** *(teknik not, ileri seviye için)* — Tablo kuralları fonksiyonun içinde de geçerli kalır. Fonksiyon, onu çağıranın yetkisiyle çalışır; kimse fonksiyon üzerinden yetkisi olmayan veriye ulaşamaz.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | MCP ile tablolar | PostGIS + iki tablo + GIST indeksi; SQL'i oku, onay sorularıyla denetle, onayla | 15–25 dk |
| 2 | Veri | seed.sql'i çalıştır, kayıtları say | 25–35 dk |
| 3 | MVT fonksiyonu | Migration + z=13, x=4756, y=3071 testi (Kadıköy merkezi) | 35–45 dk |
| 4 | Haritaya bağla | addProtocol + Accept: application/json; hex yanıtı ArrayBuffer'a çevir | 45–60 dk |
| 5 | Katman paneli | Görünürlük ve opaklık | 60–75 dk |

## 🧾 Ana prompt · Prompt 2 · MCP

Bu prompt Adım 3'te çalıştırılır. Promptun her bölümünün hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir.

```text
ROL:
PostgreSQL ve PostGIS uzmanı backend geliştiricisisin. Supabase MCP araçlarını kullan.
BAĞLAM:
Kadıköy Belediyesi için halka açık bir kent platformu. Supabase geliştirme projesi.
İSTEK:
locations için MVT üreten bir fonksiyon yaz:                                  ← K4
- z, x, y integer · dönüş tipi bytea
- ST_TileEnvelope, ST_AsMVTGeom (3857), ST_AsMVT · katman adı 'locations'
- id, name, category taşı (id uuid olduğu için feature id parametresini kullanma; haritada promoteId: 'id' ile eşleşecek)
- SECURITY INVOKER ve STABLE                                                  ← K8
- anon ve authenticated rollerine EXECUTE izni ver (GRANT)                     ← K5
SIRA:
Migration olarak hazırla, UYGULAMADAN ÖNCE GÖSTER.                            ← K7
Sonra z=13, x=4756, y=3071 için tile uzunluğunu test et.                      ← K4
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

> MCP sadece geliştirme projesine bağlı ve tek projeye kısıtlı. Otomatik onay kapalı.

**Planı onaylamadan önce sor** (eğitmen AI'ın gösterdiği SQL'e bakarak sesli okur, kod bilgisi gerekmez):

- `DROP` ya da `DELETE` var mı? Varsa onaylamayın, teknik asistana sorun.
- `SECURITY DEFINER` yazıyor mu? Yazmamalı; istediğimiz `SECURITY INVOKER`.
- Fonksiyon hangi tabloyu okuyor? Sadece `locations` mı?
- Migration olarak mı hazırlanmış, yoksa doğrudan mı uygulanmak isteniyor?

### Adım 1 · Tablolar (MCP)

```text
Supabase MCP araçlarını kullan.
Kadıköy Belediyesi kent platformunun geliştirme veritabanı üzerinde çalışıyoruz.
1. PostGIS eklentisini aç.                                                                          ← K1
2. locations tablosu: id uuid, name text, category text, description text, created_at timestamptz, geom geometry(Point, 4326).   ← K1, K3
3. events tablosu: id uuid, title text, category text, magnitude numeric, event_date timestamptz, description text, geom geometry(Point, 4326).   ← K1, K3
4. İki tablonun geom sütununa GIST indeksi ekle.
5. anon ve authenticated rollerine iki tabloda yalnızca SELECT izni ver (GRANT); yazma izni verme.     ← K5
Bunları tek bir migration olarak hazırla. UYGULAMADAN ÖNCE SQL'i bana göster.                      ← K7
```

**Planı onaylamadan önce sor** (eğitmen sesli okur):

- Hangi tablolar oluşturuluyor? Sadece `locations` ve `events` mi?
- `DROP`, `DELETE` ya da "tabloyu yeniden oluştur" var mı? Varsa durun.
- `SECURITY DEFINER` geçiyor mu? Geçmemeli.
- Geometri sütunu `geometry(Point, 4326)` mı? Tip **Point**, SRID **4326** olmalı. Başka bir sayı görürseniz onaylamayın.
- `GRANT` satırı yalnızca `select` mi veriyor? `insert`, `update`, `delete` ya da `all` görürseniz onaylamayın.

> **Neden GRANT?** Supabase'in yeni projelerinde tablolar ve fonksiyonlar API'ye **kendiliğinden açılmaz**; okuma izni açıkça verilir. İzin verilmezse harita boş kalır ve istekler `42501 permission denied` döner. Projede bu, "kim neyi görebilir" kararının yazılı hâlidir: Ders 2'de herkes okur, kimse yazamaz; yazma izinleri Ders 7'de giriş ve RLS ile birlikte gelir.

### Adım 2 · Veri (MCP)

```text
data/seed.sql dosyasını MCP ile çalıştır.                                                            ← K2
Sonra iki tablodaki kayıt sayısını ve geometri SRID'ini salt okunur bir sorguyla kontrol et.         ← K2, K3
```

> AI'ın cevabında iki sayıya bakın: kayıt sayıları sıfırdan büyük mü, SRID 4326 mı? Bu adımda yalnızca okuma yapılır; AI veri silmek ya da tablo değiştirmek isterse durun.

### Adım 4 · Haritaya bağla

```text
React + MapLibre uygulamamda Supabase'deki locations_mvt fonksiyonunu vektör katmanı olarak göster.
- maplibregl.addProtocol ile 'supabase-mvt://locations_mvt/{z}/{x}/{y}' biçiminde özel bir protokol tanımla.
- Tile'ı fetch ile /rest/v1/rpc/locations_mvt adresinden al; apikey başlığını ekle (Authorization yalnızca giriş yapmış kullanıcının JWT'siyle, Ders 7'de),
  'Accept: application/json' iste; dönen hex metnini (\x1a...) ArrayBuffer'a çevir; boş yanıtta boş karo döndür.
- URL ve anon key'i import.meta.env.VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY'den oku.
- Katmanı kategoriye göre renklendirilmiş circle katmanı olarak ekle.                               ← K5
Service role key KULLANMA.                                                                           ← K8
```

> **Neden `application/octet-stream` değil?** Supabase'in kullandığı PostgREST, `bytea` döndüren RPC'lerde `Accept: application/octet-stream` isteğini **406 / PGRST107** ile reddeder. Varsayılan JSON yanıtı `"\x1a2b..."` biçiminde bir hex metnidir. `Accept: application/json` isteyip bu metni ikiliye çevirmek en taşınabilir çözümdür. Sunucu tarafında `create domain "application/vnd.mapbox-vector-tile" as bytea` ile gerçek ikili yanıt da verilebilir. Hazır kod: `sablonlar/frontend/supabaseMvt.ts`.

> **Test karesi:** `z=13, x=4756, y=3071` Kadıköy merkezini kapsar. `y=3072` yalnızca güney sahilini (Fenerbahçe, Kalamış, Moda Sahili) döndürür; K4 yalnızca "sıfırdan büyük" olsaydı bu hata sessiz kalırdı.

### Adım 5 · Katman paneli (Prompt 3)

```text
Katman paneline locations katmanı için görünürlük kutusu ve opaklık kaydırıcısı ekle.               ← K6
React state değiştiğinde ayrı bir useEffect setLayoutProperty ve setPaintProperty ile haritayı güncellesin.
Harita kaynaklarını yeniden oluşturma.
```

### Değişikliği denetle

```text
Bu adımda hangi dosyaları oluşturdun ya da değiştirdin? Her birini tek cümleyle açıkla.
İstemediğim bir paket ya da özellik ekledin mi?
```

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana ve Supabase paneline bakarak:

- [ ] **K1** Table Editor'da locations ve events tabloları var
- [ ] **K2** Tablolarda kayıt var, sayılar mantıklı
- [ ] **K3** SRID 4326; bildiğiniz bir yer (ör. Moda, Kadıköy iskelesi çevresi) doğru konumda
- [ ] **K4** z=13, x=4756, y=3071 testi geçti; Kadıköy merkezi noktaları haritada
- [ ] **K5** Noktalar Kadıköy'de, kategoriye göre renkli
- [ ] **K6** Katman panelden açılıp kapanıyor, saydamlığı değişiyor
- [ ] **K7** GitHub'da `supabase/migrations` klasöründe dosyalar var
- [ ] **K8** AI service role key istemedi; GitHub'da `.env` görünmüyor

✅ **Kontrol noktası:** Kadıköy'deki yeşil alanları renkli noktalar olarak görenler ✅ yazsın.

## 🔍 Teknik kontrol · teknik asistan

- [ ] Fonksiyonda SECURITY INVOKER ve integer parametreler var mı?
- [ ] .env dosyası .gitignore'da mı?
- [ ] Kodda service role key geçiyor mu?
- [ ] supabase/migrations klasöründe MCP'nin uyguladığı dosyalar var mı?

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki adımları kendi deponda tamamla | K1–K8 karşılandı |
| **İleri** | events tablosunu haritaya ikinci katman olarak getirmeden önce kullanıcı hikâyesini ve kabul kriterlerini (SRID ve geometri tipi dahil) yaz, sonra Prompt 2 ve Adım 4'ü bu hikâyeden events için uyarla | Hikâye + kriterler `prompts.md` dosyasında, events katmanı haritada ve panelden açılıp kapanıyor, yeni migration depoda |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| Katman boş, istek 401/403, `42501 permission denied` | Tabloya ya da fonksiyona API izni (GRANT) verilmemiş | AI'a "anon ve authenticated için SELECT / EXECUTE iznini ver" dedirt; SQL'i göster, onayla | Asistan |
| Katman boş, istek 406 (PGRST107) | PostgREST bytea RPC'de `application/octet-stream` kabul etmiyor | `Accept: application/json`; hex yanıtı ArrayBuffer'a çevir | Asistan |
| Katman boş, istekler 200 | Hex yanıt çözülmeden MapLibre'ye verilmiş | `\x` önekini atıp hex'i ArrayBuffer'a çevir (`supabaseMvt.ts`) | Asistan |
| 401 / 403 | apikey başlığı eksik | Başlıkları kontrol et | Asistan |
| Noktalar Kadıköy yerine Suudi Arabistan'da | Enlem/boylam ters | Seed'de boylam, enlem sırası | Eğitmen fark eder / asistan düzeltir |
| MCP araçları görünmüyor | Bağlantı onaylanmamış | MCP'yi yeniden yetkilendir | Asistan / mentör |
| AI service role key istiyor | İzin hatasını en kestirme yoldan çözmeye çalışıyor | Reddedin; anon key ve tablo kuralları yeterli | Eğitmen |
| AI SQL'i göstermeden uyguladı | Prompttaki "UYGULAMADAN ÖNCE GÖSTER" satırı silinmiş ya da göz ardı edilmiş | "Dur, önce SQL'i göster" deyin; uygulananı `supabase/migrations` ile kontrol ettirin | Eğitmen |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-2-step-K`; dersin sonu `lesson-2-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Hafta 1 ödevi

**Kendi tema verin haritada**

1. Verini MCP ile Supabase'e yükle
2. En az iki katman (katman panelinden açılıp kapanan) ve kategoriye göre renklendirme
3. Takım arkadaşının PR'ını incele

> İpucu: Verini yüklemeden önce koordinat sistemini (SRID) öğren ve kullanıcı hikâyene yaz. Bugünkü sahadan vakayı hatırlayın.

_Teslim: Cumartesi 24:00 PR · Pazar 20:30 takım demosu_

---

[← Dersler](README.md) · [Ders 3 →](ders-3.md)
