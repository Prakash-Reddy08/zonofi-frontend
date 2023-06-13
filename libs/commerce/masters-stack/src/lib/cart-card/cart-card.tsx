import { Strings, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Orderline } from '../extended-orders-cart/extended-orders-cart';
import { SVGS, Tag } from '@zonofi/commerce-design-system';
import AddToCart from '../add-to-cart/add-to-cart';

/* eslint-disable-next-line */
export interface CartCardProps {
  index: number;
  data: Orderline;
}

export const CartCard: React.FC<CartCardProps> = ({ index, data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getTag = (text: string, icon?: string) => {
    return (
      <Tag
        style={{
          backgroundColor: theme.primary,
          text: theme.text.primary,
          ...styles.tag,
        }}
        label={text}
        fontSize={10}
        variant="small"
        iconLeft={<img src={icon} />}
      />
    );
  };

  return (
    <View
      style={{
        backgroundColor:
          index % 2 === 0
            ? colors.blueYonder.opacity5
            : colors.transparent.color,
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
                textDecorationColor: colors.steelBlue.color,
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
            {data.product.name}
          </Text>
          <View style={styles.rowCenter}>
            {data.product?.isSpecial && getTag('Special Product', SVGS.Special)}
            {data.product?.collection &&
              getTag(data.product?.collection, SVGS.New)}
            {data.product?.promotion &&
              (data.product?.promotion?.offer
                ? getTag('Offer', SVGS.offer)
                : getTag('Free Product', SVGS.Free))}
          </View>
        </View>
        <AddToCart />
      </View>
      <View style={styles.row}>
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
          )} | Offer: ${
            data?.product.promotion?.offer
              ? `${data?.product.promotion?.offer}%`
              : data?.product.promotion?.freeProduct
              ? data?.product.promotion?.freeProduct
              : '-'
          } | Tax: ${
            data.tax
              ? `${data.taxPercent}% (${Strings.AMOUNT_RUPPES.replace(
                  'X',
                  data.tax.toLocaleString()
                )})`
              : '-'
          }`}
        </Text>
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
