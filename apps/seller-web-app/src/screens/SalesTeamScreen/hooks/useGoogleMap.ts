import { useJsApiLoader } from '@react-google-maps/api';
import { getConfigValue } from '@zonofi/common';
import React, { useEffect, useState } from 'react';

const GOOGLE_MAP_API_KEY = 'AIzaSyDOWj9hk771hopkgxU5nf0M4hYbpFgGrYw';
const ZotokLoacation = {
  lat: 17.452606398843564,
  lng: 78.36444865814292,
};
export const useGoogleMap = () => {
  const [geoAddressOption, setGeoAddress] = useState([]);
  const [markerPosition, setMarkerPosition] = React.useState(ZotokLoacation);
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

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAP_API_KEY,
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
    fullscreenControl: false,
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

  const getGeoLocation = (lat?: number, lng?: number) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}
    &location_type=ROOFTOP&result_type=route|premise|street_address&key=${GOOGLE_MAP_API_KEY}`;
    try {
      fetch(url)
        .then((res) => res.json())
        .then((res) => {
          const data = res?.results.map((item) => ({
            id: item?.place_id,
            name: item?.formatted_address,
            latLng: item?.geometry?.location,
          }));

          setGeoAddress(data);
        });
    } catch (error) {
      console.log(error);
    }
  };

  const handleMarkerDragEnd = (e: google.maps.MapMouseEvent) => {
    const newLat = e.latLng?.lat();
    const newLng = e.latLng?.lng();
    console.log('🚀 ~ handleMarkerDragEnd ~ newLat:', newLat, newLng);

    if (newLat !== undefined && newLng !== undefined) {
      const newPosition = { lat: newLat, lng: newLng };
      setMarkerPosition(newPosition);

      // // Optionally, get the location name after dragging
      // getLocationName(newLat, newLng).then((locationName) => {
      //   console.log('New Location:', locationName);
      // });
    }
  };

  return {
    locations,
    isLoaded,
    ZotokLoacation,
    mapOptions,
    geoAddressOption,
    markerPosition,
    handleMarkerDragEnd,
    getGeoLocation,
    onLoad,
    onUnmount,
  };
};
