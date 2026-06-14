import { useEffect, useRef } from 'react';
import Feature, { type FeatureLike } from 'ol/Feature';

import Map from 'ol/Map';
import View from 'ol/View';
import Overlay from 'ol/Overlay';

import OSM from 'ol/source/OSM';
import TileLayer from 'ol/layer/Tile';

import { fromLonLat, transformExtent } from 'ol/proj';
import { createAirportLayer } from '../components/Map/AirportLayer';
import { usePopup } from '../context/PopupContext';

const philippinesExtent = transformExtent(
  [116.8, 4.5, 126.8, 21.5],
  'EPSG:4326',
  'EPSG:3857'
);

export function useMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const { setSelectedFeature } = usePopup();

  useEffect(() => {
    if (!containerRef.current) return;
    if (!overlayRef.current) return;

    const view = new View({
      center: fromLonLat([121, 12]),
      minZoom: 6,
      maxZoom: 18,
    });

    view.fit(philippinesExtent, {
      padding: [20, 20, 20, 20],
    });

    /**
     * Create an overlay to anchor the popup to the map.
     */
    const overlay = new Overlay({
      element: overlayRef.current,
      autoPan: {
        animation: {
          duration: 250,
        },
      },
    });

    const map = new Map({
      target: containerRef.current,
      overlays: [overlay],
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view,
      // Pass an empty array to remove all controls
      controls: [] 
    });

    createAirportLayer().then((airportLayer) => {
      map.addLayer(airportLayer);
    });

    const clickListener = map.on('singleclick', (event) => {
      const clickedFeature: FeatureLike | undefined = map.forEachFeatureAtPixel(
        event.pixel,
        (f) => f
      );

      if (clickedFeature) {
        overlayRef.current!.style.display = 'block';
        overlay.setPosition(event.coordinate);
        setSelectedFeature(clickedFeature as Feature);
      } else {
        overlayRef.current!.style.display = 'none';
        overlay.setPosition(undefined);
        setSelectedFeature(null);
      }
    });

    const pointermoveListener = map.on('pointermove', (event) => {
      let hit = false;

      map.forEachFeatureAtPixel(event.pixel, (_feature, layer) => {
        if (layer?.get('isAirport')) {
          hit = true;
        }
      });

      map.getTargetElement().style.cursor = hit
        ? 'pointer'
        : '';
    });

    return () => {
      map.un('pointermove', pointermoveListener as unknown as (event: any) => void);
      map.un('singleclick', clickListener as unknown as (event: any) => void);
      map.dispose();
    };
  }, []);

  return {
    containerRef, 
    overlayRef
  };
}
