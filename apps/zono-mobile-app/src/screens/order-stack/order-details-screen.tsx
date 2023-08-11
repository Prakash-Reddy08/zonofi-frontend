import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  HeaderWithSub,
  IconButtonGroup,
  OrderInformationDetailsCard,
  OrderLedgerAccordion,
  OrderedProductsListItem,
  SVGS,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React from 'react';
import _ from 'lodash';

const DATA = [
  {
    name: 'Johnson baby shampoo 100ml',
    code: 'TMNQPKJNCKSN',
    tag: 'Medicine',
    promotionType: 'free',
    promotion: '9 + 1 FREE',
    freeQty: 5,
    promotionPrice: 1415,
    invoicedItems: 45,
    invoicedAmt: 15027,
    pts: 283,
    qty: 50,
    gstPercent: 12,
    gstPrice: 2992,
  },
  {
    name: 'Johnson baby shampoo 100ml',
    code: 'TMNQPKJNCKSN',
    tag: 'Medicine',
    promotionType: 'buy_x',
    promotion: Strings.BUY_X_GET_Y.replace('X', '60').replace('Y', '5'),
    discount: 5,
    promotionPrice: 215,
    invoicedItems: 45,
    invoicedAmt: 15027,
    pts: 283,
    qty: 50,
    gstPercent: 12,
    gstPrice: 2992,
  },
  {
    name: 'Johnson baby shampoo 100ml',
    code: 'TMNQPKJNCKSN',
    tag: 'Medicine',
    invoicedItems: 45,
    invoicedAmt: 15027,
    pts: 283,
    qty: 50,
    gstPercent: 12,
    gstPrice: 2992,
  },
];

export const OrderDetailsScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = () => {
  return (
    <ScrollView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].brightGray },
      ]}
    >
      <OrderInformationDetailsCard />
      <IconButtonGroup />
      {
        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mH12,
            globalStyles.pV16,
            globalStyles.pH12,
            globalStyles.mV12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <Text style={[globalStyles.poppinBold16]}>
              {Strings.ORDERED_PRODUCTS}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity style={[globalStyles.mR12]}>
                <Icon
                  type="evilicon"
                  name="search"
                  size={28}
                  color={colors['lightTheme'].grey}
                />
              </TouchableOpacity>
              <TouchableOpacity>
                <Icon
                  name="sliders"
                  type="font-awesome"
                  size={25}
                  color={colors['lightTheme'].grey}
                />
              </TouchableOpacity>
            </View>
          </View>
          <Divider style={[globalStyles.divider]} />
          {DATA.map((val) => (
            <OrderedProductsListItem
              code={val.code}
              gstPercent={val.gstPercent}
              gstPrice={val.gstPrice}
              invoicedAmt={val.invoicedAmt}
              name={val.name}
              pts={val.pts}
              qty={val.qty}
              tag={val.tag}
              discount={val.discount}
              freeQty={val.freeQty}
              promotion={val.promotion}
              promotionPrice={val.promotionPrice}
              promotionType={val.promotionType}
            />
          ))}
        </View>
      }
    </ScrollView>
  );
};
