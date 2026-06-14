export interface Airport {
  id: string;
  name: string;
  iata?: string;
  icao?: string;
  city: string;
  latitude: number;
  longitude: number;
  elevationFt?: number;
  type:
    | 'international'
    | 'domestic'
    | 'military'
    | 'private';
}