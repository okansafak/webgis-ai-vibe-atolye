# 🧭 Mentör hazırlığı

Önceki atölye ağırlıklı olarak PostGIS, GeoServer ve OpenLayers üzerine kuruluydu. Bu atölyede React, Supabase, MapLibre ve MCP kullanılıyor. Hazırlık süreci bu farkı kapatmak için tasarlandı.

Bir fark daha var: bu atölyenin **ana eğitmeni kod yazmayabilir.** Ders, bir proje ekibinin sprinti gibi yürür: eğitmen proje yöneticisidir, AI yazılım ekibidir, teknik asistan ve mentörler teknik liderliği üstlenir. Mentörlerin bu iş bölümünü baştan bilmesi gerekir. Önce okuyun: [Kod bilmeyen eğitmen için](../egitmen/kod-bilmeyen-egitmen.md)

| Ne zaman | Adım |
|---|---|
| Başlangıçtan 4 hafta önce | Mezun çağrısı ve formu: rol tercihi, uygun akşamlar, teknik seviye |
| 3 hafta önce | **Mentör onboarding** (20:30–22:00): müfredat, mentörlük ilkeleri, kod inceleme listesi, MCP güvenliği |
| 3–1 hafta önce | Mentörler starter deposunu `week-1`'den `week-4`'e kadar kendileri tamamlar ve takıldıkları yerleri not eder |
| 2 hafta önce | Teknik asistanlar belirlenir; her biri ana eğitmenle tanışır ve ilk dersi birlikte bir kez prova eder |
| 1 hafta önce | **Kuru prova:** mentörler kendi aralarında Hafta 1 Pazar oturumunu (sprint demosu ve kabul toplantısı) dener |
| Program boyunca | Her ders öncesi eğitmen + teknik asistan 30 dk prova; her Pazar oturumundan sonra 15 dk değerlendirme; özel mentör kanalı |

## Onboarding gündemi (90 dk)

1. Atölye modeli: proje ekibi benzetmesi, sprintler ve haftalık ritim (10 dk)
2. Rollerin dağıtımı, teknik asistanların ve grupların açıklanması (10 dk)
3. Mentörlük ilkeleri, karışık grupla çalışma ve zor durum örnekleri (20 dk)
4. Kod inceleme listesinin gerçek bir PR üzerinde yürütülmesi: önce ✅ sonuç denetimi, sonra 🔍 teknik kontrol (25 dk)
5. MCP güvenliği ve "otomatik onay kapalı" kuralı (15 dk)
6. Soru-cevap (10 dk)

## Kendini kontrol et

- [ ] Starter deposunu `week-4`'e kadar kendim tamamladım
- [ ] Sonuç denetiminin dört sorusunu (Ne istedik? Ne görüyoruz? Veri doğru mu? AI neyi değiştirdi?) kod açmadan bir PR üzerinde uygulayabiliyorum
- [ ] Bir kullanıcı hikâyesinin kabul kriterlerine bakarak Pazar demosunda "kabul" ya da "revize" diyebiliyorum
- [ ] Supabase MCP'yi geliştirme projeme kısıtlı olarak bağladım
- [ ] Bir MVT fonksiyonunda `SECURITY INVOKER`'ın neden gerekli olduğunu anlatabiliyorum
- [ ] RLS'te "kullanıcı kendini admin yapabiliyor" açığını gösterebiliyorum
- [ ] Cloudflare'e bir kez deploy ettim
- [ ] (Teknik asistansam) Hazır dalları (`lesson-N-step-K`) biliyorum ve ekran paylaşımını eğitmenden devralmayı denedim
