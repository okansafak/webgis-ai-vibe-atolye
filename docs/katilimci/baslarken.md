# 🎓 Başlarken

> Atölye başlamadan önce yapman gerekenler. Hafta 0 Pazar akşamı kurulum gününde mentörler eksikleri birlikte tamamlar.

---

## 0. Bu atölyede nasıl çalışıyoruz? { #nasil-calisiyoruz }

Dört hafta boyunca bir **proje ekibisin.** Canlı derslerde hep birlikte Kadıköy Belediyesi için **Kadıköy Kent Platformu**'nu geliştiriyoruz; ödevlerde aynı özellikleri kendi tema verine uyguluyorsun. Her hafta bir sprinttir: Hafta 0 kurulum (Sprint 0), Hafta 1–4 dört sprint, Hafta 5 final ise **kabul toplantısı**.

| Gerçek bir CBS projesinde | Bu atölyede |
|---|---|
| Proje yöneticisi / ürün sahibi | **Ana eğitmen.** 10 yılı aşkın CBS projesi deneyimiyle ne istendiğini netleştirir, teslim edileni denetler. Kod yazmaz. |
| Yazılım ekibi | **AI kod asistanı.** Kodu o yazar. |
| Teknik lider | **Teknik asistan.** Canlı derste kod ve kurulum sorunlarını çözer, teknik kontrolü yapar. |
| Teknik şartname, kullanıcı hikâyesi | **Prompt** |
| Kabul testi | **Sonuç denetimi** |
| Proje ekibi üyesi | **Sen.** Gereksinimi yazar, AI'dan plan alır, sonucu denetlersin. |

**Kod bilmen gerekmiyor.** Bu atölyede öğrendiğin asıl beceri, iyi bir gereksinim yazmak (kullanıcı hikâyesi + kabul kriterleri K1, K2, …) ve teslim edileni kod okumadan denetlemek. Her adımın sonunda dört soru sorarız:

1. **Ne istedik?** Kabul kriterleri neydi?
2. **Ne görüyoruz?** Tarayıcıda dene: tıkla, filtrele, yakınlaştır.
3. **Veri doğru mu?** Bildiğin bir yer doğru konumda mı, sayılar mantıklı mı?
4. **AI neyi değiştirdi?** AI'a sor: hangi dosyalara dokundu, istemediğin bir şey ekledi mi?

Grup karışık: kimimiz kod yazıyor, kimimiz hiç yazmadı. Bu yüzden her derste **temel** ve **ileri** görevler var. Temel görevler kod okumadan tamamlanır; ileri görevler kod merakı olanlar ya da daha fazlasını isteyenler içindir. İkisi de değerlidir, değerlendirmede kod yazmak ayrıca puan getirmez.

## 1. Hesaplar

- [ ] [GitHub](https://github.com) hesabı
- [ ] [Supabase](https://supabase.com) hesabı (ücretsiz plan yeterli)
- [ ] [Cloudflare](https://dash.cloudflare.com/sign-up) hesabı
- [ ] Atölyede kullanılacak AI kod asistanına erişim (ücretsiz seçenek: [OpenCode](../araclar/opencode.md) + OpenCode hesabı)

## 2. Kurulumlar

| Araç | Kontrol komutu | Beklenen |
|---|---|---|
| [Node.js LTS](https://nodejs.org) | `node -v` | v22 veya üzeri (en az 20.19; Vite 8 bunu ister) |
| npm | `npm -v` | sürüm numarası |
| [Git](https://git-scm.com) | `git --version` | sürüm numarası |
| [VS Code](https://code.visualstudio.com) | — | Oxc (oxlint), Prettier, GitLens eklentileri |
| [OpenCode](../araclar/opencode.md) *(terminal AI asistanı)* | `opencode` | Tam ekran arayüz açılıyor |
| Docker Desktop *(isteğe bağlı)* | `docker run hello-world` | "Hello from Docker!" |

Docker yalnızca Supabase'i yerelde çalıştırmak isteyen ileri katılımcılar için gerekir.

## 3. İlk depo

> **Starter deposu:** [github.com/okansafak/web-gis-vibe-starter](https://github.com/okansafak/web-gis-vibe-starter). Sağ üstteki **Fork** düğmesiyle kendi hesabına kopyala. Depo herkese açıktır; sayfa açılmıyorsa önce GitHub oturumunu kontrol et.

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
- [ ] Uygulamanın ilk kullanıcı hikâyesini yaz: *"Bir … olarak, … istiyorum, böylece …"* Ödevlerde bu hikâyeleri GitHub'da **Kullanıcı hikâyesi** issue'su olarak açacaksın ([ödev teslimi](odev-teslim.md))

---

Takıldığın her yerde topluluk kanalına yaz; nöbetçi mentör 24 saat içinde cevaplar.
