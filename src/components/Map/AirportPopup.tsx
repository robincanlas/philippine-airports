import { createPortal } from 'react-dom';
import './AirportPopup.css';
import { usePopup } from '../../context/PopupContext';

interface AirportPopupProps {
  overlayRef: React.RefObject<HTMLDivElement | null>;
}

export default function AirportPopup({ overlayRef }: AirportPopupProps) {
  const { selectedFeature, setSelectedFeature } = usePopup();

  if (!selectedFeature || !overlayRef?.current) return null;

  const name = selectedFeature.get('name') || 'Unknown';
  const region = selectedFeature.get('region') || 'N/A';

  const handleClose = () => {
    overlayRef.current!.style.display = 'none';
    setSelectedFeature(null);
  };

  return createPortal(
    <div className="ol-popup">
      <a href="#" id="popup-closer" className="ol-popup-closer" onClick={handleClose}></a>
      <h2>{name}</h2>
      <p><strong>Region:</strong> {region}</p>
    </div>,
    overlayRef.current
  );
}
