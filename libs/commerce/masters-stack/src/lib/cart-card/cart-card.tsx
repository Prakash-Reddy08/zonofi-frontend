import { Strings, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AddToCart from '../add-to-cart/add-to-cart';
import _ from 'lodash';
import { Orderline } from '../orders-cart/orders-cart';
import OfferTooltip from '../offer-tooltip/offer-tooltip';

/* eslint-disable-next-line */
export interface CartCardProps {
  index: number;
  data: Orderline;
}

export const CartCard: React.FC<CartCardProps> = ({ index, data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        backgroundColor:
          index % 2 === 0
            ? colors.transparent.color
            : colors.blueYonder.opacity5,
        paddingVertical: 16,
        paddingHorizontal: 12,
      }}
    >
      <View style={styles.row}>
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
              }}
            >
              {data.skuCode}
            </Text>
          </View>
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: theme.text.primary,
            }}
          >
            {data.product}
          </Text>
          {!_.isUndefined(data.offerApplied) && (
            <View style={{ flexDirection: 'row' }}>
              <OfferTooltip offerApplied={data.offerApplied} />
            </View>
          )}
        </View>
        <AddToCart />
      </View>
      <View style={styles.row}>
        <View style={styles.rowCenter}>
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: theme.filter.text,
              fontSize: 14,
            }}
          >
            {`PTS: ${Strings.AMOUNT_RUPPES.replace(
              'X',
              (data?.price / 100 ?? 0).toFixed(2)
            )} | Tax: ${
              data.tax
                ? `${Strings.AMOUNT_RUPPES.replace(
                    'X',
                    data.tax.toLocaleString()
                  )} (${data.taxPercent}%)`
                : '-'
            } ${data.savings ? '| Savings: ' : ''}`}
            {data?.savings && (
              <Text
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.middleGreen.color,
                  fontSize: 14,
                }}
              >
                {`${Strings.AMOUNT_RUPPES.replace(
                  'X',
                  (data?.savings / 100 ?? 0).toFixed(2)
                )}`}
              </Text>
            )}
          </Text>
        </View>
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 16,
            color: theme.text.primary,
          }}
        >
          {`${Strings.AMOUNT_RUPPES.replace(
            'X',
            (data?.price / 100 ?? 0).toFixed(2)
          )}`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
});

export default CartCard;
