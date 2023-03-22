import { ActiveOrderResponse } from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
  Strings,
} from '@zonofi/shared';
import React from 'react';

import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import { OrderCartItem } from '../order-cart-item/OrderCartItem';

/* eslint-disable-next-line */
export interface OrderCartItemListProps {
  activeOrder: ActiveOrderResponse | null;
}

enum OperationType {
  SUBTRACT = 'SUB',
  NONE = '',
  ADD = 'ADD',
}

export const OrderCartItemList: React.FC<OrderCartItemListProps> = ({
  activeOrder,
}) => {
  const paymentSummary = [
    {
      label: Strings.ORDER_VALUE,
      amount: 50000,
      type: OperationType.NONE,
    },
    {
      label: Strings.DISCOUNT,
      amount: 5400,
      type: OperationType.SUBTRACT,
    },
    {
      label: Strings.TOTAL_ORDER_VALUE,
      amount: 45600,
      type: OperationType.NONE,
    },
    {
      label: Strings.TAX,
      amount: 3400,
      type: OperationType.ADD,
    },
    {
      label: Strings.TOTAL_TAX,
      amount: 3400,
      type: OperationType.ADD,
    },
  ];

  const parseText = (paymentSummaryItem: {
    label: any;
    amount: number;
    type: string;
  }) => {
    let value = Strings.AMOUNT_RUPPES.replace(
      'X',
      paymentSummaryItem.amount.toLocaleString()
    );
    let color = colors.white.color;

    if (paymentSummaryItem.type === OperationType.ADD) {
      value = `+ ${value}`;
    } else if (paymentSummaryItem.type === OperationType.SUBTRACT) {
      value = `- ${value}`;
      color = colors.munsellGreen.color;
    }

    return {
      value,
      color,
    };
  };

  const calculateSummary = (
    paymentSummaryItems: {
      label: any;
      amount: number;
      type: string;
    }[]
  ) => {
    let total = 0;
    paymentSummaryItems.forEach((val) => {
      if (val.type === OperationType.ADD) {
        total = total + val.amount;
      } else if (val.type === OperationType.SUBTRACT) {
        total = total - val.amount;
      } else {
        total = total + val.amount;
      }
    });

    return total;
  };
  return (
    <FlatList
      data={activeOrder?.orderLine}
      style={styles.container}
      ItemSeparatorComponent={({ }) => <Divider style={styles.divider} />}
      renderItem={({ index, item, separators }) => (
        <OrderCartItem item={item} />
      )}
      ListFooterComponent={({ }) => (
        <View style={styles.footerContainer}>
          <Text style={styles.semiBoldWhite16}>{Strings.PAYMENT_SUMMARY}</Text>
          <Divider style={styles.divider} />

          {paymentSummary.map((val) => (
            <View style={styles.summaryItemContainer}>
              <Text style={styles.manteeRegular14}>{val.label}</Text>

              <Text
                style={[
                  styles.semiBold16,
                  {
                    color: parseText(val).color,
                  },
                ]}
              >
                {parseText(val).value}
              </Text>
            </View>
          ))}
          <Divider style={styles.divider} />

          <View style={styles.paymentTotalContainer}>
            <View>
              <Text style={styles.munsellGreenBold22}>{Strings.TOTAL}</Text>
              <Text style={[styles.regularWhite12, styles.pTop10]}>
                {Strings.INCLUDING_ALL_TAXES}
              </Text>
            </View>

            <Text style={styles.munsellGreenBold22}>
              {Strings.AMOUNT_RUPPES.replace(
                'X',
                calculateSummary(paymentSummary).toLocaleString()
              )}
            </Text>
          </View>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: colors.darkGunmetal.color },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
  footerContainer: {
    flexDirection: 'column',
    backgroundColor: '#1A1B22',
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginHorizontal: 10,
    borderRadius: 6,
  },
  semiBoldWhite16: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
  },
  regularWhite12: {
    color: colors.white.color,
    fontSize: 12,
    ...fontConfig.default.regular,
  },
  pTop10: {
    paddingTop: 10,
  },
  summaryItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  manteeRegular14: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
    fontSize: 14,
  },
  semiBold16: { ...fontConfig.default.semiBold, fontSize: 16 },
  paymentTotalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  munsellGreenBold22: {
    color: colors.munsellGreen.color,
    ...fontConfig.default.bold,
    fontSize: 22,
  },
});
