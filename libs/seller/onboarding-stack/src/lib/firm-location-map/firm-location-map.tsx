import React, { useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import axios from 'axios';
import { Button, colors, fontConfig, getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { Text } from 'react-native';

/* eslint-disable-next-line */
export interface FirmLocationMapProps {}

export const FirmLocationMap: React.FC<FirmLocationMapProps> = () => {
  const GOOGLE_API_KEY = getConfigValue('GOOGLE_API_KEY');
  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);
  const [currentLocation, setCurrentLocation] = useState({
    latitude: userLatitude,
    longitude: userLongitude,
  });

  let address = '500032';

  const [userAddress, setUserAddress] = useState(address);

  const getUserGeocodes = async () => {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${userAddress}&key=${GOOGLE_API_KEY}&location_type=ROOFTOP`
    );
    const { lat, lng } = response?.data?.results?.[0]?.geometry?.location || {};
    setUserLatitude(lat);
    setUserLongitude(lng);
  };

  const getUserAddress = async (lat: number, long: number) => {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${long}&key=${GOOGLE_API_KEY}`
    );
    const { formatted_address } = response?.data?.results?.[0] || '';
    setUserAddress(formatted_address);
  };

  const getUserCurrentLocation = () => {
    Geolocation.getCurrentPosition((position) => {
      setUserLatitude(position.coords.latitude);
      setUserLongitude(position.coords.longitude);
    });
    setCurrentLocation({ latitude: userLatitude, longitude: userLongitude });
  };

  const getUserLocation = () => {
    if (
      userLatitude &&
      userLongitude &&
      (userLatitude !== currentLocation.latitude ||
        userLongitude !== currentLocation.longitude)
    ) {
      getUserAddress(userLatitude, userLongitude);
    } else if (!_.isEmpty(userAddress)) {
      getUserGeocodes();
    } else {
      getUserCurrentLocation();
      getUserAddress(currentLocation.latitude, currentLocation.longitude);
    }
  };

  useEffect(() => {
    getUserLocation();
  }, [userLatitude, userLongitude, userAddress]);

  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={getUserCurrentLocation}
          // style={[
          //   styles.locationView,
          //   {
          //     //@ts-ignore
          //     backgroundColor: colors.bgDark2,
          //   },
          // ]}
        >
          <Icon type="material" name="my-location" />
        </TouchableOpacity>
        <MapView
          provider={PROVIDER_GOOGLE} // remove if not using Google Maps
          style={styles.map}
          region={{
            latitude: userLatitude,
            longitude: userLongitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
          }}
          onRegionChangeComplete={({ latitude, longitude }) => {
            setUserLatitude(latitude);
            setUserLongitude(longitude);
          }}
          zoomEnabled
          scrollDuringRotateOrZoomEnabled
        />
      </View>
      <Text style={styles.boldText}>Pinned Location</Text>
      <Text style={styles.regularText}>
        Padmasri Estates, Hyder Shah Kote, Bandlaguda Jagir, Hyderabad,
        Telangana, India - 500 032
      </Text>
      <Button
        variant="gradient"
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text={'Confirm Location'}
        outerStyle={styles.button}
        // onPress={}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    height: hp(40),
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
    borderRadius: 22,
  },
  button: {
    paddingVertical: hp(2),
    marginHorizontal: wp(20),
  },
  boldText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.eerieBlack.color,
  },
  regularText: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.eerieBlack.color,
  },
});

export default FirmLocationMap;
