import { useJsApiLoader } from '@react-google-maps/api';
import React, { useCallback, useEffect, useState } from 'react';
import { UseGoogleMapState } from './modal';

const GOOGLE_MAP_API_KEY = 'AIzaSyDOWj9hk771hopkgxU5nf0M4hYbpFgGrYw';
const ZotokLoacation = {
  lat: 17.452606398843564,
  lng: 78.36444865814292,
};
export const useGoogleMap = (): UseGoogleMapState => {
  const [geoAddressOption, setGeoAddress] = useState([]);
  const [movePin, setMovePin] = useState<{ lat: number; lng: number }>({
    ...ZotokLoacation,
  });
  const [markerPosition, setMarkerPosition] = React.useState({
    ...ZotokLoacation,
  });

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAP_API_KEY,
  });
  const [map, setMap] = React.useState<google.maps.Map | null>(null);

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

  const getGeoLocation = (lat: number, lng: number) => {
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

  const handleMarkerDragEnd = useCallback(() => {
    const newCenter = map?.getCenter();
    if (newCenter) {
      const newLat = newCenter.lat();
      const newLng = newCenter.lng();
      setMarkerPosition({ lat: newLat, lng: newLng });
    }
  }, [map]);

  const onDragEnd = (modifyLocation:boolean) => {
    if (modifyLocation)
    {getGeoLocation(markerPosition.lat, markerPosition.lng);}
    console.log('dragged',markerPosition.lat, markerPosition.lng);
  };

  useEffect(() => {
    getGeoLocation(markerPosition.lat, markerPosition.lng);
  }, []);

  return {
    isLoaded,
    ZotokLoacation,
    mapOptions,
    geoAddressOption,
    markerPosition,
    movePin,
    setMovePin,
    handleMarkerDragEnd,
    getGeoLocation,
    onLoad,
    onUnmount,
    onDragEnd,
  };
};
