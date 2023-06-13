import {
  CustomPopUp,
  Strings,
  ThemeContext,
  colors,
  customizeSvg,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import DetailsItem from '../details-item/details-item';
import { Button } from '@zonofi/seller-design-system';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface CartSummaryProps {
  cartType: 'unified' | 'mini';
}

export const CartSummary: React.FC<CartSummaryProps> = ({ cartType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const summaryData =
    cartType === 'unified'
      ? [
          { header: Strings.SKU_COUNT, value: '311' },
          { header: Strings.TOTAL_FREE_ITEMS, value: '300' },
          {
            header: Strings.TOTAL_ORDER_VALUE,
            value: Strings.AMOUNT_RUPPES.replace(
              'X',
              (150000).toLocaleString()
            ),
            marked: 'left',
          },
          {
            header: Strings.SCHEME_SAVINGS,
            value: Strings.AMOUNT_RUPPES.replace('X', (50000).toLocaleString()),
            bold: true,
            color: colors.middleGreen.color,
          },
          {
            header: Strings.GROSS_ORDER_NUMBER,
            value: Strings.AMOUNT_RUPPES.replace(
              'X',
              (100000).toLocaleString()
            ),
          },
          {
            header: Strings.TAX_ADDED,
            value: Strings.AMOUNT_RUPPES.replace('X', (25000).toLocaleString()),
          },
          {
            header: Strings.NET_ORDER_VALUE_EQUALS,
            value: Strings.AMOUNT_RUPPES.replace('X', (75000).toLocaleString()),
            bold: true,
            color: colors.mariGold.primary,
          },
        ]
      : [
          { header: Strings.SKU_COUNT, value: '311' },
          {
            header: Strings.TOTAL_ORDER_VALUE,
            value: Strings.AMOUNT_RUPPES.replace(
              'X',
              (150000).toLocaleString()
            ),
          },
          {
            header: Strings.SCHEME_SAVINGS,
            value: Strings.AMOUNT_RUPPES.replace('X', (50000).toLocaleString()),
            bold: true,
            color: colors.middleGreen.color,
          },
          {
            header: Strings.NET_ORDER_VALUE_EQUALS,
            value: Strings.AMOUNT_RUPPES.replace('X', (75000).toLocaleString()),
            bold: true,
            color: colors.mariGold.primary,
            marked: 'right',
          },
        ];

  const displayData = (
    header: string,
    value: string,
    color?: string,
    bold?: boolean,
    marked?: string
  ) => {
    const detailsItem = () => (
      <DetailsItem
        heading={header}
        value={value}
        fontSize={20}
        textColor={color}
        valueFont={
          !_.isUndefined(bold) && bold ? theme.fontConfig.bold : undefined
        }
      />
    );

    return !_.isUndefined(marked) ? (
      marked === 'right' ? (
        <DetailsItem
          heading={header}
          list={
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={[
                  { fontSize: 20, color: color, marginRight: 4 },
                  !_.isUndefined(bold) && bold
                    ? theme.fontConfig.bold
                    : theme.fontConfig.regular,
                ]}
              >
                {value}
              </Text>
              <CustomPopUp
                icon={
                  <>
                    {customizeSvg(SVGS.Info, { fill: colors.steelBlue.color })}
                  </>
                }
                event="hover"
                arrow={false}
                content={<Text>Info</Text>}
              />
            </View>
          }
        />
      ) : (
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              backgroundColor: colors.grey.color,
              width: 1,
              marginVertical: 16,
            }}
          />
          {detailsItem()}
        </View>
      )
    ) : (
      detailsItem()
    );
  };

  return (
    <View
      style={[
        cartType === 'unified' && {
          backgroundColor: theme.table.linearGradient.primary,
          borderRadius: 8,
          paddingVertical: 8,
          paddingHorizontal: 16,
        },
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
      ]}
    >
      {summaryData.map((item) =>
        displayData(item.header, item.value, item.color, item.bold, item.marked)
      )}
      {cartType === 'unified' && (
        <Button
          variant={'gradient'}
          text={Strings.CHECKOUT}
          outerStyle={{ marginVertical: 8 }}
          style={{
            paddingVertical: 16,
            paddingHorizontal: 40,
            borderRadius: 6,
          }}
        />
      )}
    </View>
  );
};

export default CartSummary;
