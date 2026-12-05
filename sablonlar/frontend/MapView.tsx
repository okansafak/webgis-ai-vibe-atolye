// Ders 1–3 · Harita bileşeni iskeleti (referans)
// Kontrol: useRef, tek seferlik useEffect, temizlikte map.remove(), CSS importu, kabın yüksekliği
import { useEffect, useRef } from 'react';
// MapLibre 6'da varsayılan (default) dışa aktarım yok; ad alanı importu 5 ve 6'da çalışır.
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { registerSupabaseMvt, locationsSource, locationsLayer } from './supabaseMvt';

registerSupabaseMvt();

type Props = { onSelect?: (props: Record<string, unknown>) => void };

export default function MapView({ onSelect }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  // onSelect her render'da değişebilir; effect'i yeniden kurmadan güncel tutmak için ref.
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    if (!container.current) return;
    const map = new maplibregl.Map({
      container: container.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [29.03, 40.99], // Kadıköy (boylam, enlem)
      zoom: 13,
    });
    mapRef.current = map;
    map.addControl(new maplibregl.NavigationControl(), 'top-right');

    let hoveredId: string | number | undefined;

    map.on('load', () => {
      map.addSource('locations', locationsSource);
      map.addLayer(locationsLayer);
    });

    map.on('mousemove', 'locations', (e) => {
      const f = e.features?.[0];
      if (!f) return;
      if (hoveredId !== undefined)
        map.setFeatureState({ source: 'locations', sourceLayer: 'locations', id: hoveredId }, { hover: false });
      hoveredId = f.id;
      map.setFeatureState({ source: 'locations', sourceLayer: 'locations', id: hoveredId! }, { hover: true });
      map.getCanvas().style.cursor = 'pointer';
    });

    map.on('mouseleave', 'locations', () => {
      if (hoveredId !== undefined)
        map.setFeatureState({ source: 'locations', sourceLayer: 'locations', id: hoveredId }, { hover: false });
      hoveredId = undefined;
      map.getCanvas().style.cursor = '';
    });

    map.on('click', 'locations', (e) => {
      const f = e.features?.[0];
      if (!f) return;
      new maplibregl.Popup()
        .setLngLat(e.lngLat)
        .setText(`${f.properties?.name ?? ''} · ${f.properties?.category ?? ''}`) // setHTML değil
        .addTo(map);
      onSelectRef.current?.(f.properties ?? {});
    });

    return () => {
      map.remove(); // temizlik: olmazsa geliştirmede haritalar üst üste oluşur
      mapRef.current = null;
    };
  }, []);

  return <div ref={container} style={{ position: 'absolute', inset: 0 }} />;
}
