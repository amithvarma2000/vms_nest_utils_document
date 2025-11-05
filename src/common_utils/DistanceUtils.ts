export const degreesToRadians = (degrees: number) => {
  const radians = (degrees * Math.PI) / 180;
  return radians;
};

export const distance_KM = (s_lat: number, s_lng: number, d_lat: number, d_lng: number): number => {
  if (s_lat === d_lat && s_lng === d_lng) return 0;

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;

  const dLat = toRad(d_lat - s_lat);
  const dLon = toRad(d_lng - s_lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(s_lat)) * Math.cos(toRad(d_lat)) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.floor(R * c * 100) / 100;
};

export const distance_M = (s_lat: number, s_lng: number, d_lat: number, d_lng: number): number => {
  const startingLat = degreesToRadians(s_lat);
  const startingLong = degreesToRadians(s_lng);
  const destinationLat = degreesToRadians(d_lat);
  const destinationLong = degreesToRadians(d_lng);

  // Radius of the Earth in kilometers
  const radius = 6571;

  // Haversine equation
  const distanceInKilometers: number =
    Math.acos(
      Math.sin(startingLat) * Math.sin(destinationLat) +
        Math.cos(startingLat) *
          Math.cos(destinationLat) *
          Math.cos(startingLong - destinationLong),
    ) * radius;

  return Math.round(distanceInKilometers * 1000);
};

export const m_to_km = (
  meters?: number | null,
  withDecimal: boolean = true,
): string => {
  if (meters == null || isNaN(meters)) return '0';
  const km = meters / 1000;
  return withDecimal ? km.toFixed(2) : Math.round(km).toString();
};

export const m_to_km_number = (meters?: number | null): number => {
  if (meters == null || isNaN(meters)) return 0;
  return Number((meters / 1000).toFixed(2));
};

export const u_p_cal = (
  distanceMeter?: number | null,
  utilizationKm?: number | null,
): string => {
  if (!distanceMeter || !utilizationKm || utilizationKm === 0) return '0%';
  const distanceKm = distanceMeter / 1000;
  const percent = (distanceKm / utilizationKm) * 100;
  return `${Math.round(percent)}%`;
};
