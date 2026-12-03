# 🎓 Başlarken

> Atölye başlamadan önce yapman gerekenler. Hafta 0 Pazar akşamı kurulum gününde mentörler eksikleri birlikte tamamlar.

---

## 1. Hesaplar

- [ ] [GitHub](https://github.com) hesabı
- [ ] [Supabase](https://supabase.com) hesabı (ücretsiz plan yeterli)
- [ ] [Cloudflare](https://dash.cloudflare.com/sign-up) hesabı
- [ ] Atölyede kullanılacak AI kod asistanına erişim

## 2. Kurulumlar

| Araç | Kontrol komutu | Beklenen |
|---|---|---|
| [Node.js LTS](https://nodejs.org) | `node -v` | v20 veya üzeri |
| npm | `npm -v` | sürüm numarası |
| [Git](https://git-scm.com) | `git --version` | sürüm numarası |
| [VS Code](https://code.visualstudio.com) | — | ESLint, Prettier, GitLens eklentileri |
| Docker Desktop *(isteğe bağlı)* | `docker run hello-world` | "Hello from Docker!" |

Docker yalnızca Supabase'i yerelde çalıştırmak isteyen ileri katılımcılar için gerekir.

## 3. İlk depo

```bash
git config --global user.name "Adın Soyadın"
git config --global user.email "eposta@ornek.com"

# Starter deposunu GitHub'da fork'la, sonra:
git clone https://github.com/<kullanici-adin>/web-gis-vibe-starter.git
cd web-gis-vibe-starter
git checkout -b ilk-adim
echo "# Benim Web GIS uygulamam" >> README.md
git add . && git commit -m "İlk commit"
git push -u origin ilk-adim
```

- [ ] GitHub'da kendi commit'ini görüyorsun

## 4. Supabase geliştirme projesi ve MCP

- [ ] Supabase'de atölyeye özel **yeni bir geliştirme projesi** aç (bölge: Frankfurt)
- [ ] AI asistanına Supabase MCP'yi bu projeye kısıtlı olarak ekle → [MCP kurulumu](../mcp/kurulum.md)
- [ ] Test: AI'a *"Veritabanımda hangi tablolar var? MCP araçlarını kullan."* diye sor, cevap geliyor

> ⚠️ Gerçek ya da kişisel veri içeren bir projeyi MCP'ye bağlama. Ayrıntı: [MCP güvenliği](../mcp/guvenlik.md)

## 5. Ön izleme

- [ ] Paket 0 kurulum videoları
- [ ] Paket 1 ve Paket 2 videoları (Hafta 1 dersleri için)
- [ ] [Program](../genel/program.md) ve [proje modeli](../genel/proje-modeli.md) sayfaları

## 6. Takım ve tema

- [ ] Takımınla tanış, temanı seç
- [ ] Temadaki kendi sorunu bir cümleyle yaz: *"Bu uygulama şu soruyu cevaplıyor…"*

---

Takıldığın her yerde topluluk kanalına yaz; nöbetçi mentör 24 saat içinde cevaplar.
