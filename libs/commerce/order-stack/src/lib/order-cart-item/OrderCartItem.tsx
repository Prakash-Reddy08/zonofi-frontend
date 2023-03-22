import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
  Strings,
} from '@zonofi/shared';
import EasyIcon from 'react-native-easy-icon';
import { OrderLine } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
interface Item {
  skuId: string;
  productName: string;
  productDescription: string;
  productQty: number;
  discount: boolean;
  originalAmount: number;
  discountedAmount: number;
}
export interface OrderCartItemProps {
  item: OrderLine;
}

export const OrderCartItem: React.FC<OrderCartItemProps> = ({ item }) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.regular12Manatee}>
          {Strings.SKU_NUMBER_X.replace('X', item.sku)}
        </Text>
        <Text style={[styles.regular16White, styles.pTop3]}>
          {item.skuName}
        </Text>
        <Text style={[styles.regular14White, styles.pTop5, styles.pBottom10]}>
          {item.skuName}
        </Text>
        <View style={styles.flexRow}>
          {item.discount ? (
            <View style={styles.flexRow}>
              <Text style={styles.regular24White}>
                {Strings.AMOUNT_RUPPES.replace(
                  'X',
                  item.unitPrice.toLocaleString()
                )}
              </Text>

              <Text
                style={[
                  styles.regular14Manatee,
                  styles.strikeThroughTextDecoration,
                ]}
              >
                {Strings.AMOUNT_RUPPES.replace(
                  'X',
                  item.unitPrice.toLocaleString()
                )}
              </Text>
            </View>
          ) : (
            <Text style={styles.regular24White}>
              {Strings.AMOUNT_RUPPES.replace(
                'X',
                item.unitPrice.toLocaleString()
              )}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.flexEndColumn}>
        <TouchableOpacity
          style={styles.trashButton}
          onPress={() => {
            console.log('trash');
          }}
        >
          <EasyIcon
            type="feather"
            name="trash-2"
            color={colors.white.color}
            size={22}
          />
        </TouchableOpacity>

        <View style={styles.counterContainer}>
          <EasyIcon
            onPress={() => {
              console.log('minus');
            }}
            type="antdesign"
            name="minus"
            color={colors.white.color}
            size={22}
            style={styles.incrementButtons}
          />

          <View style={styles.count}>
            <Text style={styles.medium16White}>{item.quantity}</Text>
          </View>

          <EasyIcon
            onPress={() => {
              console.log('plus');
            }}
            type="antdesign"
            name="plus"
            size={22}
            color={colors.white.color}
            style={styles.incrementButtons}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  regular12Manatee: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
    fontSize: 12,
  },
  regular14Manatee: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  regular16White: {
    color: colors.white.color,
    ...fontConfig.default.regular,
    fontSize: 16,
  },
  regular24White: {
    color: colors.white.color,
    ...fontConfig.default.regular,
    fontSize: 24,
  },
  medium16White: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
  },
  pTop3: { paddingTop: hvp(3) },
  pTop5: {
    paddingTop: hvp(5),
  },
  pBottom10: { paddingBottom: hvp(10) },
  regular14White: {
    color: colors.white.color,
    ...fontConfig.default.regular,
    fontSize: 14,
  },
  flexRow: { flexDirection: 'row' },
  strikeThroughTextDecoration: {
    textDecorationLine: 'line-through',
    textDecorationColor: colors.manatee.color,
    textDecorationStyle: 'solid',
  },
  flexEndColumn: { flexDirection: 'column', alignItems: 'flex-end' },
  trashButton: {
    backgroundColor: colors.onyx.color,
    height: hvp(50),
    width: hvp(50),
    borderRadius: hvp(50) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.onyx.color,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hvp(22),
  },
  count: {
    backgroundColor: colors.darkGunmetal.color,
    padding: 12,
    marginVertical: 2,
  },
  incrementButtons: { paddingHorizontal: 10, paddingVertical: 5 },
});
