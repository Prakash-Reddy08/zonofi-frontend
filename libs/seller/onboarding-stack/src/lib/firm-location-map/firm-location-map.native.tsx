import React, { useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import axios from 'axios';
import { areNil, colors } from '@zonofi/shared';
import _ from 'lodash';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {
  getPrincipalInvite,
  updateFirmAddress,
  updateLocation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { useDispatch } from 'react-redux';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface FirmLocationMapProps {}

export const FirmLocationMap: React.FC<FirmLocationMapProps> = () => {
  const GOOGLE_API_KEY = getConfigValue('GOOGLE_API_KEY');
  const dispatch = useDispatch();
  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);
  const [currentLocation, setCurrentLocation] = useState({
    latitude: userLatitude,
    longitude: userLongitude,
  });
  const principalInvite = useAppSelector(getPrincipalInvite);
  let address = '';
  if (principalInvite.length > 0) {
    const inviteDetails = principalInvite[0].inviteDetails;
    if (
      !areNil([
        inviteDetails.physicalAddress,
        inviteDetails.cityName,
        inviteDetails.postalCode,
      ])
    ) {
      address = `${inviteDetails.physicalAddress.address1 ?? ''}, ${
        inviteDetails.physicalAddress.address2 ?? ''
      }, ${inviteDetails.cityName ?? ''}, ${inviteDetails.postalCode ?? ''}`;
    } else if (!_.isNull(inviteDetails.postalCode)) {
      address = inviteDetails.postalCode;
    }
  }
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
    dispatch(updateFirmAddress(userAddress));
    dispatch(
      updateLocation([userLatitude.toString(), userLongitude.toString()])
    );
  }, [userLatitude, userLongitude, userAddress]);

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
        onRegionChangeComplete={({ latitude, longitude }) => {
          setUserLatitude(latitude);
          setUserLongitude(longitude);
        }}
        zoomEnabled
        scrollDuringRotateOrZoomEnabled
      >
        <Marker
          coordinate={{
            latitude: userLatitude,
            longitude: userLongitude,
          }}
          pinColor={colors.munsellGreen.color}
        />
        <Z_SVGS.Location />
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
    flex: 1,
  },
});

export default FirmLocationMap;
