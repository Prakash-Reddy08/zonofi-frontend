import React, { useContext, useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { View, StyleSheet } from 'react-native';
// import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import axios from 'axios';
import { Button, ThemeContext, colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Text } from 'react-native';
import {
  WorkspacePostRequest,
  useCreateWorkspaceMutation,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface FirmLocationMapProps {
  navigate: (id: string) => void;
  firmData: WorkspacePostRequest;
  workspaceId: string;
}

export const FirmLocationMap: React.FC<FirmLocationMapProps> = ({
  navigate,
  firmData,
  workspaceId,
}) => {
  const theme = useContext(ThemeContext).theme;
  const GOOGLE_API_KEY = getConfigValue('GOOGLE_API_KEY');
  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);
  const [currentLocation, setCurrentLocation] = useState({
    latitude: userLatitude,
    longitude: userLongitude,
  });

  let address = '';
  if (firmData && firmData.address) {
    const firmAddress = firmData.address;
    if (firmAddress.postcode && !_.isEmpty(firmAddress.postcode)) {
      address = firmAddress.postcode;
    }
    if (firmAddress.city && !_.isEmpty(firmAddress.city)) {
      address = `${firmAddress.city}, ${address}`;
    }
    if (firmAddress.formatted && !_.isEmpty(firmAddress.formatted)) {
      address = `${firmAddress.formatted}, ${address}`;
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
      companyName: firmData?.companyName ?? '',
      spaceName: firmData?.companyName ?? '',
    });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigate(workspaceId);
    }
  }, [response]);

  return (
    <>
      {/* <View style={styles.container}>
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
      </View> */}
      <View style={styles.footer}>
        <Text style={styles.boldText}>Pinned Location</Text>
        <Text style={styles.regularText}>{userAddress} </Text>
        <Button
          variant="gradient"
          gradientColors={Object.values(theme.gradientButton)}
          text={'Confirm Location'}
          outerStyle={styles.button}
          onPress={onSubmit}
          textStyle={styles.buttonText}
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
    marginHorizontal: wp(5),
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
    marginHorizontal: wp(20),
    justifyContent: 'center',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
});

export default FirmLocationMap;
