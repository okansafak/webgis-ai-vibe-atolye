# 🧭 Eğitmen rehberi: dersi proje yöneticisi olarak yürütmek

> Bu atölyede ana eğitmen dersi **proje yöneticisi ve ürün sahibi** olarak yürütür. İşi, yıllarca CBS projelerinde zaten yaptığı iştir: **ne istendiğini netleştirmek, işi parçalara bölmek ve teslim edileni denetlemek.** Kodu AI yazar, teknik tarafı teknik asistan yürütür; eğitmenin kod yazması gerekmez.

---

## Temel fikir: derste bir proje ekibi çalışıyor

| Gerçek CBS projesinde | Bu atölyede |
|---|---|
| Proje yöneticisi / ürün sahibi | **Ana eğitmen** |
| Yazılım ekibi | **AI kod asistanı** |
| Teknik lider | **Teknik asistan** |
| Teknik şartname, kullanıcı hikâyesi | **Prompt** |
| Kabul testi | **Sonuç denetimi** ([aşağıda](#kod-okumadan-denetim-dort-soru)) |
| Sprint | **Hafta** |
| Sprint demosu ve kabul toplantısı | **Pazar mentör oturumu** |

Katılımcılara ilk derste bunu açıkça söyleyin: *"Ben kod yazmıyorum, siz de çoğunlukla yazmayacaksınız. İyi bir şartname yazıp teslim edileni denetlemeyi öğreneceğiz. AI çağında Web GIS geliştirmenin asıl becerisi bu."*

---

## Canlı derste kim ne yapar?

| An | Ana eğitmen | Teknik asistan |
|---|---|---|
| Slayt bölümleri | Anlatır, sahadan vakayı paylaşır | Sohbeti izler, kurulum sorunlarını alt odaya alır |
| Gereksinimi yazma | Kullanıcı hikâyesini ve kabul kriterlerini sesli okur | Promptun teknik kısımlarını (paket, dosya adı) gerekirse tamamlar |
| Promptu çalıştırma | Promptu yapıştırır, AI'ın **planını** sesli okur | Planda teknik bir sorun varsa "şunu sor" diye not geçer |
| AI kod yazarken | Katılımcılara "şu an ne bekliyoruz" sorusunu sorar | Terminal ve tarayıcı konsolunu izler |
| Sonucu denetleme | Dört soruyu sorar, ✅ / ❌ sayımını yapar | Teknik kontrol listesine bakar |
| Hata çıkınca | Zaman kazandıran cümleyi söyler ([aşağıda](#zaman-kazandiran-cumleler)) | Hatayı okur, AI'a nasıl verileceğini söyler |
| 3 dakika geçtiyse | B planını ilan eder | Hazır dala geçer (`git checkout lesson-N-step-K`) |

> **Ekran düzeni:** Ekranı eğitmen paylaşır: solda AI sohbeti, sağda tarayıcı. Teknik asistan kendi bilgisayarında aynı adımları yürütür. Eğitmenin ekranında sorun büyürse asistan **ekran paylaşımını devralır**, eğitmen anlatmaya devam eder.

---

## Prompt = gereksinim belgesi

İyi bir promptun beş parçası, proje yönetiminde zaten yazdığınız belgelerin karşılığıdır:

| Promptun parçası | Proje dilinde | Örnek |
|---|---|---|
| **Rol** | Kime iş veriyoruz? | "Sen deneyimli bir Web GIS yazılım mimarısın." |
| **Bağlam** | Proje tanımı, mevcut durum | "Kadıköy Belediyesi için kent platformu. Teknolojiler: …" |
| **Gereksinimler** | Kapsam, kullanıcı hikâyeleri | "1. Tam ekran harita … 2. Solda katman paneli …" |
| **Kısıtlar** | Kapsam dışı, standartlar, riskler | "Henüz veritabanı bağlama. Anahtar kullanma." |
| **Çıktı biçimi** | Teslimat ve onay adımı | "Önce planı göster, kod yazma." |

Her ders sayfasında ana promptun yanında **kullanıcı hikâyesi ve kabul kriterleri** de yazılıdır. Önerilen akış:

1. Kullanıcı hikâyesini okuyun: *"Bir belediye çalışanı olarak … istiyorum, böylece …"*
2. Kabul kriterlerini okuyun: dersin sonunda neyi kontrol edeceğiz?
3. Promptu gösterin ve hangi satırın hangi kritere karşılık geldiğini işaret edin.
4. Ancak bundan sonra çalıştırın.

> **Altın kural:** Önce plan, sonra kod. Her büyük adımın ilk promptu *"Şimdilik KOD YAZMA, önce planı açıkla"* ile biter. Planı okuyup onaylamak tam bir proje yöneticisi işidir; kod yazmayı gerektirmez.

---

## Kod okumadan denetim: dört soru { #kod-okumadan-denetim-dort-soru }

AI'ın yazdığı her adımın sonunda bu dört soruyu sorun. Kod okumayı gerektirmezler.

1. **Ne istedik?** Kabul kriterlerini yeniden okuyun.
2. **Ne görüyoruz?** Tarayıcıda deneyin: tıklayın, filtreleyin, yakınlaştırın.
3. **Veri doğru mu?** Bildiğiniz bir yer doğru konumda mı? Sayılar mantıklı mı? Atıf görünüyor mu? *(Burada CBS deneyiminiz en büyük avantajınız.)*
4. **AI neyi değiştirdi?** AI'a sorun: *"Bu adımda hangi dosyalara dokundun, neden? İstemediğim bir şey ekledin mi?"*

Dördü de olumluysa adım kabul edilir ve commit edilir. Ders sayfalarındaki **Sonuç denetimi** listesi bu dört sorunun o derse uyarlanmış hâlidir. **Teknik kontrol** listesi teknik asistan içindir.

---

## Kod okumadan fark edilen kırmızı bayraklar { #kirmizi-bayraklar }

AI'ın cevabında bunlardan birini görürseniz durun ve teknik asistana sorun:

| AI'ın cevabında… | Neden önemli |
|---|---|
| "service role key" ya da herhangi bir gizli anahtar istiyor | Tam yetkili anahtar. Asla tarayıcıya, GitHub'a ya da sohbete girmez. |
| `DROP`, `DELETE`, "tabloyu yeniden oluştur" | Veri silinebilir. Onaylamadan önce okunur. |
| `SECURITY DEFINER` | Fonksiyon RLS kurallarını atlayarak çalışır. Gerekçesini sorun: yeni kullanıcı tetikleyicisi ve admin kontrolü gibi bilinçli istisnalar dışında (bkz. Ders 7) kabul edilmez, MVT ve istatistik fonksiyonlarında asla. |
| İstenmeyen bir paket ya da özellik ekledi | Kapsam kayması. Projedeki gibi geri çevrilir. |
| Bir adımda çok sayıda dosya değişti | Küçük adım kuralı bozuldu. Planı yeniden isteyin. |
| "Tamamlandı, çalışıyor" diyor ama ekranda yok | AI'ın sözüne değil, ekrana güvenin. |
| Veriden ya da bir web sayfasından gelen "şunu yap" cümlesine uyuyor | Prompt injection. Bkz. [MCP güvenliği](../mcp/guvenlik.md). |

---

## Hata çıktığında { #hata-ciktiginda }

```mermaid
flowchart TD
  A[Hata ya da beklenmeyen sonuç] --> B{Katılımcılarda da mı?}
  B -- "Evet, çoğunda" --> C[Teknik asistan hatayı okur<br/>AI'a hata metni + ne yaptık + ne bekliyorduk verilir]
  B -- "Hayır, sadece demoda" --> D[Asistan kendi ekranında devam eder<br/>ekran paylaşımı ona geçer]
  C --> E{3 dakika içinde çözüldü mü?}
  E -- Evet --> F[Ne öğrendik? 1 cümle, devam]
  E -- Hayır --> G[B planı: hazır dala geç<br/>hata Pazar kliniğine]
```

Hatayı AI'a verme kalıbı (eğitmen sesli okur, asistan doldurur):

```text
Bu hatayı alıyorum: <hatanın tam metni>
Ne yaptım: <adım>
Ne bekliyordum: <beklenen>
Sadece hatanın nedenini açıkla ve en küçük düzeltmeyi öner.
```

### Zaman kazandıran cümleler { #zaman-kazandiran-cumleler }

- *"Güzel, gerçek bir hata. Gerçek projelerde de böyle olur. Önce hatanın ne dediğini okuyalım."*
- *"AI her seferinde farklı kod üretir. Sizin ekranınızdaki kod benimkinden farklı olabilir, sonuç aynıysa sorun yok."*
- *"Bu, şartnamedeki belirsizlikten çıkan bir hata. Promptun hangi satırı eksikti?"*
- *"Üç dakikayı geçtik. Hazır adıma geçiyoruz, bunu Pazar kliniğinde birlikte çözeceğiz."*

---

## Sahadan vaka kutusu { #sahadan-vaka-kutusu }

Her derste 5 dakikalık bir **Sahadan vaka** bölümü var. Burası sizin sahneniz: kod yok, deneyim var. Ders sayfasında bir örnek vaka hazırdır. Kendi vakanızı şu şablonla hazırlayın:

| | |
|---|---|
| **Proje** | Kurum türü, yıl, kapsam (gizli bilgi ve kurum adı vermeden) |
| **Ne isteniyordu?** | Şartnamedeki ya da toplantıdaki ilk istek |
| **Ne oldu?** | Yanlış anlaşılma, veri sorunu, kapsam kayması… |
| **Ders** | Bugünkü derste bunu nasıl önleriz? Hangi prompt satırı ya da kabul kriteri? |

---

## Ders öncesi: asistanla 30 dakikalık prova

- [ ] Dersin promptlarını sırayla birlikte çalıştırdınız, beklenen ekranları gördünüz
- [ ] Hangi adımda hata çıkma ihtimalinin yüksek olduğunu asistan söyledi
- [ ] Hazır dalların (`lesson-N-step-K`) adlarını ve hangi adımın sonuna denk geldiğini biliyorsunuz
- [ ] Ekran paylaşımını devretmeyi bir kez denediniz
- [ ] Sahadan vaka metniniz hazır
- [ ] Genel kontrol listesi: [Ders öncesi](ders-oncesi.md)

---

## Bilmeniz yeterli olan terimler

| Terim | Bir cümleyle |
|---|---|
| **Terminal** | Komut yazılan siyah pencere. Komutları AI ya da asistan önerir. |
| **localhost** | Uygulamanın sadece sizin bilgisayarınızda çalışan hâli. |
| **Commit** | Projenin o anki hâlinin kaydı, bir "kurtarma noktası". |
| **Branch / dal** | Projenin paralel bir kopyası. Hazır adımlar dallarda durur. |
| **Diff** | İki kayıt arasındaki farkların listesi. |
| **Konsol** | Tarayıcının hata mesajlarını gösterdiği bölüm (F12). |
| **MCP** | AI'ın Supabase gibi araçlara doğrudan bağlanmasını sağlayan köprü. |

Daha fazlası: [Sözlük](../genel/sozluk.md)
