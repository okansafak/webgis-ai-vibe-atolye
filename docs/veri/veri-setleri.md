# 🗂️ Veri setleri

> Örnek senaryo: **Kadıköy Kent Platformu** — yeşil alanlar (`locations`), Marmara depremleri (`events`), Moda binaları (3D).

Bütün veriler ücretsiz ve açık kaynaklardan gelir. Her veri seti 5 MB altında tutulur; böylece Supabase ücretsiz planının proje başına 500 MB veritabanı sınırının çok altında kalınır.

| Veri | Ders | Kaynak | Lisans / koşul | Hazırlık |
|---|---|---|---|---|
| Altlık harita | Tümü | [OpenFreeMap](https://openfreemap.org) · `https://tiles.openfreemap.org/styles/liberty` | API anahtarı ve kayıt yok; OSM atfı zorunlu; hizmet "olduğu gibi" | Yok |
| Yeşil alanlar | 2, 3, 4 | [İBB Açık Veri Portalı](https://data.ibb.gov.tr) · yedek: [Kadıköy Açık Veri](https://acikveri.kadikoy.bel.tr) | İBB Açık Veri Lisansı, kaynak gösterilir | QGIS'te Kadıköy'e kırp, kategori alanını sadeleştir, EPSG:4326 GeoJSON |
| Deprem olayları | 2, 4, 5, 6 | [AFAD Deprem Kataloğu](https://deprem.afad.gov.tr/event-service) | Kamu verisi; kaynak gösterilir, kullanım koşulları kontrol edilir | Marmara, son 5 yıl, M ≥ 2,5; zaman damgası ISO/UTC |
| Binalar | 6 | [Overture Maps](https://docs.overturemaps.org/getting-data/overturemaps-py/) | Katmana göre ODbL/CDLA, atıf zorunlu | `overturemaps download --bbox=... -f geojson --type=building`; boş `height` için kat × 3 m |
| Yollar ve sınırlar | 3, 4 | [Geofabrik Türkiye](https://download.geofabrik.de) | ODbL, OSM atfı | Kadıköy sınırı ve ana yollar |
| Yükselti (DEM) | 6 | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) · `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png` | Ücretsiz, anahtar gerekmez | MapLibre'de `encoding: 'terrarium'`; yavaş kalırsa MapTiler yedek |

## Hazırlık örnekleri

```bash
# Moda çevresi binalar (bbox: batı, güney, doğu, kuzey)
pip install overturemaps
overturemaps download --bbox=29.020,40.975,29.040,40.990 -f geojson --type=building -o moda_buildings.geojson

# GeoJSON → SQL (GDAL kuruluysa)
ogr2ogr -f PGDUMP seed_locations.sql locations.geojson -nln locations -lco GEOMETRY_NAME=geom -t_srs EPSG:4326
```

## Kurallar

- Her veri dosyasının yanında kaynak, indirme tarihi ve lisansı yazan bir `README.md` bulunur.
- Kişisel veri (ad, telefon, adres) içeren veri setleri kullanılmaz.
- Uygulamanın haritasında veri kaynaklarının atfı gösterilir.
