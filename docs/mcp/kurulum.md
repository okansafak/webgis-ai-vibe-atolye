# 🔌 MCP kurulumu

MCP (Model Context Protocol), AI asistanının Supabase ve Cloudflare'de araç çalıştırmasını sağlar. Atölyede panelde tıklanarak ya da terminalde yazılarak yapılan tekrarlı işler AI'a MCP üzerinden yaptırılır.

!!! info "Kurulumu kim yapar?"
    - **Katılımcılar** kendi bağlantılarını [Kurulum günü](../dersler/ders-0-kurulum-gunu.md)nde mentörlerle birlikte kurar (Paket 0, video 0.6).
    - **Ana eğitmenin demo projesini** teknik asistan hazırlar: geliştirme projesi, `project_ref` kısıtı ve test sorgusu ders öncesi provada denenir. Eğitmenin bu sayfadaki yapılandırmayı bilmesi gerekmez; [güvenlik kurallarını](guvenlik.md) bilmesi yeterlidir.

## Hangi işi MCP yapar?

| İş | MCP ile | Sunucu | Ders |
|---|---|---|---|
| PostGIS'i açmak, tablo oluşturmak | AI SQL'i migration olarak hazırlar, sen okuyup onaylarsın | Supabase | 2 |
| Veriyi kontrol etmek | Salt okunur sorgu: kayıt sayısı, geometri tipi, SRID | Supabase | 2 |
| MVT ve istatistik fonksiyonları | Migration + test sorgusu | Supabase | 2, 4, 5 |
| RLS ve güvenlik denetimi | Politikalar migration olarak; ardından Supabase güvenlik uyarıları | Supabase | 7 |
| Veritabanı ve API hataları | Son hatalı isteklerin logları | Supabase | 8 |
| Build durumu | Son build başarılı mı, hata nerede? | Cloudflare Builds | 8 |
| Canlı uygulamadaki istekler | Worker logları ve istatistikleri (yalnızca statik dosya sunan Worker'da çoğunlukla boştur; tarayıcıdaki hatalar konsolda görülür) | Cloudflare Observability | 8 |

**Elle kalacak işler:** hesap açmak, MCP bağlantısını ilk kez onaylamak, Google Cloud Console'da OAuth istemcisi oluşturmak, anahtarları `.env` dosyasına koymak.

## Örnek yapılandırma

```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=<GELISTIRME_PROJE_ID>"
    },
    "cloudflare-builds": {
      "command": "npx",
      "args": ["mcp-remote", "https://builds.mcp.cloudflare.com/mcp"]
    },
    "cloudflare-observability": {
      "command": "npx",
      "args": ["mcp-remote", "https://observability.mcp.cloudflare.com/mcp"]
    }
  }
}
```

- `project_ref` parametresi MCP'yi **tek bir projeye** kısıtlar. Bu parametre olmadan MCP hesaptaki bütün projelere erişir.
- Uzak MCP'yi doğrudan destekleyen istemcilerde Cloudflare adresleri `mcp-remote` olmadan eklenebilir.
- **Cloudflare notu (5 Aralık 2026):** Cloudflare, `builds` ve `observability` sunucularını depoda *deprecated* olarak işaretledi ve tek bir [Cloudflare API MCP sunucusuna](https://github.com/cloudflare/mcp-server-cloudflare) (`https://mcp.cloudflare.com/mcp`) geçmeyi öneriyor. Eski adresler şimdilik çalışıyor; dönem başı provada Ders 8'in iki MCP adımını denetleyin, çalışmazsa yeni sunucuyu kullanın.
- **OpenCode** farklı bir biçim kullanır (`opencode.json` içinde `mcp.servers`, `"type": "remote"`): hazır örnek ve yetkilendirme komutları [OpenCode kurulumu](../araclar/opencode.md#proje-ayari) sayfasında.
- Araç gruplarını daraltmak (`features`) ve salt okunur mod (`read_only=true`) için Supabase belgelerindeki URL oluşturucuyu kullanın.

## Test

AI asistanına sor:

```text
Veritabanımda hangi tablolar var? MCP araçlarını kullan.
```

Liste dönüyorsa bağlantı hazır. Dönmüyorsa: bağlantıyı yeniden yetkilendir, istemciyi yeniden başlat, `project_ref` değerini kontrol et.

## Kaynaklar

- [Supabase MCP belgeleri](https://supabase.com/docs/guides/ai-tools/mcp)
- [supabase/mcp (GitHub)](https://github.com/supabase/mcp)
- [Cloudflare MCP sunucuları (GitHub)](https://github.com/cloudflare/mcp-server-cloudflare)
