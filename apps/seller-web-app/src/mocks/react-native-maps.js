// Mock implementation of react-native-maps
const MockMapView = () => null;
MockMapView.Marker = () => null;
MockMapView.Callout = () => null;
MockMapView.Polyline = () => null;

// Define all exports explicitly
const PROVIDER_GOOGLE = 'google';
const PROVIDER_DEFAULT = 'default';
const MAP_TYPES = {
  STANDARD: 'standard',
  SATELLITE: 'satellite',
  HYBRID: 'hybrid',
  TERRAIN: 'terrain',
};

// Export everything
export { 
  PROVIDER_GOOGLE,
  PROVIDER_DEFAULT,
  MAP_TYPES
};

// Default export
export default {
  MapView: MockMapView,
}; 