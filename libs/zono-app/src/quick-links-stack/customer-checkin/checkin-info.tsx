import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import moment from 'moment';
import { SVGS } from '../../assets';

const DUMMY_ADDRESS =
  'Civil Hospital, 4-150, near kondapur, Sri Ram Nagar, Kondapur, Telangana 500084.\n Lat & Lon: 17.4624561, 78.3503435';

interface CheckinInfoProp {
  visitedDateTime: string;
  address?: string;
  locationStatus: string;
}

export const CheckinInfo: React.FC<CheckinInfoProp> = ({
  visitedDateTime,
  address = DUMMY_ADDRESS,
  locationStatus,
}) => {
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
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          {
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {/* {startCase(
        camelCase(
          Object.values(address || {}).join('')
        )
      )} */}
        {address}
      </Text>
      {!!locationStatus && (
        <View style={[globalStyles.flexRow, globalStyles.gap4]}>
          {<Icon style={globalStyles.mT2}/>}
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
