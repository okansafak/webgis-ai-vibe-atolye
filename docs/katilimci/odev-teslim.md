# 📮 Ödev teslimi

Her hafta ödev **kendi deponda bir Pull Request (PR)** olarak teslim edilir.

## Akış

```mermaid
flowchart LR
  A[Cumartesi 24:00<br/>PR aç] --> B[Takım arkadaşı<br/>inceler]
  B --> C[Pazar 18:00<br/>mentör yardımcısı<br/>ilk yorum]
  C --> D[Pazar 20:30<br/>demo + mentör onayı]
  D --> E[Merge]
```

## Adımlar

```bash
git checkout -b hafta-2-odev
# ... çalış, sık sık commit et ...
git push -u origin hafta-2-odev
```

GitHub'da **Compare & pull request** düğmesine bas. PR açıklaması depodaki [PR şablonu](../../.github/PULL_REQUEST_TEMPLATE.md) ile otomatik dolar.

## PR açıklamasında olması gerekenler

- [ ] Ne yaptın? (2–3 madde)
- [ ] Ekran görüntüsü ya da kısa ekran kaydı
- [ ] En işe yarayan promptun (ayrıca `prompts.md` dosyasına ekle)
- [ ] AI'ın ürettiği kodda elle incelediğin bir bölüm ve ne fark ettiğin
- [ ] Karşılaştığın bir hata ve nasıl çözdüğün
- [ ] Güvenlik kontrolü: kodda gizli anahtar yok, `.env` commit edilmedi

## Haftalık ödevler

| Hafta | Ödev |
|---|---|
| 1 | Kendi tema verini MCP ile Supabase'e yükle; en az iki katman ve bir kategorik filtre |
| 2 | En az üç KPI, bir grafik ve kullanıcının belirlediği mesafeyle buffer analizi |
| 3 | Kendi temanla en az üç adımlı Story Map; en az bir adımda zaman filtresi ya da animasyon |
| 4 | Kimlik doğrulama, RLS ve canlı deploy; README'de canlı adres, promptlar ve bir hata-çözüm notu |

Her hafta ayrıca **bir takım arkadaşının PR'ını** [kod inceleme listesine](../mentor/kod-inceleme.md) göre incele ve yorum bırak.
