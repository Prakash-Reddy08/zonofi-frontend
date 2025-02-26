import { View } from 'react-native';
import { Linking } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { GradientButton, Text } from '../../common';
import { Strings } from '../../constants';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import { CheckinCustomer } from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface CheckInSuccessViewProps {
  visitedDateTime: string;
  checkinCustomer: CheckinCustomer;
  closeModal: () => void;
  lat: string;
  lng: string;
}

export const CheckInSuccessView: React.FC<CheckInSuccessViewProps> = ({
  visitedDateTime,
  checkinCustomer,
  closeModal,
  lat,
  lng,
}) => {
  const onPressLocation = () => {
    if (lat && lng) {
      Linking.openURL(`https://www.google.com/maps?q=loc:${lat}+${lng}`);
    }
  };
  return (
    <View
      style={[
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.flex1,
        globalStyles.pH12,
      ]}
    >
      <SVGS.SuccessCheckIn />
      <Text
        style={[
          globalStyles.ttHovesBold20,
          globalStyles.pT20,
          { color: colors['lightTheme'].cashyGreen },
        ]}
      >
        {Strings.CHECKED_IN}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.flexWrap,
          { color: colors['lightTheme'].textPrimaryGrey },
        ]}
      >
        {formatDateTime(visitedDateTime)}
      </Text>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            globalStyles.flexWrap,
            globalStyles.pT12,
            {
              color: colors['lightTheme'].textPrimaryGrey,
            },
          ]}
        >
          {Strings.COMPLETED_CHECKIN_TXT}
        </Text>

        <View
          style={[globalStyles.flexColAlFlexStartJcCenter, globalStyles.pT14]}
        >
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <SVGS.ShopLocation />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.pL8,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {checkinCustomer?.name || ''}
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <Icon
              name="map-pin"
              type="feather"
              style={[globalStyles.pV10]}
              color={colors['lightTheme'].textPrimaryGrey}
            />
            <TouchableOpacity onPress={onPressLocation}>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.pV10,
                  globalStyles.pL8,
                  globalStyles.textUnderline,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {lat && lng
                  ? `${Number(lat).toFixed(4)}, ${Number(lat).toFixed(4)}`
                  : ''}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <GradientButton
        onPress={closeModal}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd6,
          globalStyles.pV16,
          globalStyles.mH16,
          globalStyles.mT30,
        ]}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Done"
      />
    </View>
  );
};

function formatDateTime(visitedDateTime: string) {
  if (!moment.utc(visitedDateTime).isValid()) {
    return 'Invalid date and time'; // Or handle differently
  }

  const utcDateTime = moment.utc(visitedDateTime);
  const localDateTime = utcDateTime.local(); // Convert to user's locale if needed

  return `${localDateTime.format('MMMM Do YYYY')} at ${localDateTime.format(
    'h:mm A'
  )}`;
}
