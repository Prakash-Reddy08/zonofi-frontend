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
  // address = DUMMY_ADDRESS,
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

  const isCorrectLocation = locationStatus === 'correct';
  const Icon = SVGS[isCorrectLocation ? 'GreenTickXS' : 'DangerXS'];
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
        {`${moment(visitedDateTime).format('Do MMM, hh:mm A')} • Check In`}
      </Text>
      {isLoading ? (
        <ShimmerView
          height={ACTUAL_HEIGHT * 0.05}
          width={ACTUAL_WIDTH * 0.7}
          visible={false}
          shimmerStyle={[globalStyles.borderRd6]}
        />
      ) : (
        <Text
          numberOfLines={3}
          ellipsizeMode="tail"
          style={[
            globalStyles.ttHovesRegular12,
            {
              color: colors['lightTheme'].textSecondary,
            },
          ]}
        >
          {`${address}\nLat & Lon: ${Number(location?.lat)?.toFixed?.(
            4
          )}, ${Number(location?.lng)?.toFixed?.(4)}`}
        </Text>
      )}
      {!!locationStatus && (
        <View style={[globalStyles.flexRow, globalStyles.gap4]}>
          {<Icon style={globalStyles.mT2} />}
          <Text
            style={[
              isCorrectLocation
                ? globalStyles.ttHovesMedium12
                : globalStyles.ttHovesRegular12,
              {
                color:
                  colors['lightTheme'][
                    isCorrectLocation ? 'limeGreen' : 'danger'
                  ],
              },
            ]}
          >
            {isCorrectLocation
              ? 'Correct Location'
              : 'Check-in detected as incorrect location.'}
          </Text>
        </View>
      )}
    </View>
  );
};
