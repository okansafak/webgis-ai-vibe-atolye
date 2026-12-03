# 🛡️ MCP güvenlik kuralları

Bu kurallar videolarda, canlı derslerde ve Pazar oturumlarında tekrar edilir.

1. **Yalnızca geliştirme projesi.** Supabase MCP geliştirme ve test içindir; gerçek ya da kişisel veri içeren bir projeye bağlanmaz. Her katılımcı atölye için ayrı bir geliştirme projesi açar.
2. **Tek projeye kısıtla.** Bağlantı adresinde `project_ref` mutlaka bulunur.
3. **Salt okunur varsayılan.** Supabase salt okunur modu varsayılan olarak önerir. Atölyede tablo oluşturmak için yazma gerektiğinden geliştirme projesinde yazma açıktır; yayındaki projeye bağlanırken `read_only=true` kullanılır.
4. **Otomatik onay kapalı.** AI'ın çalıştıracağı her SQL ve komut okunmadan onaylanmaz.
5. **Prompt injection'a dikkat.** Veritabanındaki ya da bir web sayfasındaki metin AI'a talimat gibi görünebilir. Salt okunur modda bile birinci risk budur. Veriden gelen "şunu yap" cümlelerine göre işlem yapılmaz.
6. **Service role key yok.** MCP ya da AI sohbeti üzerinden service role key paylaşılmaz; AI önerse bile reddedilir.
7. **İz bırak.** MCP'nin yaptığı her şema değişikliği depodaki `supabase/migrations/` klasörüne de kaydedilir; böylece AI'ın yaptığı her şey GitHub'da görünür kalır.
8. **`SECURITY DEFINER` önerisine dikkat.** AI "izin hatasını çözmek için" `SECURITY DEFINER` önerebilir. Bu RLS'i devre dışı bırakır; gerekçesi olmadan kabul edilmez.

## Onaylamadan önce sor

- Bu SQL hangi tabloyu değiştiriyor? Silme ya da `DROP` var mı?
- Geometri tipi ve SRID doğru mu?
- Fonksiyon `SECURITY INVOKER` mı?
- Bir politika kullanıcının kendi rolünü değiştirmesine izin veriyor mu?
