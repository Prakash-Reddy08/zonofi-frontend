import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import moment from 'moment';
import { SVGS } from '../../assets';
import Geocoder from 'react-native-geocoding';
import { getConfigValue } from '@zonofi/common';
import React from 'react';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { ActivityProps } from './types';
import { Strings } from '../../locales';

// Initialize with map key API
Geocoder.init(getConfigValue('GOOGLE_MAP_API_KEY'));
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export interface CheckinInfoProps extends ActivityProps {
  visitedDateTime: string;
  address?: string;
  locationStatus: string;
  location: {
    lat: string;
    lng: string;
  };
}

export const CheckinInfo: React.FC<CheckinInfoProps> = ({
  visitedDateTime,
  locationStatus,
  location,
}) => {
  const [address, setAddress] = React.useState<string>('');
  const [isLoading, setIsLoading] = React.useState(false);
  React.useEffect(() => {
    setIsLoading(true);
    // Reverse geocode to get the address
    Geocoder.from(location.lat, location.lng)
      .then((json) => {
        const address = json.results[0].formatted_address;
        setAddress(address);
      })
      .catch((error) => {
        console.warn('Error getting address: ', error);
      })
      .finally(() => setIsLoading(false));
  }, [location]);

  const locationValue = getLocationValue(locationStatus);
  const Icon = SVGS[`${locationValue.svg}`];
  return (
    <View style={[globalStyles.gap4, { maxWidth: '90%' }]}>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${moment(visitedDateTime).format('Do MMM, hh:mm A')} • ${
          Strings.CHECKIN
        }`}
      </Text>
      {isLoading ? (
        <ShimmerView
          height={ACTUAL_HEIGHT * 0.05}
          width={ACTUAL_WIDTH * 0.7}
          visible={false}
          shimmerStyle={[globalStyles.borderRd6]}
        />
      ) : (
        <View>
          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            style={[
              globalStyles.ttHovesRegular12,
              {
                color: colors['lightTheme'].textSecondary,
              },
            ]}
          >
            {address}
          </Text>
          <Text
            ellipsizeMode="tail"
            style={[
              globalStyles.ttHovesRegular12,
              {
                color: colors['lightTheme'].textSecondary,
              },
            ]}
          >
            {`${Strings.LAT_LONG}: ${Number(location?.lat)?.toFixed?.(
              4,
            )}, ${Number(location?.lng)?.toFixed?.(4)}`}
          </Text>
        </View>
      )}
      {!!locationStatus && (
        <View style={[globalStyles.flexRow, globalStyles.gap4]}>
          {<Icon style={globalStyles.mT2} />}
          <Text
            style={[
              locationValue.font,
              {
                color: locationValue.color,
              },
            ]}
          >
            {locationValue.text}
          </Text>
        </View>
      )}
    </View>
  );
};

const getLocationValue = (locationStatus: string) => {
  switch (locationStatus) {
    case 'correct':
      return {
        font: globalStyles.ttHovesMedium12,
        text: Strings.CORRECT_LOCATION,
        color: colors['lightTheme'].limeGreen,
        svg: 'GreenTickXS',
      };
    case 'incorrect':
      return {
        font: globalStyles.ttHovesRegular12,
        text: Strings.INCORRECT_LOCATION,
        color: colors['lightTheme'].danger,
        svg: 'DangerXS',
      };
    case 'unavailable':
      return {
        font: globalStyles.ttHovesRegular12,
        text: Strings.NEW_LOCATION_DETECTED,
        color: colors['lightTheme'].lightPurple,
        svg: 'LocationBlueXS',
      };
    default:
      return {
        font: globalStyles.ttHovesRegular12,
        text: Strings.NEW_LOCATION_DETECTED,
        color: colors['lightTheme'].lightPurple,
        svg: 'LocationBlueXS',
      };
  }
};
