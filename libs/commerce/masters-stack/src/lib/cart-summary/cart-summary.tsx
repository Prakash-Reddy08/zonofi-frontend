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
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface CartSummaryProps {
  cartType: 'unified' | 'mini';
}

export const CartSummary: React.FC<CartSummaryProps> = ({ cartType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const summaryData = [
    { id: 'skuCount', header: Strings.SKU_COUNT, value: '311' },
    { id: 'totalFreeItems', header: Strings.TOTAL_FREE_ITEMS, value: '300' },
    {
      id: 'totalOrderValue',
      header: Strings.TOTAL_ORDER_VALUE,
      value: Strings.AMOUNT_RUPPES.replace('X', (150000).toLocaleString()),
      marked: cartType === 'unified' ? 'left' : undefined,
    },
    {
      id: 'schemeSavings',
      header:
        cartType === 'unified'
          ? Strings.SCHEME_SAVINGS
          : Strings.SCHEME_SAVINGS.slice(4),
      value: Strings.AMOUNT_RUPPES.replace('X', (50000).toLocaleString()),
      bold: true,
      color: colors.middleGreen.color,
    },
    {
      id: 'grossOrderNumber',
      header: Strings.GROSS_ORDER_NUMBER,
      value: Strings.AMOUNT_RUPPES.replace('X', (100000).toLocaleString()),
    },
    {
      id: 'taxAdded',
      header: cartType === 'unified' ? Strings.TAX_ADDED : 'Tax (GST)',
      value: Strings.AMOUNT_RUPPES.replace('X', (25000).toLocaleString()),
    },
    {
      id: 'netOrderValue',
      header:
        cartType === 'unified'
          ? Strings.NET_ORDER_VALUE_EQUALS
          : Strings.NET_ORDER_VALUE_EQUALS.slice(4),
      value: Strings.AMOUNT_RUPPES.replace('X', (75000).toLocaleString()),
      bold: true,
      color: colors.mariGold.primary,
      marked: cartType === 'mini' ? 'right' : undefined,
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
        valueFontSize={20}
        textColor={color}
        valueFont={
          !_.isUndefined(bold) && bold ? theme.fontConfig.bold : undefined
        }
      />
    );

    const infoData = (id: string, total?: boolean) => {
      const data = summaryData.find((x) => x.id === id);
      return (
        <View
          style={{
            paddingVertical: 4,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text
            style={{
              ...theme.fontConfig.regular,
              fontSize: 12,
              color:
                !_.isUndefined(total) && total
                  ? theme.text.primary
                  : theme.filter.text,
            }}
          >
            {data?.header}
          </Text>
          <Text
            style={[
              !_.isUndefined(bold) && bold
                ? theme.fontConfig.bold
                : theme.fontConfig.regular,
              { fontSize: 12, color: data?.color ?? theme.text.primary },
            ]}
          >
            {data?.value}
          </Text>
        </View>
      );
    };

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
                event="click"
                arrow={true}
                content={
                  <View
                    style={[
                      { backgroundColor: theme.primary },
                      { padding: 16, maxWidth: 300 },
                    ]}
                  >
                    <Text
                      style={[
                        { ...theme.fontConfig.bold, color: theme.filter.text },
                        { letterSpacing: 1, fontSize: 10 },
                      ]}
                    >
                      FULL CART SUMMARY
                    </Text>
                    {infoData('totalOrderValue')}
                    {infoData('schemeSavings')}
                    {infoData('taxAdded')}
                    <Divider
                      style={{
                        backgroundColor: colors.chineseWhite.primary,
                        height: 1,
                        marginVertical: 4,
                      }}
                    />
                    {infoData('netOrderValue', true)}
                  </View>
                }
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

  const miniCartData = [
    'skuCount',
    'totalOrderValue',
    'schemeSavings',
    'netOrderValue',
  ];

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
        cartType === 'unified' ||
        (cartType === 'mini' && miniCartData.includes(item.id))
          ? displayData(
              item.header,
              item.value,
              item.color,
              item.bold,
              item.marked
            )
          : null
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
