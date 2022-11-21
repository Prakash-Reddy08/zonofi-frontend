import React, { useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { Platform } from 'react-native';
import LocationServicesDialogBox from 'react-native-android-location-services-dialog-box';
import MapView, { Marker } from 'react-native-maps';
import axios from 'axios';
import { getConfigValue } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface FirmLocationMapProps {}

export const FirmLocationMap: React.FC<FirmLocationMapProps> = () => {
  const GOOGLE_API_KEY = getConfigValue('GOOGLE_API_KEY');
  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);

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

  const getUserCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        // getUserLocationName(
        //   position.coords.latitude,
        //   position.coords.longitude,
        // );
        setUserLatitude(position.coords.latitude);
        setUserLongitude(position.coords.longitude);
      },
      (error) => {
        if (Platform.OS === 'android') {
          LocationServicesDialogBox.checkLocationServicesIsEnabled({
            message:
              "<h2 style='color: #0af13e'>Use Location ?</h2>This app wants to change your device settings:<br/><br/>Use GPS, Wi-Fi, and cell network for location<br/><br/><a href='#'>Learn more</a>",
            ok: 'YES',
            cancel: 'NO',
            enableHighAccuracy: true, // true => GPS AND NETWORK PROVIDER, false => GPS OR NETWORK PROVIDER
            showDialog: true, // false => Opens the Location access page directly
            openLocationServices: true, // false => Directly catch method is called if location services are turned off
            preventOutSideTouch: false, // true => To prevent the location services window from closing when it is clicked outside
            preventBackClick: false, // true => To prevent the location services popup from closing when it is clicked back button
            providerListener: false, // true ==> Trigger locationProviderStatusChange listener when the location state changes
          })
            .then((success) => {
              getUserLocation();
              console.log(success); // success => {alreadyEnabled: false, enabled: true, status: "enabled"}
            })
            .catch((error) => {
              console.log(error.message); // error.message => "disabled"
            });
        }
      },
      { timeout: 20000, maximumAge: 10000 }
    );
  };

  useEffect(() => {
    getUserCurrentLocation();
  }, [userLatitude, userLongitude]);

  console.warn(userLatitude, userLongitude, 'here');

  return (
    <MapView
      region={{
        latitude: userLatitude,
        longitude: userLongitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.0121,
      }}
      scrollEnabled={true}
    />
  );
};

export default FirmLocationMap;
