import { useCallback, useEffect, useState } from 'react';
import { FormattedLocation } from '@zonofi/zono-money-store';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { useJsApiLoader } from '@react-google-maps/api';
import { useNetworkContext } from '../network';

const GOOGLE_MAP_API_KEY = getConfigValue('GOOGLE_MAP_API_KEY');

const extractAddressFields = (result: any) => {
  const components = result.address_components;
  const find = (type: string) => {
    const c = components.find((x: any) => x.types.includes(type));
    return c ? c.long_name : '';
  };

  const premise = find('premise');
  const sublocality =
    find('sublocality') ||
    find('sublocality_level_2') ||
    find('sublocality_level_1');

  return {
    address: [premise, sublocality].filter(Boolean).join(', ') || '',
    city: find('locality') || find('administrative_area_level_2') || '',
    state: find('administrative_area_level_1') || '',
    pincode: find('postal_code') || '',
    // country: find('country') || '',
  };
};

export const useCurrentLocation = (shouldFetch: boolean) => {
  const [currentLocation, setCurrentLocation] = useState<FormattedLocation>();
  const { networkStatus: isOnline } = useNetworkContext();

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAP_API_KEY,
  });

  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    try {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&location_type=ROOFTOP&result_type=route|premise|street_address&key=${GOOGLE_MAP_API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      if (
        data?.status === 'OK' &&
        Array.isArray(data.results) &&
        data.results.length > 1
      ) {
        const item = data.results[1];
        const completeAddress = extractAddressFields(item);

        setCurrentLocation({
          lat: String(item.geometry.location.lat),
          lng: String(item.geometry.location.lng),
          formatted_address: item.formatted_address || '',
          ...completeAddress,
        });
      }
    } catch (err) {
      console.log('Geocode error:', err);
    }
  }, []);

  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        if (isOnline) {
          reverseGeocode(latitude, longitude);
        } else {
          setCurrentLocation({
            lat: String(latitude),
            lng: String(longitude),
          });
        }
      },
      (err) => {
        console.log('Location Error: ', err);
      },
      { enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    if (!shouldFetch) return;
    fetchLocation();
  }, [shouldFetch]);

  return {
    currentLocation,
    isLoaded,
    fetchLocation,
    isOnline,
  };
};
