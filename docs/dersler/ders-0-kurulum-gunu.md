# Ders 0 · Kurulum günü

> Hafta 0 · Pazar 20:30–22:30 · Yürüten: mentörler · Video: Paket 0 · Sunum: [ders-0.html](../sunumlar/ders-0.html)
> Eğitmen rehberi: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

---

## 📌 Proje bağlamı · Sprint 0

Kadıköy Belediyesi bir **Kent Platformu** istiyor: yeşil alanları, deprem verisini ve binaları tek bir web haritasında gösteren, halka açık bir uygulama. Önümüzdeki dört haftada siz bu projenin ekibisiniz. Eğitmen proje yöneticisi, AI yazılım ekibi.

Bugün **Sprint 0**: proje ortamının kurulması. Henüz harita yok, kod yok. Bugünün teslimatı hesaplar, erişimler ve araçlar. Gerçek projelerde de ilk iş budur: ekip çalışmaya başlamadan önce herkesin bilgisayarı, hesabı ve yetkisi hazır olmalı.

## 🎯 Çıkış kriteri

**Herkes Salı dersine çalışan bir kurulumla gelir:** Node, Git, VS Code, AI asistanı, GitHub'da ilk push, Supabase geliştirme projesi ve MCP bağlantısı.

## 📝 Gereksinim · kullanıcı hikâyesi

> **Bir proje ekibi üyesi olarak**, Salı'dan önce bütün araçlarımın, hesaplarımın ve erişimlerimin çalıştığını görmek istiyorum, **böylece** ilk sprint gününü kurulumla değil, haritayı üretmekle geçirebilirim.

**Kabul kriterleri**

| # | Kriter | Nasıl kontrol edilir? |
|---|---|---|
| K1 | Node, npm ve Git kurulu | Terminalde üç komut da bir sürüm numarası gösteriyor |
| K2 | VS Code ve AI asistanı çalışıyor | AI asistanı basit bir soruya cevap veriyor |
| K3 | GitHub'da kendi deposu ve ilk commit'i var | GitHub sayfasında kendi adıyla bir commit görünüyor |
| K4 | Supabase geliştirme projesi açık | Supabase panelinde proje görünüyor, içinde gerçek ya da kişisel veri yok |
| K5 | AI, MCP üzerinden veritabanına bağlanıyor | MCP test sorusuna cevap geliyor (boş liste de olabilir) |
| K6 | Hiçbir gizli anahtar paylaşılmadı | Sohbette, ekranda ya da GitHub'da service role key görünmüyor |
| K7 | Takım ve tema belli | Takım arkadaşlarını ve temasını söyleyebiliyor |

## ⏱️ Ders akışı

| Dakika | Biçim | Ne | 🎤 Eğitmen | 🛠️ Teknik asistan ve mentörler |
|---|---|---|---|---|
| 00–05 | Slayt | Hoş geldiniz, gruplar ve takımların tanışması | Proje ekibi benzetmesini ve Sprint 0'ı anlatır | Katılımcı listesini açar |
| 05–10 | Slayt | **Sahadan vaka** | Vakayı anlatır | Sohbeti izler |
| 10–50 | Canlı | Kontrol listesi: Node, Git, VS Code, AI asistanı, GitHub hesabı. Herkes ekranını gösterir, sorunlu olanlar alt odaya alınır | K1–K2 için ✅ / ❌ sayımı yapar | Mentörler ve yardımcılar sorunları alt odada çözer |
| 50–80 | Canlı | Starter deposunu fork'lama, klonlama, ilk commit ve push | K3'ü kontrol ettirir: "GitHub'da commit'inizi görüyor musunuz?" | Mentörler komutları gösterir, push hatalarını çözer |
| 80–110 | Canlı | Supabase geliştirme projesi, MCP bağlantısı ve test sorusu | Test sorusunu ve onay sorularını sesli okur | Mentörler bağlantıyı kurar, yetkilendirme sorunlarını çözer |
| 110–120 | Takım | Takım içi tema seçimi, Salı dersine hazırlık | Kurulumu bitmeyenlerin listesini alır | Ek oturum için nöbetçi mentörü ayarlar |

> Sahadan vaka için hoş geldiniz bölümü 5 dakikaya indirildi; takımların ayrıntılı tanışması 110–120 bölümündeki takım çalışmasına kayabilir.

!!! info "Starter deposu herkese açık"
    Depo: [`okansafak/web-gis-vibe-starter`](https://github.com/okansafak/web-gis-vibe-starter) (`main` + bütün `lesson-N-step-K`, `lesson-N-done`, `week-N` dalları). Depo ve dalları herkese açıktır; katılımcılar doğrudan fork'layabilir. Bkz. [Starter deposu](../egitmen/starter-deposu.md).

## 🏗️ Sahadan vaka (5 dk)

!!! example "Örnek vaka · 'Sunucular gelince başlarız'"
    **Proje:** Bir büyükşehir altyapı birimi için web tabanlı CBS portalı (2010'ların başı).
    **Ne isteniyordu?** Sözleşme imzalanır imzalanmaz geliştirmeye başlanması; iş planında ilk haftadan itibaren veri entegrasyonu vardı.
    **Ne oldu?** Sunucu hesapları, VPN erişimi ve veritabanı yetkileri üç ayrı birimin onayını bekledi. Kimse bunun sahibi değildi. Ekip ilk iki haftayı kurulum ve izin beklemekle geçirdi, ilk demo ertelendi ve proje takvimi baştan kaydı.
    **Ders:** Ortam hazırlığı da bir teslimattır: bir kontrol listesi, bir sahibi ve bir son tarihi olur. Bugünkü kontrol listesi tam bu yüzden var ve bu yüzden Salı dersine kurulumu bitmemiş kimse girmiyor.

> Eğitmen bu kutuyu kendi deneyimiyle değiştirebilir. Şablon: [Sahadan vaka kutusu](../egitmen/kod-bilmeyen-egitmen.md#sahadan-vaka-kutusu)

## 🎬 Paket 0 videoları (adımlarla eşleşme)

Paket 0 kurulum gününden önce izlenir; derste tekrar anlatılmaz, takılan katılımcı ilgili videoya yönlendirilir.

| Canlı adım | Video | Kriter |
|---|---|---|
| Kontrol listesi (10–50) | 0.1 Node.js ve Git · 0.2 VS Code ve AI asistanı | K1, K2 |
| İlk commit ve push (50–80) | 0.3 GitHub hesabı ve ilk push | K3 |
| — (isteğe bağlı) | 0.4 Docker Desktop | — |
| Supabase ve MCP (80–110) | 0.5 Supabase ve Cloudflare hesapları · 0.6 MCP bağlantıları | K4, K5, K6 |

## 🧾 MCP test sorusu

Kurulumun son adımında AI'a şu soru sorulur:

```text
Veritabanımda hangi tablolar var? MCP araçlarını kullan.   ← K5
```

**Onaylamadan önce sor:** AI bir MCP aracını çalıştırmak için onay isterse eğitmen ya da mentör şu soruları sesli okur:

- Hangi projeye bağlanıyor? Supabase panelindeki **geliştirme projesinin** adı mı?
- Sadece listeleme mi yapıyor, yoksa bir şey oluşturuyor ya da siliyor mu? İstekte `DROP` ya da `DELETE` var mı?
- Bir anahtar ya da şifre istiyor mu? Service role key isterse **reddedin.** Bkz. [MCP güvenliği](../mcp/guvenlik.md).

## ✅ Sonuç denetimi · eğitmen ve katılımcılar

Kod okumadan, ekrana bakarak:

- [ ] **K1** Terminalde Node, npm ve Git sürümleri görünüyor
- [ ] **K2** AI asistanı cevap veriyor
- [ ] **K3** GitHub'da kendi commit'i görünüyor
- [ ] **K4** Supabase panelinde geliştirme projesi açık, gerçek veri yok
- [ ] **K5** MCP test sorusuna cevap geldi
- [ ] **K6** Hiçbir yerde service role key paylaşılmadı
- [ ] **K7** Takım ve tema belli

✅ **Kontrol noktası:** MCP test sorusuna cevap alanlar sohbete ✅ yazsın.

## 🔍 Teknik kontrol · teknik asistan ve mentörler

Katılımcı listesi [Başlarken](../katilimci/baslarken.md) sayfasıdır. Mentörler her katılımcı için şunları işaretler:

- [ ] `node -v`, `npm -v`, `git --version` sürüm döndürüyor
- [ ] AI asistanı basit bir soruya cevap veriyor (OpenCode kullananlar: [kurulum](../araclar/opencode.md), `/models` ile ücretsiz model seçili)
- [ ] GitHub'da kendi commit'i görünüyor
- [ ] Supabase geliştirme projesi açık (gerçek veri içermeyen)
- [ ] MCP test sorusu cevaplanıyor: *"Veritabanımda hangi tablolar var? MCP araçlarını kullan."*

## 🎚️ Görevler · karışık grup

| | Görev | Başarı ölçütü |
|---|---|---|
| **Temel** | Kontrol listesini eksiksiz tamamla | K1–K7 karşılandı |
| **İleri** | Takımın teması için ilk kullanıcı hikâyesini ("Bir … olarak … istiyorum, böylece …") ve en az üç kabul kriterini yaz. Sonra AI'a "Bu hikâyede belirsiz olan ne?" diye sor ve cevaba göre hikâyeyi düzelt | Hikâye ve kriterler takımın README'sinde, AI'ın bulduğu belirsizlikler giderilmiş |

## ⚠️ Sık sorunlar

| Belirti | Neden | Çözüm | Kim |
|---|---|---|---|
| `node` tanınmıyor | Kurulumdan sonra terminal yeniden açılmamış | Terminali kapatıp aç; Windows'ta PATH'i kontrol et | Mentör |
| `git push` kimlik soruyor, şifre kabul edilmiyor | GitHub artık şifreyle push'a izin vermiyor | GitHub CLI (`gh auth login`) ya da kişisel erişim tokenı | Mentör |
| MCP araçları görünmüyor | OAuth onayı verilmemiş ya da istemci yeniden başlatılmamış | Bağlantıyı yeniden yetkilendir, istemciyi yeniden başlat | Asistan / mentör |
| Kurumsal bilgisayarda kurulum engelli | Yönetici izni yok | Kişisel bilgisayar ya da GitHub Codespaces | Mentör |
| AI ya da bir rehber service role key istiyor | Tam yetkili anahtar gereksiz yere isteniyor | Reddedin; MCP OAuth ile bağlanır, anahtar paylaşılmaz | Eğitmen |
| MCP'nin bağlandığı proje, paneldeki geliştirme projesi değil | Bağlantı adresinde başka bir proje seçilmiş | Bağlantıyı kesin, geliştirme projesiyle yeniden kurun | Eğitmen fark eder / mentör düzeltir |

**B planı:** Kurulumu bitmeyenler için Pazartesi akşamı nöbetçi mentörle 30 dakikalık ek oturum açılır. **Salı dersine kurulumu bitmemiş kimse girmemelidir.**

## 📝 Salı'ya hazırlık

1. Kontrol listesinde eksik varsa Pazartesi akşamı nöbetçi mentörle tamamla
2. Paket 1 videolarını izle: Vibe Coding, prompt, Git, React + Vite
3. Takımının temasını ve sorununu bir cümleyle söyleyebilecek hâle getir

_Salı 20:30 · Ders 1: Proje iskeleti ve ilk harita_

---

[← Dersler](README.md) · [Ders 1 →](ders-1.md)
