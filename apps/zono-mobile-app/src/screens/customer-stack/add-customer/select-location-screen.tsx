import React, { useEffect, useState } from 'react';
import { View, ImageURISource, Image } from 'react-native';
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
import { getConfigValue } from '@zonofi/common';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { dispatch, updateCurrentAddress } from '@zonofi/seller-rtk-store';

Geocoder.init(getConfigValue('GOOGLE_MAP_API_KEY'));
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const SelectLocationScreen: React.FC<
  CustomerStackNavProps<'SelectLocationScreen'>
> = ({ navigation, route }) => {
  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const [location, setLocation] = useState({
    latitude: 0,
    longitude: 0,
  });

  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    Geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });

        try {
          const geoResponse = await Geocoder.from(latitude, longitude);
          const formattedAddress =
            geoResponse.results?.[0]?.formatted_address || '';
          setAddress(formattedAddress);
        } catch (geoError) {
          console.error('Geocoding Error:', geoError);
        } finally {
          setLoading(false);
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

  return (
    <ScreenWrapper>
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
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.015,
          }}
        >
          <Marker
            coordinate={location}
            icon={PNGS.CurrentLocation as ImageURISource}
            title={Strings.YOUR_LOCATION}
          />
          <Circle
            center={location}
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
            globalStyles.borderRd16,
            {
              backgroundColor: colors['lightTheme'].white,
              overflow: 'hidden',
            },
          ]}
        >
          {loading ? (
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
                globalStyles.pB45,
                globalStyles.pT36,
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
                  {address}
                  {'\n'}
                  {`${Strings.LAT_LONG}: ${location.latitude.toFixed(
                    7
                  )} & ${location.longitude.toFixed(7)}`}
                </Text>
              </View>
            </View>
          )}

          <GradientButton
            onPress={() => {
              dispatch(updateCurrentAddress(address));
              navigation.goBack();
            }}
            text={Strings.CURRENT_LOCATION}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={!loading && !address}
            isLoading={false}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};
