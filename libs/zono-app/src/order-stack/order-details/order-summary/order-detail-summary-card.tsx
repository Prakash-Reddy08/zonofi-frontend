import { ComOrderData } from '@zonofi/seller-rtk-store';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { OrderLedgerDetails } from '../..';
import { Text } from '../../../common';
import { Strings } from '../../../locales';
import { colors, globalStyles } from '../../../styles';
import { OrderInfoCard } from './order-info-card';

interface OrderDetailSummaryCardProps {
  data: ComOrderData;
  isShowSummary?: boolean;
  onPressTags: () => void;
}

export const OrderDetailSummaryCard: React.FC<OrderDetailSummaryCardProps> = ({
  data,
  isShowSummary,
  onPressTags,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <View
      style={[
        globalStyles.borderRd10,
        globalStyles.mH16,
        globalStyles.pV12,
        globalStyles.pH12,
        globalStyles.mB6,
        globalStyles.mT12,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderWidth: 1,
          borderColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
    >
      <OrderInfoCard data={data} onPressTags={onPressTags} />
      {isShowSummary && (
        <>
          <TouchableOpacity
            style={[globalStyles.flexRow, globalStyles.gap12, globalStyles.mT8]}
            onPress={() => setIsOpen((prev) => !prev)}
          >
            <Icon
              type="entypo"
              name={`chevron-${isOpen ? 'up' : 'down'}`}
              size={18}
              color={colors['lightTheme'].brandiesBlue}
              style={[isOpen && globalStyles.mT4]}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.VIEW_ORDER_SUMMARY}
            </Text>
          </TouchableOpacity>
          {isOpen && (
            <>
              <Divider style={[globalStyles.divider, globalStyles.mV16]} />
              <OrderLedgerDetails
                legderData={{
                  totalOrderValue: Number(data?.total),
                  schemeSavings: Number(data?.discount),
                  grossOrderValue: Number(data?.total) - Number(data?.discount),
                  netOrderValue: Number(data?.totalWithTax),
                  tax: Number(data?.tax),
                }}
                isShowDivider={false}
              />
            </>
          )}
        </>
      )}
    </View>
  );
};
