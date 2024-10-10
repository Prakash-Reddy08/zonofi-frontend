import { colors, globalStyles } from '../../styles';
import { View } from 'react-native';
import { Text } from '../../common';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';
import { PaymentActivity } from '@zonofi/seller-rtk-store';
import { ActivityProps } from './types';
import { VisitActivity } from '../../types';

export type PaymentActivities = ActivityProps & PaymentActivity;
export const PaymentActivityItem: React.FC<PaymentActivities> = ({
  paymentCollected,
}) => (
  <View style={[globalStyles.gap4]}>
    <Text
      style={[
        globalStyles.ttHovesMedium12,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      {`${moment().format('Do MMM, hh:mm A')} •  ${VisitActivity.PAYMENT}`}
    </Text>
    <View style={[globalStyles.flexRow, globalStyles.flexWrap]}>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          {
            color: colors['lightTheme'].textSecondary,
            textDecorationLine: 'none',
          },
        ]}
      >
        {` • ${getCalculatedAmount(paymentCollected.toString())}`}
      </Text>
    </View>
  </View>
);
