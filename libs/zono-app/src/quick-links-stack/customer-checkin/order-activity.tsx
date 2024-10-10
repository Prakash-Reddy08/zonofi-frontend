import { colors, globalStyles } from '../../styles';
import { View } from 'react-native';
import { Text } from '../../common';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';
import { OrderActivity } from '@zonofi/seller-rtk-store';
import { ActivityProps } from './types';
import { SVGS } from '../../assets';

export type OrderActivityProps = ActivityProps & OrderActivity;

export const OrderActivityItem: React.FC<OrderActivityProps> = ({
  orderPlacedAt,
  refOrderNumber,
  totalQuantity,
  totalWithTax,
  totalLineItems,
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
      {`${moment(orderPlacedAt).format('Do MMM, hh:mm A')} • Order Placed`}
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
        {refOrderNumber}
      </Text>
      <SVGS.ExternalLinkXS style={[globalStyles.mT4, globalStyles.mL4]} />
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          {
            color: colors['lightTheme'].textSecondary,
            textDecorationLine: 'none',
          },
        ]}
      >
        {` • SKUs: ${totalLineItems} `}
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
        {` • ${getCalculatedAmount(totalWithTax)}`}
      </Text>
    </View>
  </View>
);
