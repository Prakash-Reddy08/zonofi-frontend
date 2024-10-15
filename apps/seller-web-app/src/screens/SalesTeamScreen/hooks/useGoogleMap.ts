import { useJsApiLoader } from '@react-google-maps/api';
import { getConfigValue } from '@zonofi/common';
import React from 'react';
export const useGoogleMap = () => {
  const locations = [
    {
      latAndLong: { lat: 17.452606398843564, lng: 78.36444865814292 },
      locationName: 'Zotok',
    },
    {
      latAndLong: { lat: 17.4456526608194, lng: 78.36275235371289 },
      locationName: 'Cozy Coliving Pg',
    },
  ];

  const ZotokLoacation = {
    lat: 17.452606398843564,
    lng: 78.36444865814292,
  };

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyDOWj9hk771hopkgxU5nf0M4hYbpFgGrYw',
  });
  const [map, setMap] = React.useState(null);

  const onLoad = React.useCallback(function callback(map) {
    map.setZoom(15);

    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);
  const mapOptions: google.maps.MapOptions = {
    mapTypeControl: false,
    streetViewControl: false,
    styles: [
      {
        featureType: 'poi',
        elementType: 'labels', // Hide labels for POIs
        stylers: [{ visibility: 'off' }],
      },
      {
        featureType: 'poi.business',
        stylers: [{ visibility: 'off' }], // Optionally hide business POIs
      },
    ],
  };

  return {
    locations,
    isLoaded,
    ZotokLoacation,
    mapOptions,
    onLoad,
    onUnmount,
  };
};
