import {
  ThemeContext,
  colors,
  getFormattedAmount,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { AddToCart } from '@zonofi/seller-utilities';
import { StyleSheet, Text, View } from 'react-native';
import _ from 'lodash';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import { POLineData } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface CartCardProps {
  index: number;
  data: POLineData;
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
              {data.product.sku}
            </Text>
          </View>
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: theme.text.primary,
            }}
          >
            {titleTruncate(data.product.description, 20)}
          </Text>
          {data.promotionId !== 0 && (
            <View style={{ flexDirection: 'row' }}>
              <OfferTooltip
                offerApplied={true}
                promotionId={data.promotionId}
              />
            </View>
          )}
        </View>
        <AddToCart
          selectedOrder={{ id: data.productVariantId, ...data.product }}
          minWidth={150}
        />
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
            {`PTS: ${getFormattedAmount(
              Number(data.unitPrice) / 100
            )} | Tax: ${getFormattedAmount(
              (Number(data.linePriceWithTax) - Number(data.linePrice)) / 100
            )} (18%) ${
              Number(data?.linePrice) - Number(data.discountedLinePrice) > 0
                ? '| Savings: '
                : ''
            }`}
            {Number(data?.linePrice) - Number(data.discountedLinePrice) > 0 && (
              <Text
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.middleGreen.color,
                  fontSize: 14,
                }}
              >
                {`${getFormattedAmount(
                  (Number(data?.linePrice) - Number(data.discountedLinePrice)) /
                    100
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
          {`${getFormattedAmount(
            Number(data?.proratedLinePriceWithTax) / 100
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
