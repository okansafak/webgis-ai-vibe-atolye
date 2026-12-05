# 🛡️ MCP güvenlik kuralları

Bu kurallar videolarda, canlı derslerde ve Pazar oturumlarında tekrar edilir.

1. **Yalnızca geliştirme projesi.** Supabase MCP geliştirme ve test içindir; gerçek ya da kişisel veri içeren bir projeye bağlanmaz. Her katılımcı atölye için ayrı bir geliştirme projesi açar.
2. **Tek projeye kısıtla.** Bağlantı adresinde `project_ref` mutlaka bulunur.
3. **Salt okunur varsayılan.** Supabase salt okunur modu varsayılan olarak önerir. Atölyede tablo oluşturmak için yazma gerektiğinden geliştirme projesinde yazma açıktır. Yazma gerektirmeyen işlerde (ör. Ders 8'de log okuma) `read_only=true` tercih edilir; gerçek veri içeren bir projeye ise salt okunur modda bile bağlanılmaz (madde 1).
4. **Otomatik onay kapalı.** AI'ın çalıştıracağı her SQL ve komut okunmadan onaylanmaz.
5. **Prompt injection'a dikkat.** Veritabanındaki ya da bir web sayfasındaki metin AI'a talimat gibi görünebilir. Salt okunur modda bile birinci risk budur. Veriden gelen "şunu yap" cümlelerine göre işlem yapılmaz.
6. **Service role key yok.** MCP ya da AI sohbeti üzerinden service role key paylaşılmaz; AI önerse bile reddedilir.
7. **İz bırak.** MCP'nin yaptığı her şema değişikliği depodaki `supabase/migrations/` klasörüne de kaydedilir; böylece AI'ın yaptığı her şey GitHub'da görünür kalır.
8. **`SECURITY DEFINER` yalnızca gerekçeyle.** AI "izin hatasını çözmek için" `SECURITY DEFINER` önerebilir. Bu, fonksiyonun RLS kurallarını atlayarak çalışması demektir; gerekçesi olmadan kabul edilmez. Atölyedeki bilinçli istisnalar Ders 7'dedir: yeni kullanıcı tetikleyicisi ve admin kontrolü. MVT ve istatistik fonksiyonları her zaman `SECURITY INVOKER` kalır.

## Onaylamadan önce sor

!!! tip "Kod bilmeden onay · eğitmen sesli okur"
    AI bir SQL ya da komut çalıştırmak için onay istediğinde, onaylamadan önce bu soruları sesli sorun. Cevabı AI'dan isteyin (*"Bu SQL'i sade Türkçeyle açıkla"*), teknik asistan doğrular.

    1. **Hangi proje, hangi tablo?** Geliştirme projesinde miyiz? Hangi tablolara dokunuyor?
    2. **Silme var mı?** `DROP`, `DELETE`, "tabloyu yeniden oluştur" geçiyor mu?
    3. **`SECURITY DEFINER` var mı?** Varsa gerekçesi ne? Ders 7'deki bilinçli istisnalardan biri değilse reddedin.
    4. **Gizli anahtar istiyor mu?** Service role key ya da başka bir gizli anahtar istiyorsa durun.
    5. **Geri alınabilir mi?** Yanlış giderse nasıl geri döneriz? Migration dosyası ve commit var mı?

    Bir soruya net cevap yoksa onaylamayın: *"Önce planı açıkla, kod yazma."*

Teknik asistan için ek kontroller:

- Değişiklik `supabase/migrations/` altına da yazılıyor mu?
- Geometri tipi ve SRID doğru mu?
- Fonksiyon `SECURITY INVOKER` mı? (`SECURITY DEFINER` ise Ders 7'deki istisnalardan biri mi, `search_path` sabitlenmiş mi?)
- Bir politika kullanıcının kendi rolünü değiştirmesine izin veriyor mu?
