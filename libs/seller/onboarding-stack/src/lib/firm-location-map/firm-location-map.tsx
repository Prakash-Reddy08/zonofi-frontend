import React, { useCallback, useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { View, StyleSheet, Platform, PermissionsAndroid } from 'react-native';
import LocationServicesDialogBox from 'react-native-android-location-services-dialog-box';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import axios from 'axios';
import { getConfigValue } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface FirmLocationMapProps {}

export const FirmLocationMap: React.FC<FirmLocationMapProps> = () => {
  const GOOGLE_API_KEY = getConfigValue('GOOGLE_API_KEY');
  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);

  const onRegionChange = useCallback((region) => {
    setUserLatitude(region.latitude);
    setUserLongitude(region.longitude);
  }, []);

  const getUserLocation = async () => {
    if (!userLatitude || !userLongitude) {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?key=${GOOGLE_API_KEY}&location_type=ROOFTOP`
      );
      const { lat, lng } =
        response?.data?.results?.[0]?.geometry?.location || {};
      setUserLatitude(lat);
      setUserLongitude(lng);
    }
  };

  const getUserCurrentLocation = async () => {
    const granted = await PermissionsAndroid.request(
      //@ts-ignore
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
    );
    if (granted === 'granted') {
      Geolocation.getCurrentPosition(
        (position) => {
          setUserLatitude(position.coords.latitude);
          setUserLongitude(position.coords.longitude);
        },
        (error) => {},
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
          showLocationDialog: true,
        }
      );
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE} // remove if not using Google Maps
        style={styles.map}
        region={{
          latitude: userLatitude,
          longitude: userLongitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        }}
        onRegionChange={onRegionChange}
        userInterfaceStyle="dark"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    height: 400,
    width: 400,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default FirmLocationMap;
