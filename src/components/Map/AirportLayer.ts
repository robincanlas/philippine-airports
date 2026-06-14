import GeoJSON from 'ol/format/GeoJSON';
import VectorSource from 'ol/source/Vector';
import VectorLayer from 'ol/layer/Vector';
import AirportStyle from './AirportStyle';

export async function createAirportLayer() {
  const response = await fetch('/airports-philippines.geojson');

  const geojson = await response.json();

  const source = new VectorSource({
    features: new GeoJSON().readFeatures(
      geojson,
      {
        featureProjection: 'EPSG:3857'
      }
    )
  });

  const layer = new VectorLayer({
    source,
    style: AirportStyle['icon']
  });

  layer.set('isAirport', true);

  return layer;
}