import Style from 'ol/style/Style';
import Fill from 'ol/style/Fill';
import Stroke from 'ol/style/Stroke';
import CircleStyle from 'ol/style/Circle';
import Icon from 'ol/style/Icon';

export default {
  default: new Style({
    image: new CircleStyle({
      radius: 8,
      fill: new Fill({
        color: '#2563eb'
      }),
      stroke: new Stroke({
        color: '#ffffff',
        width: 2
      })
    })
  }),
  icon: new Style({
    image: new Icon({
      src: '/icons/airplane2.svg',
      scale: 1,
      anchor: [0.5, 0.5],
      opacity: 1,
      rotation: 200
    })
  })
}
