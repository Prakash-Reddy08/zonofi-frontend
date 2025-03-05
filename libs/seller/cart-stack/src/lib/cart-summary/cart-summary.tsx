import {
  CustomPopUp,
  CustomSvg,
  Strings,
  ThemeContext,
  colors,
  DetailsItem,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { Divider } from 'react-native-paper';
import {
  OrderImportSourceEnum,
  PoFile,
  RecommendedProducts,
  cartSummary,
} from '@zonofi/seller-rtk-store';
import CheckoutButton from '../checkout-button/checkout-button';
import RecommondedCheckoutButton from '../recommonded-checkout-button/recommonded-checkout-button';
// import './cart-summary.css';
import { getFormattedAmount } from '@zonofi/common';

/* eslint-disable-next-line */
export interface CartSummaryProps {
  cartType?: 'unified' | 'mini';
  summary?: cartSummary | any;
  selectedIds?: string[];
  orderType?: OrderImportSourceEnum;
  orderData?: PoFile[];
  isRecommended?: boolean;
  selectedProducts?: RecommendedProducts[];
  resetDataHandler?: () => void;
  isUserPermitted?: boolean;
  postCheckout?: () => void;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  cartType,
  summary,
  selectedIds,
  orderType,
  orderData,
  isRecommended,
  selectedProducts,
  resetDataHandler,
  isUserPermitted,
  postCheckout,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const summaryData = [
    {
      id: 'skuCount',
      header: Strings.SKU_COUNT,
      value: summary?.totalSKUCount ?? 0,
    },
    {
      id: 'totalFreeItems',
      header: Strings.TOTAL_FREE_ITEMS,
      value: summary?.totalFreeQuantity ?? 0,
    },
    {
      id: 'totalOrderValue',
      header: Strings.TOTAL_ORDER_VALUE,
      value: getFormattedAmount(summary?.totalOrderValue),
      marked: cartType === 'unified' ? 'left' : undefined,
      bold: true,
    },
    {
      id: 'schemeSavings',
      header:
        cartType === 'unified' || isRecommended
          ? Strings.SCHEME_SAVINGS
          : Strings.SCHEME_SAVINGS.slice(4),
      value: getFormattedAmount(summary?.totalDiscount),
      bold: true,
      color: colors.middleGreen.color,
    },
    {
      id: 'grossOrderNumber',
      header: Strings.GROSS_ORDER_NUMBER,
      value: getFormattedAmount(
        summary?.totalOrderValue
          ? summary?.totalOrderValue - summary?.totalDiscount
          : 0
      ),
      bold: true,
    },
    {
      id: 'taxAdded',
      header:
        cartType === 'unified' || isRecommended
          ? Strings.TAX_ADDED
          : 'Tax (GST)',
      value: getFormattedAmount(summary?.totalTax),
      bold: true,
    },
    {
      id: 'netOrderValue',
      header:
        cartType === 'unified' || isRecommended
          ? Strings.NET_ORDER_VALUE_EQUALS
          : Strings.NET_ORDER_VALUE_EQUALS.slice(4),
      value: getFormattedAmount(
        (summary?.totalOrderValue ?? 0) +
          (summary?.totalTax ?? 0) -
          (summary?.totalDiscount ?? 0)
      ),
      bold: true,
      color: colors.mariGold.primary,
      marked: cartType === 'mini' ? 'right' : undefined,
    },
  ];

  const displayData = (
    key: number,
    header: string,
    value: string | number,
    color?: string,
    bold?: boolean,
    marked?: string
  ) => {
    const detailsItem = () => (
      <DetailsItem
        key={key}
        heading={header}
        value={value}
        textColor={color}
        valueFont={
          !_.isUndefined(bold) && bold ? theme.fontConfig.bold : undefined
        }
        valueTextId={'cart-summary-value-text'}
        padding={true}
      />
    );

    const infoData = (id: string, total?: boolean) => {
      const data = summaryData.find((x) => x.id === id);
      const sign =
        id === 'schemeSavings' ? '(-)' : id === 'taxAdded' ? '(+)' : '';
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
            {`${sign} ${data?.value}`}
          </Text>
        </View>
      );
    };

    return !_.isUndefined(marked) ? (
      marked === 'right' ? (
        <View>
          <DetailsItem
            key={key}
            heading={header}
            padding={true}
            list={
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text
                  style={[
                    { color: color, marginRight: 4 },
                    !_.isUndefined(bold) && bold
                      ? theme.fontConfig.bold
                      : theme.fontConfig.regular,
                  ]}
                  nativeID="cart-summary-value-text"
                >
                  {value}
                </Text>
                <CustomPopUp
                  icon={
                    <CustomSvg
                      svg={SVGS.InfoComponent}
                      colors={{ fill: colors.steelBlue.color }}
                    />
                  }
                  event="click"
                  arrow={true}
                  content={
                    <View
                      style={[
                        { backgroundColor: theme.primary },
                        { padding: 16, width: 300 },
                      ]}
                    >
                      <Text
                        style={[
                          {
                            ...theme.fontConfig.bold,
                            color: theme.filter.text,
                          },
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
        </View>
      ) : (
        <View
          key={key}
          style={{
            flexDirection: 'row',
            borderLeftWidth: 1,
            borderLeftColor: colors.grey.color,
            // flex: 1,
          }}
        >
          {detailsItem()}
        </View>
      )
    ) : (
      <View>{detailsItem()}</View>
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
          marginVertical: 16,
        },
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        isRecommended && {
          paddingLeft: 10,
          paddingRight: 15,
          backgroundColor: theme.table.linearGradient.primary,
        },
      ]}
    >
      {/* <View style={{ flexDirection: 'row', flex: 1 }}> */}
      {summaryData.map((item, index) =>
        isRecommended ||
        cartType === 'unified' ||
        (cartType === 'mini' && miniCartData.includes(item.id))
          ? displayData(
              index,
              item.header,
              item.value,
              item.color,
              item.bold,
              item.marked
            )
          : null
      )}
      {cartType === 'unified' && (
        <CheckoutButton
          selectedIds={selectedIds ?? []}
          postCheckout={postCheckout}
          orderType={orderType}
          orderData={orderData ?? []}
        />
      )}
      {isRecommended && isUserPermitted && (
        <RecommondedCheckoutButton
          resetDataHandler={resetDataHandler}
          selectedProducts={selectedProducts ?? []}
        />
      )}
      {/* </View> */}
    </View>
  );
};

export default CartSummary;
