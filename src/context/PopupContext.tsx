import { createContext, useContext, useState, type ReactNode } from 'react';
import Feature from 'ol/Feature';

interface PopupContextValue {
  selectedFeature: Feature | null;
  setSelectedFeature: (feature: Feature | null) => void;
}

const PopupContext = createContext<PopupContextValue | undefined>(undefined);

export function PopupProvider({ children }: { children: ReactNode }) {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

  return (
    <PopupContext.Provider value={{ selectedFeature, setSelectedFeature }}>
      {children}
    </PopupContext.Provider>
  );
}

export function usePopup() {
  const context = useContext(PopupContext);

  if (!context) {
    throw new Error('usePopup must be used within a PopupProvider');
  }

  return context;
}
