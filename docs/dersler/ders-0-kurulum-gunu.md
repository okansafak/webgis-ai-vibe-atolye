# Ders 0 · Kurulum günü

> Hafta 0 · Pazar 20:30–22:30 · Yürüten: mentörler · Video: Paket 0

---

## 🎯 Çıkış kriteri

**Herkes Salı dersine çalışan bir kurulumla gelir:** Node, Git, VS Code, AI asistanı, GitHub'da ilk push, Supabase geliştirme projesi ve MCP bağlantısı.

## ⏱️ Akış

| Dakika | Ne | Yürüten |
|---|---|---|
| 00–10 | Hoş geldiniz, gruplar ve takımların tanışması | Ana eğitmen |
| 10–50 | Kontrol listesi: Node, Git, VS Code, AI asistanı, GitHub hesabı. Herkes ekranını gösterir, sorunlu olanlar alt odaya alınır | Mentörler ve yardımcılar |
| 50–80 | Starter deposunu fork'lama, klonlama, ilk commit ve push | Mentörler |
| 80–110 | Supabase geliştirme projesi, MCP bağlantısı ve test sorusu | Mentörler |
| 110–120 | Takım içi tema seçimi, Salı dersine hazırlık | Takımlar |

## ✅ Kontrol listesi

Katılımcı listesi [Başlarken](../katilimci/baslarken.md) sayfasıdır. Mentörler her katılımcı için şunları işaretler:

- [ ] `node -v`, `npm -v`, `git --version` sürüm döndürüyor
- [ ] AI asistanı basit bir soruya cevap veriyor
- [ ] GitHub'da kendi commit'i görünüyor
- [ ] Supabase geliştirme projesi açık (gerçek veri içermeyen)
- [ ] MCP test sorusu cevaplanıyor: *"Veritabanımda hangi tablolar var? MCP araçlarını kullan."*

## ⚠️ Sık sorunlar

| Belirti | Neden | Çözüm |
|---|---|---|
| `node` tanınmıyor | Kurulumdan sonra terminal yeniden açılmamış | Terminali kapatıp aç; Windows'ta PATH'i kontrol et |
| `git push` kimlik soruyor, şifre kabul edilmiyor | GitHub artık şifreyle push'a izin vermiyor | GitHub CLI (`gh auth login`) ya da kişisel erişim tokenı |
| MCP araçları görünmüyor | OAuth onayı verilmemiş ya da istemci yeniden başlatılmamış | Bağlantıyı yeniden yetkilendir, istemciyi yeniden başlat |
| Kurumsal bilgisayarda kurulum engelli | Yönetici izni yok | Kişisel bilgisayar ya da GitHub Codespaces |

Kurulumu bitmeyenler için Pazartesi akşamı nöbetçi mentörle 30 dakikalık ek oturum açılır. **Salı dersine kurulumu bitmemiş kimse girmemelidir.**
