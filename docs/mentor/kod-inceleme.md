# 🔍 Kod inceleme listesi

Bu liste hem mentörler hem de takım arkadaşlarının birbirinin PR'ını incelerken kullanması içindir. Yorum yazarken **neden** önemli olduğunu da söyle.

## 🔐 Güvenlik (her hafta)

- [ ] Kaynak kodda ya da commit geçmişinde gizli anahtar yok
- [ ] `.env` dosyası `.gitignore`'da ve commit edilmemiş
- [ ] Sadece `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` kullanılıyor; service role key hiçbir yerde yok
- [ ] SQL fonksiyonları `SECURITY INVOKER`; `SECURITY DEFINER` varsa gerekçesi yazılmış
- [ ] (Hafta 4) RLS bütün tablolarda açık; rol `profiles` tablosundan okunuyor

## 🗺️ Web GIS

- [ ] Geometri 4326'da saklanıyor, metre cinsinden hesaplarda `geography` ya da Turf `units` kullanılmış
- [ ] Geometri sütunlarında GIST indeksi var
- [ ] MVT katman adı ile MapLibre `source-layer` aynı
- [ ] Haritada temizlik fonksiyonu (`map.remove()`) ve olay dinleyicilerinin kaldırılması var
- [ ] Popup içeriği `setText` ya da React bileşeniyle yazılmış

## 🧱 Kod kalitesi

- [ ] Bileşenler ayrı dosyalarda, tek dosyada yığılma yok
- [ ] Yükleniyor ve hata durumları ele alınmış
- [ ] Gereksiz paket ya da istenmemiş özellik eklenmemiş
- [ ] Commit mesajları ne yapıldığını anlatıyor

## 🤖 AI ile geliştirme

- [ ] PR açıklamasında kullanılan prompt var, `prompts.md` güncel
- [ ] Kodun en az bir bölümü elle incelenmiş ve not düşülmüş
- [ ] Karşılaşılan bir hata ve çözümü yazılmış
- [ ] MCP ile yapılan şema değişiklikleri `supabase/migrations/` klasöründe

## Yorum örnekleri

> ✅ "Buffer'da `units: 'meters'` var, sonuç doğru görünüyor. PostGIS ile karşılaştırdın mı?"

> ⚠️ "`raw_user_meta_data`'dan rol okuyan bir politika var. Kullanıcı bu alanı kendisi değiştirebilir; rolü `profiles` tablosundan okuyalım."

> 💡 "Popup'ta `setHTML` kullanılmış. Açıklama alanına biri `<script>` yazarsa çalışabilir; `setText` ile değiştirelim."
