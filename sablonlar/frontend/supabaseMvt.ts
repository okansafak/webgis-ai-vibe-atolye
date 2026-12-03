// Ders 2 · Supabase MVT fonksiyonlarını MapLibre'ye bağlayan özel protokol (referans)
// Kullanım: tiles: ['supabase-mvt://locations_mvt/{z}/{x}/{y}']
import maplibregl from 'maplibre-gl';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

/**
 * @param getAccessToken Giriş yapmış kullanıcının JWT'sini döndürür (Ders 7).
 *                       Yoksa istek anonim gider ve RLS'in anon kuralları geçerli olur.
 */
export function registerSupabaseMvt(getAccessToken?: () => string | undefined) {
  maplibregl.addProtocol('supabase-mvt', async (params, abortController) => {
    const m = params.url.match(/^supabase-mvt:\/\/(\w+)\/(\d+)\/(\d+)\/(\d+)/);
    if (!m) throw new Error(`Geçersiz MVT adresi: ${params.url}`);
    const [, fn, z, x, y] = m;

    const headers: Record<string, string> = {
      apikey: ANON_KEY,
      Accept: 'application/octet-stream', // ikili karo iste; yoksa metin (hex) gelir
    };
    const token = getAccessToken?.();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}?z=${z}&x=${x}&y=${y}`, {
      headers,
      signal: abortController.signal,
    });
    if (!res.ok) throw new Error(`MVT isteği başarısız: ${res.status}`);
    return { data: await res.arrayBuffer() };
  });
}

// Kaynak ve katman örneği
export const locationsSource: maplibregl.VectorSourceSpecification = {
  type: 'vector',
  tiles: ['supabase-mvt://locations_mvt/{z}/{x}/{y}'],
  promoteId: 'id', // uuid ile feature-state için
  minzoom: 0,
  maxzoom: 16,
};

export const locationsLayer: maplibregl.CircleLayerSpecification = {
  id: 'locations',
  type: 'circle',
  source: 'locations',
  'source-layer': 'locations', // ST_AsMVT(..., 'locations') ile aynı olmalı
  paint: {
    'circle-radius': ['case', ['boolean', ['feature-state', 'hover'], false], 9, 6],
    'circle-color': [
      'match', ['get', 'category'],
      'park', '#1EBE0A',
      'koru', '#157A07',
      /* diğer */ '#F29100',
    ],
    'circle-stroke-color': '#FFFCFA',
    'circle-stroke-width': 1.5,
  },
};
