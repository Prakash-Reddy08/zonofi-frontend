import { useJsApiLoader } from '@react-google-maps/api';
import React, { useCallback, useEffect, useState } from 'react';
import { UseGoogleMapState } from './modal';
import { getConfigValue } from '@zonofi/common';


const GOOGLE_MAP_API_KEY = getConfigValue('GOOGLE_MAP_API_KEY');
const ZOTOK_LAT = getConfigValue('ZOTOK_LAT')
const ZOTOK_LNG = getConfigValue('ZOTOK_LNG')
const ZotokLocation = {
  lat: parseFloat(ZOTOK_LAT),
  lng: parseFloat(ZOTOK_LNG),
};
export const useGoogleMap = (): UseGoogleMapState => {
  const [geoAddressOption, setGeoAddress] = useState([]);
  const [movePin, setMovePin] = useState<{ lat: number; lng: number }>();
  const [markerPosition, setMarkerPosition] = React.useState({
    ...ZotokLocation,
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

  const onDragEnd = () => {
    getGeoLocation(markerPosition.lat, markerPosition.lng);
  };

  useEffect(()=>{
    getGeoLocation(markerPosition.lat, markerPosition.lng);
  },[])

  console.log("🚀 ~ useGoogleMap ~ ZotokLocation:", ZotokLocation)

  return {
    isLoaded,
    ZotokLocation,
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
