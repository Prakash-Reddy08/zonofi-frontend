import React, { useContext, useEffect } from 'react';
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { MapWrapperTooltip } from '../map-wrapper-tooltip/map-wrapper-tooltip';
import {
  WorkspacePostRequest,
  useCreateWorkspaceMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  fontConfig,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { getConfigValue } from '@zonofi/common';

export interface MapWrapperProps {
  navigate: (id: string) => void;
  firmData: WorkspacePostRequest;
  workspaceId: string;
}

export const MapWrapper: React.FC<MapWrapperProps> = ({
  navigate,
  firmData,
  workspaceId,
}) => {
  const theme = useContext(ThemeContext).theme;
  const apiKey = getConfigValue('GOOGLE_API_KEY');
  const [initialCoordinates, setInitialCoordinates] =
    React.useState<google.maps.LatLngLiteral>({
      lat: 0,
      lng: 0,
    });

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: apiKey ? apiKey : '',
  });

  const hasMarkerBeenDragged = React.useRef(false);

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

  const [markerCoordinates, setMarkerCoordinates] =
    React.useState<google.maps.LatLngLiteral>({
      lat: 0,
      lng: 0,
    });
  const [userAddress, setUserAddress] = React.useState(address);
  const [tooltipVisible, setTooltipVisible] = React.useState(true);

  useEffect(() => {
    if (isLoaded) {
      if (!_.isEmpty(address)) {
        resolveLatLngFromAddress();
      } else {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setMarkerCoordinates({ lat: latitude, lng: longitude });
            setInitialCoordinates({ lat: latitude, lng: longitude });
            resolveAddressFromLatLng(latitude, longitude);
          },
          (error) => {
            console.error('Error getting the current location:', error);
          }
        );
      }
    }
  }, [isLoaded]);

  const resolveAddressFromLatLng = (lat: number, lng: number) => {
    const geocoder = new google.maps.Geocoder();
    if (lat && lng) {
      const coordinates = new google.maps.LatLng(lat, lng);
      geocoder.geocode({ location: coordinates }, (results, status) => {
        if (status === 'OK' && results && results.length > 0) {
          setUserAddress(results[0].formatted_address);
        }
      });
    }
  };

  const handleMarkerDrag = (event: google.maps.MapMouseEvent) => {
    if (!hasMarkerBeenDragged.current) {
      setTimeout(() => {
        setTooltipVisible(false);
      }, 400);
      hasMarkerBeenDragged.current = true;
    }

    const latLng = event.latLng;
    if (latLng) {
      const lat = latLng.lat();
      const lng = latLng.lng();
      setMarkerCoordinates({ lat, lng });
      resolveAddressFromLatLng(lat, lng);
    }
  };

  const resolveLatLngFromAddress = async () => {
    try {
      const geocoder = new google.maps.Geocoder();
      const results = await new Promise<google.maps.GeocoderResult[] | null>(
        (resolve, reject) => {
          geocoder.geocode({ address: userAddress }, (results, status) => {
            if (status === google.maps.GeocoderStatus.OK) {
              resolve(results);
            } else {
              reject(status);
            }
          });
        }
      );

      if (results && results.length > 0) {
        const { lat, lng } = results[0].geometry.location;
        setMarkerCoordinates({ lat: lat(), lng: lng() });
        if (address === userAddress) {
          setInitialCoordinates({ lat: lat(), lng: lng() });
        }
      } else {
        console.log('No results found');
      }
    } catch (error) {
      console.log('Geocoding error:', error);
    }
  };

  const [post, response] = useCreateWorkspaceMutation();

  const onSubmit = () => {
    post({
      location: [
        markerCoordinates.lat.toString(),
        markerCoordinates.lng.toString(),
      ],
      companyName: firmData?.companyName ?? '',
      spaceName: firmData?.companyName ?? '',
    });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigate(workspaceId);
    }
  }, [response]);

  const resetPin = () => {
    setMarkerCoordinates(initialCoordinates);
    resolveAddressFromLatLng(initialCoordinates.lat, initialCoordinates.lng);
  };

  return isLoaded ? (
    <View>
      <GoogleMap
        mapContainerStyle={styles.map}
        center={markerCoordinates}
        zoom={15}
        onClick={resolveLatLngFromAddress}
      >
        <Marker
          position={markerCoordinates}
          animation={google.maps.Animation.DROP}
          draggable={true}
          onDragEnd={handleMarkerDrag}
          icon={{
            url: Z_SVGS.LocationMarker,
            scaledSize: new google.maps.Size(100, 100),
          }}
        />
        {tooltipVisible && (
          <MapWrapperTooltip
            markerCoordinates={markerCoordinates}
            tooltipVisible={tooltipVisible}
          />
        )}
        <TouchableOpacity style={styles.resetButton} onPress={resetPin}>
          <Icon
            name="reload"
            color={colors.steelBlue.color}
            size={20}
            type="material-community"
          />
          <Text style={styles.resetText}>Reset Pin</Text>
        </TouchableOpacity>
      </GoogleMap>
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
    </View>
  ) : (
    <LoadingSpinner />
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
  map: {
    height: 350,
    width: '100%',
    borderRadius: 22,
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
    marginHorizontal: wp(25),
    justifyContent: 'center',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
  resetButton: {
    backgroundColor: colors.white.color,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    left: 12,
    bottom: 8,
    width: 140,
    borderRadius: 6,
  },
  resetText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    color: colors.steelBlue.color,
  },
});

export default MapWrapper;
