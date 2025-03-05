import { getConfigValue } from '@zonofi/common';
import { CartPOFileDisplayData } from '@zonofi/seller-rtk-store';
import { Environment, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface CartCardProps {
  index: number;
  data: CartPOFileDisplayData;
}

export const CartCard: React.FC<CartCardProps> = ({ index, data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const PtsText = isPharmConnect ? 'PTS' : 'Buying Price';
  return (
    <View
      style={{
        backgroundColor:
          index % 2 === 0
            ? colors.transparent.color
            : colors.blueYonder.opacity5,
        paddingVertical: 16,
        paddingHorizontal: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
      }}
    >
      <View style={styles.column}>
        <View>
          <View style={styles.rowCenter}>
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: theme.filter.text,
                fontSize: 14,
              }}
            >
              SKU Code -
            </Text>
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: colors.steelBlue.color,
                fontSize: 14,
                textDecorationLine: 'underline',
                //@ts-ignore
                cursor: 'pointer',
              }}
              onPress={data.skuCode.navigate}
            >
              {data.skuCode.title}
            </Text>
          </View>
          {data.productTitle[0]}
          {data.productTitle[1]}
        </View>
        <View style={styles.rowCenter}>
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: theme.filter.text,
              fontSize: 14,
              marginTop: 5,
            }}
          >
            {data?.discountedUnitPrice !== '-' ? (
              <Text style={{ marginRight: 5 }}>
                {`${PtsText}:`}
                <Text
                  style={{ textDecorationLine: 'line-through', marginRight: 5 }}
                >
                  {data.pts}
                </Text>
                {data?.discountedUnitPrice}
              </Text>
            ) : (
              `${PtsText}: ${data.pts} `
            )}

            {`${data.savings !== '-' ? '| Savings: ' : ''}`}
            {data.savings !== '-' ? (
              <Text
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.middleGreen.color,
                  fontSize: 14,
                }}
              >
                {`${data.savings}`}
              </Text>
            ) : null}
          </Text>
        </View>
      </View>
      <View style={styles.addToCart}>
        <View style={{ alignSelf: 'flex-end' }}>{data.action}</View>
        <Text
          style={{
            ...theme.fontConfig.regular,
            fontSize: 16,
            color: theme.text.primary,
          }}
        >
          {`Tax: ${data.tax} | Total: ${data.total}`}
        </Text>
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  tag: {
    borderRadius: 2,
    borderColor: colors.chineseWhite.primary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  column: {
    flexDirection: 'column',
  },
  addToCart: {
    flexDirection: 'column',
    textAlign: 'center',
  },
});

export default CartCard;
