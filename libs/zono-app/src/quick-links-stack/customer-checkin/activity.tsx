import { Activity } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { View } from 'react-native';
import { Text } from '../../common';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';

interface ActivityProps {
  activity: Activity;
}

export const ActivityItem: React.FC<ActivityProps> = ({ activity }) => (
  <View style={[globalStyles.gap4]}>
    <Text
      style={[
        globalStyles.ttHovesMedium12,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      {`${moment(activity.orderPlacedAt).format(
        'Do MMM, hh:mm A'
      )} • Order Placed`}
    </Text>
    <View style={[globalStyles.flexRow, globalStyles.flexWrap]}>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.textUnderline,
          {
            color: colors['lightTheme'].brandiesBlue,
          },
        ]}
      >
        {activity.refOrderNumber}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          {
            color: colors['lightTheme'].textSecondary,
            textDecorationLine: 'none',
          },
        ]}
      >
        {` • SKUs: ${activity.totalQuantity} `}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          {
            color: colors['lightTheme'].textSecondary,
            textDecorationLine: 'none',
          },
        ]}
      >
        {` • ${getCalculatedAmount(activity.totalWithTax)}`}
      </Text>
    </View>
  </View>
);
