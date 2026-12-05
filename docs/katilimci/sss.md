# ❓ Sık sorulan sorular

## Kod bilmeden çalışmak

**Kod bilmiyorum, yapabilir miyim?**
Evet. Temel bilgisayar kullanımı yeterli. Bu atölyede kodu AI yazar; senin işin ne istediğini net yazmak (kullanıcı hikâyesi ve kabul kriterleri), AI'ın planını onaylamak ve sonucu ekranda denetlemek. Grup karışık olduğu için her derste **temel** ve **ileri** görevler var; temel görevler kod okumadan tamamlanır. İlk iki hafta zorlanman normaldir; teknik asistan ve mentörler bunun için var.

**AI'ın yazdığı kodu anlamazsam?**
Sorun değil, anlaman şart değil. Kodu satır satır okumak yerine dört soruyla sonucu denetle: *Ne istedik? Ne görüyoruz? Veri doğru mu? AI neyi değiştirdi?* Merak ettiğin bir kısım olursa AI'a sor: *"Bu dosya ne işe yarıyor? Bana kod bilmeyen birine anlatır gibi açıkla."* Güvenlikle ilgili teknik kontrolü (gizli anahtar, RLS, SQL fonksiyonları) mentör yardımcısı ve teknik asistan seninle birlikte yapar. Kırmızı bayrak gördüğünde (AI bir gizli anahtar istiyor, `DROP` ya da `DELETE` öneriyor, çok sayıda dosyayı birden değiştiriyor) dur ve sor.

**Eğitmen neden kod yazmıyor?**
Çünkü atölyenin öğrettiği beceri tam olarak onun yaptığı iş. Ana eğitmen 10 yılı aşkın CBS projesi deneyimi olan bir proje yöneticisi: ne istendiğini netleştirir, işi parçalara böler, teslim edileni denetler. AI çağında bir Web GIS uygulaması geliştirmenin asıl zor kısmı kodu yazmak değil, doğru gereksinimi yazıp sonucu doğru denetlemek. Kod tarafındaki sorunları canlı derste **teknik asistan** çözer; eğitmen proje yöneticisi, AI yazılım ekibi, teknik asistan teknik lider rolündedir.

<a id="kabul-kriteri-nasil-yazilir"></a>
**Kabul kriteri nasıl yazılır?**
Kabul kriteri, işin bitip bitmediğine karar vermeni sağlayan, ekranda kontrol edilebilir bir cümledir. Kurallar:

- **Gözlemlenebilir olsun:** "Harita güzel olsun" değil, "Harita açıldığında Kadıköy ekranın ortasında".
- **Tek şey söylesin:** Her kriter tek bir kontrol. Gerekirse ikiye böl.
- **Nasıl kontrol edileceği belli olsun:** "Tarayıcıyı daralt, harita kaybolmuyor."
- **Veriyi de kapsasın:** "Moda Sahili doğru konumda", "Toplam yeşil alan sayısı 79" gibi CBS bilginle kontrol edebileceğin bir kriter ekle.
- **Kapsam dışını da yaz:** "Henüz giriş ekranı yok" da bir kriterdir; AI'ın fazlasını yapmasını engeller.

Kalıp: `K1 · <ne olmalı> · Nasıl kontrol edilir: <ne yapınca ne görürüm>`. Örnekler için ders sayfalarındaki **Gereksinim** bölümlerine bak (ör. [Ders 1](../dersler/ders-1.md)). Kriterlerini [Kullanıcı hikâyesi issue şablonu](odev-teslim.md#1-kullanici-hikayesi-issuesu) ile yaz.

## Genel

**Hangi AI asistanını kullanmalıyım?**
Atölyede ortak bir asistan önerilir, böylece ekranlar benzer görünür. MCP bağlantısını destekleyen bir asistan seçilmelidir. Ücretsiz ve terminalden çalışan bir seçenek: [OpenCode kurulumu](../araclar/opencode.md).

**AI benim ekranımda farklı kod üretti, sorun mu?**
Hayır. Hedef aynı sonuca varmak. Kabul kriterlerin ekranda karşılanıyorsa yolun doğru.

**Supabase ücretsiz planı yeter mi?**
Evet. Atölye verileri birkaç MB'tır; ücretsiz planın proje başına 500 MB veritabanı sınırının çok altında kalır.

**Kendi verimi kullanabilir miyim?**
Ödevlerde evet, canlı derslerde ortak örnek veri kullanılır. Kişisel veri, telefon, adres gibi bilgiler içeren veri kullanma.

**Derse katılamazsam?**
Bütün dersler kaydedilir. `lesson-N-done` branch'inden devam edip Pazar oturumuna katıl.

**Takımım dağılırsa?**
Mentörüne haber ver; seni benzer temadaki bir takıma alırız. Proje zaten bireysel olduğu için kodun kaybolmaz.

**Service role key'i AI'a verebilir miyim?**
Hayır. Bu anahtar bütün güvenlik kurallarını atlar. AI önerse bile reddet.

**Atölye bitince projem ne olur?**
Depo ve canlı adres senin. Başarılı projeler OpenGIS Türkiye topluluk sayfasında öne çıkarılır.
