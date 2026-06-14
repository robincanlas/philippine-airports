import { useMap } from '../../hooks/useMap';
import AirportPopup from './AirportPopup';

export default function AirportMap() {
  const { containerRef, overlayRef } = useMap();

  return (
    <>
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100vh',
          position: 'relative',
        }}
      >
        <div ref={overlayRef} />
        <AirportPopup overlayRef={overlayRef} />
      </div>
    </>
  );
}
