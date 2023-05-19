import React, { useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import axios from 'axios';
import {
  Button,
  areNil,
  colors,
  fontConfig,
  getConfigValue,
} from '@zonofi/shared';
import _ from 'lodash';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { Text } from 'react-native';
import {
  getCustomerInvite,
  useAppSelector,
  useCreateWorkspaceMutation,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface FirmLocationMapProps {
  navigate: () => void;
}

export const FirmLocationMap: React.FC<FirmLocationMapProps> = ({
  navigate,
}) => {
  const GOOGLE_API_KEY = getConfigValue('GOOGLE_API_KEY');
  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);
  const [currentLocation, setCurrentLocation] = useState({
    latitude: userLatitude,
    longitude: userLongitude,
  });
  const inviteDetails = useAppSelector(getCustomerInvite)?.inviteDetails;

  let address = '';
  if (inviteDetails) {
    if (
      !areNil([
        inviteDetails?.physicalAddress,
        inviteDetails?.cityName,
        inviteDetails?.postalCode,
      ])
    ) {
      address = `${inviteDetails.physicalAddress.address1}, ${inviteDetails.physicalAddress.address2}, ${inviteDetails.cityName}, ${inviteDetails.postalCode}`;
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
  }, [userLatitude, userLongitude, userAddress]);
  const [post, response] = useCreateWorkspaceMutation();

  const onSubmit = () => {
    post({
      location: [userLatitude.toString(), userLongitude.toString()],
      companyName: inviteDetails?.companyName ?? '',
      spaceName: inviteDetails?.companyName ?? '',
    });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigate();
    }
  }, [response]);

  return (
    <>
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
        />
      </View>
      <View style={styles.footer}>
        <Text style={styles.boldText}>Pinned Location</Text>
        <Text style={styles.regularText}>{userAddress} </Text>
        <Button
          variant="gradient"
          gradientColors={Object.values(colors.darkBlueLinearGradient)}
          text={'Confirm Location'}
          outerStyle={styles.button}
          onPress={onSubmit}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
    borderRadius: 22,
    height: hp(45),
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
    textAlign: 'center',
  },
  regularText: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.eerieBlack.color,
    textAlign: 'center',
  },
  footer: {
    marginTop: hp(48),
    justifyContent: 'center',
  },
});

export default FirmLocationMap;
