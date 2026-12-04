# Ders 1 · Proje iskeleti ve ilk harita

> Hafta 1 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 1](../videolar/README.md) · Sunum: [ders-1.html](../sunumlar/ders-1.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 1, ilk gün

Kadıköy Belediyesi bir **Kent Platformu** istiyor: yeşil alanları, deprem verisini ve binaları tek bir web haritasında gösteren, halka açık bir uygulama. Bu dört haftada siz bu projenin ekibisiniz. Eğitmen proje yöneticisi, AI yazılım ekibi.

Bugün projenin **başlangıç toplantısı.** İlk teslimat bir iskelet: henüz veri yok, ama harita açılıyor ve ekranın düzeni belli.

## 🎯 Çıkış kriteri

**Kendi deponda, Kadıköy merkezli bir harita ve üç panel.**

Katman paneli, arama alanı ve detay paneli şimdilik boş. GitHub'da ilk commit'in duruyor.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir belediye çalışanı olarak**, platformu açtığımda Kadıköy'ü ortalayan bir harita ve katmanlar, arama ve detay için ayrılmış alanlar görmek istiyorum, **böylece** sonraki sprintlerde gelecek verinin nereye yerleşeceğini şimdiden onaylayabilirim.

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Harita tam ekran açılıyor, merkezi Kadıköy | Sayfayı aç: Moda ve Kadıköy iskelesi ekranda |
| K2 | Altlık harita anahtarsız ve atıflı | Sağ altta © OpenStreetMap atfı görünüyor |
| K3 | Solda katman paneli, üstte arama, sağda detay paneli var | Üç alan ekranda, boş olmaları normal |
| K4 | Pencere küçülünce düzen bozulmuyor | Tarayıcıyı daralt, harita kaybolmuyor |
| K5 | Kod GitHub'da | Deponun sayfasında ilk commit görünüyor |
| K6 | Kapsam dışı bir şey eklenmemiş | Henüz veritabanı, giriş ekranı vb. yok |

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan |
|---|---|---|---|---|
| 00–10 | Slayt | Hoş geldiniz ve atölye modeli | Proje ekibi benzetmesini anlatır | Kurulum sorunlarını alt odaya alır |
| 10–15 | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 15–20 | Slayt | Paket 1 özeti | Dört fikri anlatır | — |
| 20–30 | Canlı | Gereksinim → plan | Hikâyeyi ve kriterleri okur, Prompt 1a'yı çalıştırır, planı sesli okur | Planda teknik eksik varsa not geçer |
| 30–50 | Canlı | Kodu üret ve çalıştır | Prompt 1b'yi çalıştırır, katılımcıları ✅ / ❌ için yönlendirir | Terminal ve konsolu izler, hataları çözer |
| 50–60 | Canlı | Commit ve push | "AI neyi değiştirdi?" sorusunu sordurur | Commit komutlarını gösterir |
| 60–80 | Canlı | **Sonuç denetimi** | Kabul kriterlerini tek tek kontrol ettirir | Teknik kontrol listesine bakar |
| 80–90 | Slayt | Perşembe'ye hazırlık | Ödevi ve temayı anlatır | Takılanların listesini mentörlere iletir |

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Harita olsun yeter'"
    **Proje:** Bir il belediyesi için kent rehberi (2010'ların ortası).
    **Ne isteniyordu?** Şartnamede tek satır vardı: "Web tabanlı harita uygulaması."
    **Ne oldu?** Yüklenici üç ay sonra masaüstü bir görüntüleyici teslim etti. Belediye ise vatandaşın telefondan kullanacağı bir uygulama bekliyordu. Kabul toplantısı ikinci bir ihaleyle sonuçlandı.
    **Ders:** Belirsiz gereksinim, AI ile çalışırken de aynı sonucu verir: AI boşlukları kendi tahminiyle doldurur. Bugünkü promptta "responsive" ve "henüz veritabanı bağlama" satırları tam bu yüzden var.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 💡 Videolardan dört fikir (özet slaytı)

- **8 adımlı döngü:** Problemi tanımla, gereksinimi yaz, promptla üret, değişikliği oku (gerekirse AI'a açıklat), çalıştır, test et, hatayı AI'a geri ver, commit et. En sık atlanan adım *okumak*.
- **Promptun 5 parçası = gereksinim belgesi:** Rol, bağlam, gereksinimler, kısıtlar, çıktının biçimi.
- **Git, geri alma tuşun:** Denemeden önce commit, çalışınca yine commit. Bozulursa bir önceki kayda dönülür.
- **Harita ayrı bir parça** *(teknik not, ileri seviye için)*: Harita React'in dışında yaşar. `useRef` + `useEffect`, temizlikte `map.remove()`.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Gereksinim → plan | Prompt 1a: kod yok, sadece klasör yapısı ve bileşenler. Plan kabul kriterleriyle karşılaştırılır. | 20–30 dk |
| 2 | Kodu üret | Prompt 1b: Vite projesi ve başlangıç bileşenleri | 30–40 dk |
| 3 | Çalıştır | `npm install` · `npm run dev` · tarayıcıda localhost adresi | 40–50 dk |
| 4 | Commit ve push | AI'a "neyi değiştirdin?" diye sor, anlamlı bir commit mesajı yaz | 50–60 dk |

## 🧾 Ana prompt · Prompt 1a

Promptun her bölümünün hangi kabul kriterine karşılık geldiği sağda yazıyor. Eğitmen bunu sesli eşleştirir.

```text
ROL:
Sen deneyimli bir Web GIS yazılım mimarısın.
BAĞLAM VE TEKNOLOJILER:
Kadıköy Belediyesi için halka açık bir kent platformu.
React + Vite + TypeScript · MapLibre GL JS · Tailwind CSS
GEREKSINIMLER:
1. Tam ekran harita: OpenFreeMap liberty, merkez Kadıköy [29.03, 40.99], zoom 13   ← K1, K2
2. Solda katman paneli, üstte arama, sağda detay paneli                            ← K3
3. Responsive, bileşen tabanlı mimari                                              ← K4
KISITLAR:
Tek dosyada toplama. Henüz veritabanı bağlama.                                     ← K6
Şimdilik KOD YAZMA: klasör yapısını ve bileşenlerin görevini açıkla.
```

> `←` ile başlayan açıklamaları promptu yapıştırırken silebilirsiniz; AI için zararsızdır.

**Planı onaylamadan önce sor:** Plan her kabul kriterini karşılıyor mu? Kapsam dışı bir şey (giriş ekranı, veritabanı, ek paket) var mı? Varsa AI'a "bunu plandan çıkar" deyin.

### Adım 2 · Kodu üret (Prompt 1b)

```text
Planı onaylıyorum. Şimdi Vite projesini oluşturacak komutları ve başlangıç bileşenlerini yaz.
Harita bileşeninde haritayı useRef ile tut, useEffect içinde bir kez oluştur ve temizlik fonksiyonunda map.remove() çağır.
maplibre-gl.css dosyasını import etmeyi unutma. MapLibre'nin 5. sürümünü kur (npm install maplibre-gl@5)
ve import * as maplibregl from 'maplibre-gl' ile içe aktar.
```

> İkinci ve üçüncü satır, teknik asistanın deneyimiyle eklenmiş **önleyici gereksinimlerdir**: bilinen üç hatayı (iki harita, dağınık düğmeler, MapLibre 6'daki import hatası) baştan engeller. Gerçek projelerde de şartnameye geçmiş projelerin dersleri böyle eklenir.

### Adım 4 · Değişikliği denetle

```text
Bu adımda hangi dosyaları oluşturdun ya da değiştirdin? Her birini tek cümleyle açıkla.
İstemediğim bir paket ya da özellik ekledin mi?
```

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana bakarak:

- [ ] **K1** Harita tam ekran, Kadıköy ortada
- [ ] **K2** Altlık yüklendi, atıf görünüyor
- [ ] **K3** Üç panel yerinde
- [ ] **K4** Pencere daralınca harita kaybolmuyor
- [ ] **K5** GitHub'da commit görünüyor, mesajı anlamlı
- [ ] **K6** AI'ın "neyi değiştirdin" cevabında kapsam dışı bir şey yok

✅ **Kontrol noktası:** Kadıköy haritasını ve üç paneli görenler sohbete ✅ yazsın.

## 🔍 Teknik kontrol · teknik asistan

- [ ] `map.remove()` temizlik fonksiyonu var mı?
- [ ] Harita kabının yüksekliği tanımlı mı?
- [ ] Bileşenler ayrı dosyalarda mı, App sadece bir araya mı getiriyor?
- [ ] `package.json`'a istenmeyen bir paket eklenmiş mi?

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Dersteki adımları kendi deponda tamamla | K1–K6 karşılandı |
| **İleri** | AI'a haritaya ölçek çubuğu ve "Kadıköy'e dön" düğmesi ekletmeden önce bunun kullanıcı hikâyesini ve kabul kriterlerini yaz, sonra promptu ondan üret | Hikâye + kriterler `prompts.md` dosyasında, özellik çalışıyor |

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| Sayfa boş, harita yok | Harita kabının yüksekliği 0 | Kaba `h-screen` ya da `100vh` ver | Asistan |
| Zoom düğmeleri dağınık | `maplibre-gl.css` import edilmemiş | CSS importunu ekle | Asistan |
| Geliştirmede iki harita | Temizlik fonksiyonu yok | `return () => map.remove()` | Asistan |
| `"default" is not exported by maplibre-gl` | MapLibre 6'da varsayılan dışa aktarım yok | `import * as maplibregl from 'maplibre-gl'` | Asistan |
| Harita gri, konsolda `Worker failed to load` | MapLibre 6 kurulmuş; Vite'ta worker dosyası yüklenemiyor | `npm install maplibre-gl@5` (atölye 5. sürümle test edildi). 6'da kalınacaksa [Sorun giderme](../sorun-giderme/README.md) | Asistan |
| `npm create` hata veriyor | Eski Node.js sürümü | Node LTS kur (Video 0.1) | Asistan / mentör |
| AI planı atlayıp kod yazdı | Prompttaki "KOD YAZMA" satırı silinmiş | "Dur, önce planı göster" deyin | Eğitmen |
| AI giriş ekranı, veritabanı ekledi | Kısıt satırı eksik ya da göz ardı edildi | "Bunu kaldır, kapsam dışı" deyin | Eğitmen |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-1-step-K`; dersin sonu `lesson-1-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Temanı ve sorunu netleştir**

1. Takımla temayı kesinleştir
2. Temadaki kendi sorununu README'ye **kullanıcı hikâyesi** olarak yaz: "Bir … olarak … istiyorum, böylece …"
3. İlk GeoJSON dosyanı `data/` klasörüne koy ve commit et

_Perşembe 20:30 · Ders 2: Supabase, MCP ve MVT_

---

[← Dersler](README.md) · [Ders 2 →](ders-2.md)
