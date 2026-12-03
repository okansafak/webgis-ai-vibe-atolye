# Ders 7 · Auth, RLS ve yetkisiz erişim avı

> Hafta 4 · Salı · 20:30–22:00 · Video ön hazırlık: [Paket 7](../videolar/README.md) · Sunum: [ders-7.html](../sunumlar/ders-7.html)

---

## 🎯 Çıkış kriteri

**Giriş ve çıkış, sahibine ait kayıtlar, boş bir güvenlik uyarı listesi.**

Bir takım arkadaşın yetkisiz erişimi denedi ve başaramadı.

## 🧰 Hazırlık

Google ile girişi eğitmen kendi demo projesinde önceden kurar ve sadece gösterir; katılımcılar bunu isteğe bağlı olarak ödevde yapar.

## ⏱️ Ders akışı

| Dakika | Biçim | Ne |
|---|---|---|
| 00–05 dk | Slayt | Bugünün çıkışı |
| 05–15 dk | Slayt | Paket 7 özeti |
| 15–30 dk | Canlı | Giriş ve çıkış |
| 30–50 dk | Canlı | profiles ve RLS (MCP) |
| 50–55 dk | Canlı | Güvenlik uyarıları |
| 55–80 dk | Canlı | Yetkisiz erişim avı |
| 80–90 dk | Slayt | Bulunan açıklar |

## 💡 Videolardan dört fikir (özet slaytı)

- **Kimlik ≠ yetki** — "Kimsin?" ile "Ne yapabilirsin?" ayrı sorular.
- **Düğmeyi gizlemek güvenlik değil** — Karar veritabanında verilir.
- **Rol profiles tablosunda** — Kullanıcı meta verisinde değil.
- **Politika başkasını durdurur** — Sadece senin için çalışması yetmez.

## 🛠️ Canlı adımlar

| # | Adım | Ne yapılır | Zaman |
|---|---|---|---|
| 1 | Giriş ve çıkış | Supabase Auth, onAuthStateChange | 15–30 dk |
| 2 | profiles ve RLS | MCP ile migration; iki tuzağı ara | 30–50 dk |
| 3 | Güvenlik uyarıları | MCP ile Supabase'in denetimi | 50–55 dk |
| 4 | Av | Girişsiz güncelle · arkadaşının kaydını sil · kendini admin yap | 55–80 dk |

## 🧾 Ana prompt · Prompt 8 · MCP

```text
Supabase MCP araçlarını kullan. Önce mimariyi 5 maddede açıkla, sonra migration hazırla ve GÖSTER:
1. profiles: id (auth.users), email, role ('admin' | 'user')
2. Yeni kullanıcıda profiles satırı açan trigger
3. locations.owner_id (varsayılan auth.uid())
4. RLS: herkes okur · kullanıcı kendi kaydını yazar · admin her kaydı günceller
5. Rolü meta veriden OKUMA; kullanıcı kendi rolünü değiştiremesin
6. MVT fonksiyonları SECURITY INVOKER kalsın
Service role key frontend'de kesinlikle kullanılmasın.
```

> İki tuzak: rolü raw_user_meta_data'dan okuyan politika ve kullanıcının kendi role sütununu güncelleyebilmesi.

### Adım 1 · Giriş

```text
Supabase Auth ile e-posta ve şifreyle kayıt, giriş ve çıkış ekle. Oturumu onAuthStateChange ile takip et.
Giriş yapmamış kullanıcı haritayı görebilsin ama düzenleme düğmelerini görmesin.
```

### Adım 3 · Güvenlik uyarıları (MCP)

```text
Supabase'in güvenlik ve performans uyarılarını getir ve her biri için ne yapılması gerektiğini açıkla.
```

## 🔍 Kod inceleme listesi

- [ ] Okuma politikası var mı (harita boş kalmasın)?
- [ ] owner_id'nin varsayılanı auth.uid() mi?
- [ ] Kullanıcı kendi role sütununu değiştirebiliyor mu?
- [ ] Supabase güvenlik uyarı listesi boş mu?

✅ **Kontrol noktası:** Bu derste açık bulmak başarıdır. Bulduğunu sohbete yaz.

## ⚠️ Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| RLS sonrası harita boş | Okuma politikası yok | select için okuma politikası |
| Yeni kayıt eklenemiyor | owner_id gönderilmiyor | default auth.uid() |
| Kullanıcı kendini admin yapıyor | Güncelleme politikası role'ü kapsıyor | role güncellemesini admine aç |
| Profil satırı oluşmuyor | Trigger hatalı | MCP ile loglara bak |

**B planı:** 3 dakikadan uzun takılırsanız `git checkout lesson-7-step-K`; dersin sonu `lesson-7-done`. Çözülmeyen hata Pazar kliniğine kalır.

## 📝 Perşembe'ye hazırlık

**Açıkları kapat, deploy'a hazırlan**

1. Avda bulunan açıkları kapat ve commit et
2. Paket 8 videolarını izle
3. Cloudflare hesabına giriş yapabildiğini kontrol et

_Perşembe 20:30 · Ders 8: Deploy ve final hazırlığı_

---

[← Dersler](README.md) · [Ders 8 →](ders-8.md)
