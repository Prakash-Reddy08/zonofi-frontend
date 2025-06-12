import React, { useEffect, useState } from 'react';
import { View, ImageURISource, Image, Alert } from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from 'react-native-geocoding';
import {
  ACTUAL_WIDTH,
  colors,
  CustomerStackNavProps,
  Divider,
  globalStyles,
  PNGS,
  Strings,
  TopHeader,
  ScreenWrapper,
  Text,
  GradientButton,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import { getConfigValue, isIos } from '@zonofi/common';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { dispatch, updateCurrentAddress } from '@zonofi/seller-rtk-store';

Geocoder.init(getConfigValue('GOOGLE_MAP_API_KEY'));
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface LocationState {
  latitude: number;
  longitude: number;
  address: string;
  loading: boolean;
}

const INITIAL_LOCATION_STATE: LocationState = {
  latitude: 0,
  longitude: 0,
  address: '',
  loading: true,
};

export const AddressLocationScreen: React.FC<
  CustomerStackNavProps<'AddressLocationScreen'>
> = ({ navigation, route }) => {
  const [locationState, setLocationState] = useState<LocationState>(
    INITIAL_LOCATION_STATE
  );

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    Geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const geoResponse = await Geocoder.from(latitude, longitude);
          const formattedAddress =
            geoResponse.results?.[0]?.formatted_address || '';

          setLocationState((prev) => ({
            ...prev,
            latitude,
            longitude,
            address: formattedAddress,
            loading: false,
          }));
        } catch (geoError) {
          console.error('Geocoding Error:', geoError);
        }
      },
      (error) => {
        console.error('Location Error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        //@ts-ignore
        showLocationDialog: true,
      }
    );
  }, []);

  const handleConfirmLocation = () => {
    if (locationState.address) {
      dispatch(updateCurrentAddress(locationState.address));
      navigation.goBack();
    }
  };

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: 'transparent' }}
      backgroundColor={colors['lightTheme'].white}
    >
      <TopHeader
        headerText={Strings.ADD_CUSTOMER}
        onCrossPress={handleGoBack}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <View style={[globalStyles.flex1, globalStyles.justifyContentSpcbtwn]}>
        <MapView
          style={globalStyles.flex1}
          region={{
            latitude: locationState.latitude,
            longitude: locationState.longitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.015,
          }}
        >
          <Marker
            coordinate={{
              latitude: locationState.latitude,
              longitude: locationState.longitude,
            }}
            image={PNGS.CurrentLocation as ImageURISource}
            title={Strings.YOUR_LOCATION}
          />
          <Circle
            center={{
              latitude: locationState.latitude,
              longitude: locationState.longitude,
            }}
            radius={500}
            strokeColor={colors['lightTheme'].checkGreen}
            fillColor={colors['lightTheme'].limeGreen12}
          />
        </MapView>

        {/* Address View */}
        <View
          style={[
            globalStyles.pH16,
            globalStyles.pB16,
            globalStyles.borderRdTop16,
            globalStyles.shadowEffect,
            globalStyles.overflowHidden,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {locationState.loading ? (
            <ShimmerView
              height={ACTUAL_HEIGHT * 0.08}
              width={ACTUAL_WIDTH * 0.92}
              visible={false}
              shimmerStyle={[globalStyles.borderRd8, globalStyles.mV30]}
            />
          ) : (
            <View
              style={[
                globalStyles.flexRow,
                isIos() ? globalStyles.pB40 : globalStyles.pB45,
                isIos() ? globalStyles.pT32 : globalStyles.pT36,
              ]}
            >
              <Image
                source={PNGS.CurrentLocation as ImageURISource}
                style={globalStyles.WH20}
              />
              <View style={[globalStyles.pL8, globalStyles.flex1]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {Strings.YOUR_LOCATION}
                </Text>

                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {locationState.address}
                  {'\n'}
                  {`${Strings.LAT_LONG} : ${locationState.latitude.toFixed(
                    7
                  )} & ${locationState.longitude.toFixed(7)}`}
                </Text>
              </View>
            </View>
          )}

          <GradientButton
            onPress={handleConfirmLocation}
            text={Strings.CURRENT_LOCATION}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={locationState.loading || !locationState.address}
            isLoading={false}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};
