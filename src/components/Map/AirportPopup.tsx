import './AirportPopup.css';

interface AirportPopupProps {
  overlayRef: React.RefObject<HTMLDivElement | null>;
}

export default function AirportPopup({ overlayRef }: AirportPopupProps) {
  if (!overlayRef) return null;

  return (
    <div ref={overlayRef} className="ol-popup">
      {/* <button className="popup-close" onClick={onClose}>×</button>
      <h3>{name}</h3>
      <p><strong>Region:</strong> {region}</p> */}
      hello worlddd
    </div>
  )
}
