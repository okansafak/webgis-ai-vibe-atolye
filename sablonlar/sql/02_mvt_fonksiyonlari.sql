-- Ders 2, 4, 5 · MVT ve istatistik fonksiyonları (referans)
-- Kontrol edilecekler: integer parametreler, SECURITY INVOKER, STABLE, GIST indeksini kullanan && filtresi.

-- Yeşil alanlar
create or replace function public.locations_mvt(z integer, x integer, y integer)
returns bytea
language sql
stable
security invoker
set search_path = public, extensions
as $$
  with bounds as (
    select ST_TileEnvelope(z, x, y) as geom
  ),
  mvtgeom as (
    select l.id::text as id, l.name, l.category,
           ST_AsMVTGeom(ST_Transform(l.geom, 3857), b.geom, 4096, 64, true) as geom
    from public.locations l, bounds b
    where l.geom && ST_Transform(b.geom, 4326)
  )
  select ST_AsMVT(mvtgeom.*, 'locations', 4096, 'geom') from mvtgeom;
$$;

-- Not: id uuid olduğu için ST_AsMVT'nin feature id parametresi (yalnızca tam sayı) kullanılmaz.
-- MapLibre kaynağında promoteId: 'id' verilerek feature-state yine çalışır.

-- Depremler (zaman alanı t = milisaniye)
-- magnitude numeric MVT'de metin olarak kodlanır; stil sayı beklediği için float8'e çevrilir.
create or replace function public.events_mvt(z integer, x integer, y integer)
returns bytea
language sql
stable
security invoker
set search_path = public, extensions
as $$
  with bounds as (
    select ST_TileEnvelope(z, x, y) as geom
  ),
  mvtgeom as (
    select e.id::text as id, e.magnitude::float8 as magnitude,
           (extract(epoch from e.event_date) * 1000)::bigint as t,
           ST_AsMVTGeom(ST_Transform(e.geom, 3857), b.geom, 4096, 64, true) as geom
    from public.events e, bounds b
    where e.geom && ST_Transform(b.geom, 4326)
  )
  select ST_AsMVT(mvtgeom.*, 'events', 4096, 'geom') from mvtgeom;
$$;

-- Ders 4 · KPI
create or replace function public.event_stats(min_mag numeric default 0)
returns table (toplam bigint, en_buyuk numeric, son_30_gun bigint)
language sql stable security invoker set search_path = public
as $$
  select count(*),
         max(magnitude),
         count(*) filter (where event_date > now() - interval '30 days')
  from public.events
  where magnitude >= min_mag;
$$;

-- Ders 4 · Aylık dağılım
create or replace function public.events_by_month(min_mag numeric default 0)
returns table (ay date, sayi bigint)
language sql stable security invoker set search_path = public
as $$
  select date_trunc('month', event_date)::date, count(*)
  from public.events
  where magnitude >= min_mag
  group by 1 order by 1;
$$;

-- Ders 4 · Buffer içindeki depremler (Turf sonucuyla karşılaştırma için)
create or replace function public.events_within(lon double precision, lat double precision, meters double precision)
returns bigint
language sql stable security invoker set search_path = public, extensions
as $$
  select count(*)
  from public.events
  where ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint(lon, lat), 4326)::geography, meters);
$$;

-- API erişimi: yeni projelerde fonksiyonlar da kendiliğinden açılmaz; çağırma izni açıkça verilir.
grant execute on function public.locations_mvt(integer, integer, integer),
                          public.events_mvt(integer, integer, integer),
                          public.event_stats(numeric),
                          public.events_by_month(numeric),
                          public.events_within(double precision, double precision, double precision)
  to anon, authenticated;

-- Testler
-- select length(public.locations_mvt(13, 4756, 3071));
-- select * from public.event_stats(2.5);
-- select public.events_within(29.03, 40.99, 5000);
