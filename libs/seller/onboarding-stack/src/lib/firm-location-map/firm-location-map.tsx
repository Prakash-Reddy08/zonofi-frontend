import React, { useCallback, useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import axios from 'axios';
import { colors, getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface FirmLocationMapProps {
  userAddress: string;
  setUserAddress: (address: string) => void;
}

export const FirmLocationMap: React.FC<FirmLocationMapProps> = ({
  userAddress,
  setUserAddress,
}) => {
  const GOOGLE_API_KEY = getConfigValue('GOOGLE_API_KEY');
  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);

  const getUserGeocodes = async () => {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${userAddress}&key=${GOOGLE_API_KEY}&location_type=ROOFTOP`
    );
    const { lat, lng } = response?.data?.results?.[0]?.geometry?.location || {};
    setUserLatitude(lat);
    setUserLongitude(lng);
  };

  const getUserAddress = async () => {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${userLatitude},${userLongitude}&key=${GOOGLE_API_KEY}`
    );
    const { formatted_address } = response?.data?.results?.[0] || '';
    setUserAddress(formatted_address);
  };

  const getUserLocation = () => {
    if (!_.isEmpty(userAddress)) {
      getUserGeocodes();
    } else {
      Geolocation.getCurrentPosition((position) => {
        setUserLatitude(position.coords.latitude);
        setUserLongitude(position.coords.longitude);
        getUserAddress();
      });
    }
  };

  const onMarkerDrag = useCallback((coordinate) => {
    setUserLatitude(coordinate.latitude);
    setUserLongitude(coordinate.longitude);
  }, []);

  useEffect(() => {
    getUserLocation();
  });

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
        userInterfaceStyle="dark"
        scrollEnabled
      >
        <Marker
          coordinate={{
            latitude: userLatitude,
            longitude: userLongitude,
          }}
          draggable
          pinColor={colors.munsellGreen.color}
          onDrag={onMarkerDrag}
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    height: hp(75),
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default FirmLocationMap;
