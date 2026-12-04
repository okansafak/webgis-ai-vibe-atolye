# 🏗️ Uygulama mimarisi

```mermaid
flowchart LR
  U[Tarayıcı<br/>React + MapLibre] -- "supabase-mvt://z/x/y" --> P[addProtocol]
  P -- "GET /rest/v1/rpc/locations_mvt" --> API[Supabase API]
  U -- "supabase-js<br/>sorgu, RPC, Auth" --> API
  API --> DB[(PostgreSQL + PostGIS<br/>RLS politikaları)]
  U -- "Altlık stil ve karolar" --> OFM[OpenFreeMap]
  U -- "DEM karoları" --> AWS[AWS Terrain Tiles]
  GH[GitHub] -- "push" --> CF[Cloudflare Workers<br/>Static Assets]
  CF -- "canlı adres" --> U
  AI[AI asistanı] -. "MCP" .-> API
  AI -. "MCP" .-> CF
```

## Katmanlar

| Katman | Teknoloji | Görev |
|---|---|---|
| Arayüz | React + Vite + TypeScript | Bileşenler: harita, katman paneli, arama, detay paneli, dashboard, Story Map |
| Harita | MapLibre GL JS | Vektör ve raster katmanlar, etkileşim, 3D arazi |
| Altlık | OpenFreeMap | API anahtarı gerektirmeyen vektör altlık |
| Veri servisi | PostGIS MVT fonksiyonları | Tabloları z/x/y vektör karolarına dönüştürür |
| Backend | Supabase | REST API, RPC, kimlik doğrulama |
| Güvenlik | PostgreSQL RLS | Satır düzeyinde okuma ve yazma kuralları |
| Analiz | Turf.js ve PostGIS | Buffer, alan, uzunluk, mesafe |
| Yayın | Cloudflare Workers Static Assets | `dist/` klasörünün canlı adreste sunulması |
| Geliştirme | AI asistanı + MCP | Migration, sorgu, güvenlik denetimi, build ve log okuma |

## Veri modeli

```sql
locations (id uuid, name text, category text, description text,
           created_at timestamptz, owner_id uuid, geom geometry(Point,4326))

events    (id uuid, title text, category text, magnitude numeric,
           event_date timestamptz, description text, geom geometry(Point,4326))

profiles  (id uuid → auth.users, email text, role text 'admin' | 'user')
```

Referans SQL dosyaları: [`sablonlar/sql/`](https://github.com/okansafak/webgis-ai-vibe-atolye/tree/main/sablonlar/sql)

## Güvenlik ilkeleri

1. Tarayıcıda yalnızca **anon key** bulunur; erişim kararını RLS verir.
2. **Service role key** hiçbir zaman frontend'e, GitHub'a ya da AI sohbetine girmez.
3. MVT ve istatistik fonksiyonları `SECURITY INVOKER` olarak yazılır.
4. Rol bilgisi `profiles` tablosunda tutulur; kullanıcı kendi rolünü değiştiremez.
5. Supabase MCP yalnızca geliştirme projesine bağlanır. Ayrıntı: [MCP güvenliği](../mcp/guvenlik.md)
