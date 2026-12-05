# 🗂️ Veri setleri

> Örnek senaryo: **Kadıköy Kent Platformu** — yeşil alanlar (`locations`), Marmara depremleri (`events`), Moda binaları (3D).

Bütün veriler ücretsiz ve açık kaynaklardan gelir. Her veri seti 5 MB altında tutulur; böylece Supabase ücretsiz planının proje başına 500 MB veritabanı sınırının çok altında kalınır.

| Veri | Ders | Kaynak | Lisans / koşul | Hazırlık |
|---|---|---|---|---|
| Altlık harita | Tümü | [OpenFreeMap](https://openfreemap.org) · `https://tiles.openfreemap.org/styles/liberty` | API anahtarı ve kayıt yok; OSM atfı zorunlu; hizmet "olduğu gibi" | Yok |
| Yeşil alanlar (79) | 2, 3, 4 | [OpenStreetMap](https://www.openstreetmap.org) (Overpass API), Kadıköy sınırı OSM relation 1276548 · alternatif: [İBB Açık Veri](https://data.ibb.gov.tr) | ODbL, "© OpenStreetMap katkıcıları" | `leisure=park|garden|playground`, `landuse=forest`; adı olanlar, alan merkezi nokta, EPSG:4326 |
| Deprem olayları (679) | 2, 4, 5, 6 | [EMSC FDSN olay servisi](https://www.seismicportal.eu/fdsnws/event/1/query?limit=10&format=json) (AFAD ve KOERI verisini de derler) | Kaynak gösterilerek serbest | Marmara kutusu, 4 Aralık 2021 – 4 Aralık 2026, M ≥ 2,5; zaman damgası UTC |
| Binalar (3.108) | 6 | [Overture Maps](https://docs.overturemaps.org/getting-data/overturemaps-py/) | ODbL (OSM kaynaklı), atıf zorunlu | `overturemaps download --bbox=29.020,40.975,29.040,40.990 -f geojson --type=building`; boş `height` için kat × 3 m, o da yoksa 12 m |
| Yollar ve sınırlar | Ödev (isteğe bağlı) | [Geofabrik Türkiye](https://download.geofabrik.de) | ODbL, OSM atfı | Kadıköy sınırı ve ana yollar |
| Yükselti (DEM) | 6 | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) · `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png` | Ücretsiz, anahtar gerekmez | MapLibre'de `encoding: 'terrarium'`; yavaş kalırsa MapTiler yedek |

Hazır dosyalar starter deposunda: `data/locations.geojson`, `data/events.geojson`, `data/seed.sql`, `public/data/moda_buildings.geojson`; kaynak ve varsayımlar `data/README.md`'de.

!!! note "Neden AFAD değil EMSC?"
    AFAD'ın açık deprem servisi (4 Aralık 2026 kontrolü) yalnızca yakın tarihleri döndürüyor; 5 yıllık seri bu yüzden EMSC'den alındı. Ders 5'teki K7 kontrolünde tarih ve konumu AFAD'ın [son depremler sayfasıyla](https://deprem.afad.gov.tr/last-earthquakes) karşılaştırın; büyüklükler kurumlar arasında birkaç onda bir fark edebilir. Bilinen olay: 23 Nisan 2025, Silivri açıkları, Mw 6,2.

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
