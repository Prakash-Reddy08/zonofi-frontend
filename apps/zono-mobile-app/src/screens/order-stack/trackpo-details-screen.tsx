import {
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CfaDivisionListItem,
  HeaderWithSub,
  IconButtonGroup,
  InvoiceLedgerAccordion,
  OrderLedgerAccordion,
  OrderLedgerDetails,
  OrderedProductsListItem,
  SVGS,
  SearchBar,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React from 'react';
import _ from 'lodash';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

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

const CFAS = [
  {
    name: 'Aditi Khanapur',
    skus: 3,
    orderId: '#4IXIYFH',
    status: 'Submitted',
  },
  {
    name: 'Harman Agrawal',
    skus: 1,
    orderId: '#4IXIYFH',
    status: 'Acknowledged By CFA',
  },
  {
    name: 'Hirsha Nair',
    skus: 2,
    orderId: '#4IXIYFH',
    status: 'Invoiced',
  },
  {
    name: 'Vaibhav Koppad',
    skus: 4,
    orderId: '#WF738RZ',
    status: 'Billed',
  },
];

export const TrackPODetailsScreen: React.FC<
  OrderStackNavProps<'TrackPODetailsScreen'>
> = () => {
  const [searchMode, setSearchMode] = React.useState(false);
  return (
    <View style={[globalStyles.flex1]}>
      <ScrollView
        scrollEnabled={!searchMode}
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].brightGray },
        ]}
      >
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
          <View style={[globalStyles.flexRowAlCenter]}>
            <View style={[globalStyles.flex1]}>
              <HeaderWithSub
                header="Order Date 27/04/2023"
                sub="#4IXIYFH"
                subColor={colors['lightTheme'].crayolaBlue}
                subFontStyle={globalStyles.poppinSemiBold16}
                subPositionEnd={false}
              />
              <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
                <Text
                  style={[
                    globalStyles.poppinMedium10,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  Order by
                </Text>

                <TouchableOpacity
                  style={[globalStyles.flexRowAlCenter, globalStyles.mL4]}
                >
                  <Text
                    style={[
                      globalStyles.poppinSemiBold10,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    Ojaswini Kurabar
                  </Text>
                  <Icon
                    name="right"
                    type="antdesign"
                    size={10}
                    color={colors['lightTheme'].brandiesBlue}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[globalStyles.flex1]}>
              <HeaderWithSub
                header={Strings.NO_OF_ORDERS}
                sub="10"
                subFontStyle={globalStyles.poppinMedium16}
                subPositionEnd={false}
              />
              <TouchableOpacity
                style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold10,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.VIEW_ORDERS}
                </Text>
                <Icon
                  name="right"
                  type="antdesign"
                  size={10}
                  color={colors['lightTheme'].brandiesBlue}
                />
              </TouchableOpacity>
            </View>
          </View>
          <Divider
            style={[globalStyles.divider, globalStyles.mT20, globalStyles.mB20]}
          />
          <OrderLedgerDetails />
          <InvoiceLedgerAccordion />
        </View>
        <IconButtonGroup />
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
              {Strings.PURCHASE_ORDER_DETAILS}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity
                onPress={() => {
                  setSearchMode(true);
                }}
                style={[globalStyles.mR12]}
              >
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
          {CFAS.map((val) => {
            return (
              <CfaDivisionListItem
                list={DATA.map((val) => (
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
                name={val.name}
                orderId={val.orderId}
                skuCount={val.skus}
                status={val.status}
              />
            );
          })}
        </View>
      </ScrollView>
      {searchMode && (
        <Animated.View
          style={{
            position: 'absolute',
            height: ACTUAL_HEIGHT,
            width: ACTUAL_WIDTH,
            backgroundColor: colors['lightTheme'].brightGray,
          }}
          entering={SlideInDown}
          exiting={SlideOutDown}
        >
          <ScrollView
            style={[
              {
                backgroundColor: colors['lightTheme'].brightGray,
              },
            ]}
          >
            <View
              style={[
                globalStyles.borderRd8,
                globalStyles.mH12,
                globalStyles.pV16,
                globalStyles.mT8,
                { backgroundColor: colors['lightTheme'].secondary },
              ]}
            >
              <View style={[globalStyles.flexRowAlCenter]}>
                <SearchBar
                  placeholder={Strings.SEARCH_SKU_PROD_TITLE}
                  crossIcon
                  onCrossIconPress={() => {
                    setSearchMode(false);
                  }}
                  containerStyle={[
                    globalStyles.p12,
                    {
                      elevation: 5, // Android elevation for shadow
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 20,
                      backgroundColor: '#fff',
                    },
                  ]}
                  placeHolderStyle={[globalStyles.poppinMedium10]}
                />
                <TouchableOpacity style={[globalStyles.mH8]}>
                  <Icon
                    name="sliders"
                    type="font-awesome"
                    size={25}
                    color={colors['lightTheme'].grey}
                  />
                </TouchableOpacity>
              </View>
              <Divider
                style={[
                  globalStyles.divider,
                  { backgroundColor: colors['lightTheme'].black },
                ]}
              />
              <View style={[globalStyles.mH8]}>
                {CFAS.map((val) => {
                  return (
                    <CfaDivisionListItem
                      list={DATA.map((val) => (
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
                      name={val.name}
                      orderId={val.orderId}
                      skuCount={val.skus}
                      status={val.status}
                    />
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
};
