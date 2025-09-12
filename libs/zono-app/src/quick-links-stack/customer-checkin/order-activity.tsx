import { colors, globalStyles } from '../../styles';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '../../common';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';
import { OrderActivity, OrderImportSourceEnum } from '@zonofi/seller-rtk-store';
import { ActivityProps } from './types';
import { SVGS } from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../../constants';
import { Strings } from '../../locales';

export type OrderActivityProps = ActivityProps & OrderActivity;

export const OrderActivityItem: React.FC<OrderActivityProps> = ({
  orderPlacedAt,
  refOrderNumber,
  totalQuantity,
  totalWithTax,
  totalLineItems,
  id,
  importSource,
  poFileId,
}) => {
  const navigation = useNavigation();
  const onNavigateToOrderDetails = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: {
        orderId: importSource === OrderImportSourceEnum.MANUAL ? id : poFileId,
      },
    });
  };
  return (
    <View style={[globalStyles.gap4]}>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${moment(orderPlacedAt).format('Do MMM, hh:mm A')} • ${
          Strings.ORDER_PLACED
        }`}
      </Text>
      <View style={[globalStyles.flexRow, globalStyles.flexWrap]}>
        <TouchableOpacity onPress={onNavigateToOrderDetails}>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.textUnderline,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {refOrderNumber || Strings.NOT_AVAILABLE}
          </Text>
        </TouchableOpacity>
        <SVGS.ExternalLinkXS style={[globalStyles.mT4, globalStyles.mL4]} />
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.textNone,
            {
              color: colors['lightTheme'].textSecondary,
            },
          ]}
        >
          {` • ${Strings.SKUS}: ${totalLineItems} `}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.textNone,
            {
              color: colors['lightTheme'].textSecondary,
            },
          ]}
        >
          {` • ${getCalculatedAmount(totalWithTax)}`}
        </Text>
      </View>
    </View>
  );
};
