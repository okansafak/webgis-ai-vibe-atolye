# 🧾 Prompt kütüphanesi

> Atölyede kullanılan ana promptlar. Katılımcıların işe yarayan promptları prompt küratörü tarafından buraya eklenir.

## İyi bir promptun 5 parçası

| Parça | Örnek |
|---|---|
| **Rol** | "Sen deneyimli bir Web GIS yazılım mimarısın." |
| **Bağlam** | "React + Vite + MapLibre uygulamam var; harita bileşeni `src/components/MapView.tsx`." |
| **Gereksinimler** | Numaralı liste |
| **Kısıtlar** | "Tek dosyada toplama. Service role key kullanma. Mevcut kaynakları yeniden oluşturma." |
| **Çıktı biçimi ve sıra** | "Önce planı açıkla, kod yazma." / "Migration olarak hazırla, uygulamadan önce göster." |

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

Promptların tam metni ilgili ders sayfasındadır.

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

## Katkı

Katılımcı promptları şu biçimde eklenir:

```markdown
### <Kısa başlık>
- **Ders / hafta:** …
- **Ne için:** …
- **Ekleyen:** @kullanici-adi
```text
<prompt>
```
- **Neden işe yaradı:** …
```
