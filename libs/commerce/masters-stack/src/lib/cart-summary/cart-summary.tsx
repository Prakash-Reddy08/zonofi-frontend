import { Strings, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import DetailsItem from '../details-item/details-item';
import { Button } from '@zonofi/seller-design-system';

/* eslint-disable-next-line */
export interface CartSummaryProps {}

export const CartSummary: React.FC<CartSummaryProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <DetailsItem heading={Strings.SKU_COUNT} value="311" fontSize={20} />
      <DetailsItem
        heading={Strings.TOTAL_FREE_ITEMS}
        value="300"
        fontSize={20}
      />
      <View style={{ flexDirection: 'row' }}>
        <View
          style={{
            backgroundColor: colors.grey.color,
            width: 1,
            marginVertical: 16,
          }}
        />
        <DetailsItem
          heading={Strings.TOTAL_ORDER_VALUE}
          value={Strings.AMOUNT_RUPPES.replace('X', (150000).toLocaleString())}
          fontSize={20}
        />
      </View>
      <DetailsItem
        heading={Strings.SCHEME_SAVINGS}
        value={Strings.AMOUNT_RUPPES.replace('X', (50000).toLocaleString())}
        fontSize={20}
        valueFont={theme.fontConfig.bold}
        textColor={colors.middleGreen.color}
      />
      <DetailsItem
        heading={Strings.GROSS_ORDER_NUMBER}
        value={Strings.AMOUNT_RUPPES.replace('X', (100000).toLocaleString())}
        fontSize={20}
      />
      <DetailsItem
        heading={Strings.TAX_ADDED}
        value={Strings.AMOUNT_RUPPES.replace('X', (25000).toLocaleString())}
        fontSize={20}
      />
      <DetailsItem
        heading={Strings.NET_ORDER_VALUE_EQUALS}
        value={Strings.AMOUNT_RUPPES.replace('X', (75000).toLocaleString())}
        fontSize={20}
        valueFont={theme.fontConfig.bold}
        textColor={colors.mariGold.primary}
      />
      <Button
        variant={'gradient'}
        text={Strings.CHECKOUT}
        outerStyle={{ marginVertical: 8 }}
        style={{ paddingVertical: 16, paddingHorizontal: 40, borderRadius: 6 }}
      />
    </View>
  );
};

export default CartSummary;
