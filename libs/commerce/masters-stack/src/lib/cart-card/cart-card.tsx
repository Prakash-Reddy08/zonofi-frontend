import { ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface CartCardProps {
  index: number;
  data: any;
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
              {data.productSku}
            </Text>
          </View>
          {data.productTitle}
        </View>
        {data.action}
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
            {`PTS: ${data.unitPrice} | Tax: ${data.tax} ${
              data.savings !== '-' ? '| Savings: ' : ''
            }`}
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
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 16,
            color: theme.text.primary,
          }}
        >
          {`${data.totalPrice}`}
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
