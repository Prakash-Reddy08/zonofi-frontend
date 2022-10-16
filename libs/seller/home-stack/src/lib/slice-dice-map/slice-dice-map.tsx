import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { Text, View } from 'react-native';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';

interface SliceDiceMapProps {}

const data = [
  {
    dayRange: Strings.LESS_THAN_30DAYS,
    amount: 23000,
    customers: 24,
    color: colors.fuzzyWuzzyRed.color,
  },
  {
    dayRange: Strings.RANGE_DAYS.replace('X', '15').replace('Y', '30'),
    amount: 35000,
    customers: 24,
    color: colors.fuzzyWuzzyRed.primaryShadeDark,
  },
  {
    dayRange: Strings.RANGE_DAYS.replace('X', '0').replace('Y', '15'),
    amount: 23000,
    customers: 24,
    color: colors.fuzzyWuzzyRed.secondaryShadeDark,
  },
  {
    dayRange: Strings.NOT_DUE,
    amount: 23000,
    customers: 24,
    color: colors.fuzzyWuzzyRed.tertiaryShadeDark,
  },
];
export const SliceDiceMap: React.FC<SliceDiceMapProps> = () => {
  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          backgroundColor: colors.gunMetal.color,
          flex: 1,
          flexDirection: 'row',
          paddingHorizontal: wvp(7),
          paddingVertical: hvp(9),
          borderTopLeftRadius: 6,
          borderTopRightRadius: 6,
        }}
      >
        <Text
          style={{
            ...fontConfig.default.medium,
            fontSize: 12,
            color: colors.white.color,
          }}
        >
          {Strings.DUE_TODAY_BY_CUST}
        </Text>
      </View>
      {data.map((val, i) => (
        <View
          style={{
            backgroundColor: val.color,
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: wvp(7),
            paddingVertical: hvp(9),
            borderBottomLeftRadius: i === data.length - 1 ? 6 : 0,
            borderBottomRightRadius: i === data.length - 1 ? 6 : 0,
          }}
        >
          <View>
            <Text
              style={{
                ...fontConfig.default.regular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {Strings.DUE_DAYS}
            </Text>
            <Text
              style={{
                ...fontConfig.default.regular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {val.dayRange}
            </Text>
          </View>
          <View>
            <Text
              style={{
                ...fontConfig.default.medium,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {Strings.AMOUNT_RUPPES.replace('X', val.amount.toLocaleString())}
            </Text>
            <Text
              style={{
                ...fontConfig.default.regular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {Strings.X_CUSTOMERS.replace('X', val.customers.toString())}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};
