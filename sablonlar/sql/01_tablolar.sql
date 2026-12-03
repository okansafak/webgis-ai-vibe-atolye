-- Ders 2 · Tablolar (referans)
-- Atölyede bu SQL'i AI'a MCP ile ürettirip OKUYARAK onaylayın. Bu dosya karşılaştırma içindir.

create extension if not exists postgis with schema extensions;

create table if not exists public.locations (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    text,
  description text,
  created_at  timestamptz not null default now(),
  geom        geometry(Point, 4326) not null
);

create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text,
  category    text,
  magnitude   numeric,
  event_date  timestamptz not null,   -- her zaman UTC
  description text,
  geom        geometry(Point, 4326) not null
);

create index if not exists locations_geom_idx on public.locations using gist (geom);
create index if not exists events_geom_idx    on public.events    using gist (geom);
create index if not exists events_date_idx    on public.events (event_date);

-- Kontrol (salt okunur)
-- select count(*), ST_SRID(geom) from public.locations group by 2;
