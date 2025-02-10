export const getHaversineDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  // Convert degrees to radians
  const toRad = (value: number) => (value * Math.PI) / 180;

  const R = 6371000; // Earth's radius in meters

  // Convert latitude and longitude differences to radians
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  // Convert initial latitudes to radians
  const lat1Rad = toRad(lat1);
  const lat2Rad = toRad(lat2);

  // Haversine formula
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1Rad) *
      Math.cos(lat2Rad) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // Compute the final distance
  return R * c; // Distance in meters
};
