/* eslint-disable-next-line */
import React, { useContext, useMemo } from 'react';
import { View, StyleSheet, ScrollView, Text, Image } from 'react-native';
import SchemeDetailsItem from '../scheme-details-item/scheme-details-item';
import {
  useAppSelector,
  getActivePOOrderLines,
  POLineData,
  useUpdateActiveOrderItemMutation,
  getPrincipalWorkspaceDetails,
  GetScheme,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { Button, Environment, ThemeContext, colors } from '@zonofi/shared';
import SchemeDetailsSection from '../scheme-details-section/scheme-details-section';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import { AddToCart } from '@zonofi/seller-design-system';

export interface SchemeDetailsProps {
  schemeDetails: GetScheme;
  isPrincipal: boolean;
  isCfa: boolean;
}

export const SchemeDetails: React.FC<SchemeDetailsProps> = ({
  schemeDetails,
  isPrincipal,
  isCfa,
}) => {
  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [addToCart, addToCartResponse] = useUpdateActiveOrderItemMutation();
  const orderLines = useAppSelector(getActivePOOrderLines);
  const loggedInUserType = useGetLoggedInUserType();

  const onSubmit = () => {
    addToCart({
      sellerWorkspaceId: selectedPrincipal.sellerId,
      body: {
        sellerWorkspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        lines: [
          {
            productVariantId: schemeDetails?.productVariantId,
            quantity: schemeDetails?.schemeMinQty,
          },
        ],
      },
    });
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const productInACart = useMemo(
    () =>
      orderLines?.find(
        (x: POLineData) =>
          schemeDetails?.productVariantId &&
          x?.productVariantId === schemeDetails?.productVariantId
      )?.quantity || 0,

    [orderLines, schemeDetails]
  );

  const offer_details = schemeDetails.slabs.map((slab) => {
    let MinQty;
    let MaxQty;
    let FreeQty;
    slab?.args.forEach((e) => {
      if (e.name.includes('qtyXFrom') || e.name.includes('minimumQty')) {
        MinQty = e.value.toString();
      }
      if (e.name.includes('qtyXTo') || e.name.includes('maximumQty')) {
        MaxQty = e.value.toString();
      }
      if (e.name.includes('qtyY') || e.name.includes('discount')) {
        FreeQty = e.value.toString();
      }
    });
    return (
      <View style={styles.row}>
        <View style={styles.container3}>
          <SchemeDetailsItem
            heading={'Min Qty'}
            value={!_.isUndefined(MinQty) ? MinQty : ''}
          />
        </View>
        <View style={styles.container3}>
          <SchemeDetailsItem
            heading={'Max Qty'}
            value={!_.isUndefined(MaxQty) ? MaxQty : ''}
          />
        </View>
        <View style={styles.container3}>
          <SchemeDetailsItem
            heading={
              schemeDetails?.promotionType === 'product_discount' ||
              schemeDetails?.promotionType === 'products_percentage_discount'
                ? 'Discount'
                : 'Free Qty'
            }
            value={
              schemeDetails?.promotionType === 'product_discount' ||
              schemeDetails?.promotionType === 'products_percentage_discount'
                ? `${FreeQty}%`
                : FreeQty + ' PCS'
            }
            textStyles={{
              color: '#F08943',
              fontStyle: 'italic',
              fontFamily: 'Segoe-UI-Bold',
            }}
          />
        </View>
      </View>
    );
  });

  const data = [
    {
      heading: 'Scheme Details',
      value: (
        <View>
          <SchemeDetailsItem
            heading={'Product Title'}
            value={schemeDetails?.name}
          />
          <View style={styles.offerbox}>
            <Text
              style={[styles.text, { fontFamily: 'Segoe-UI-Bold', width: 250 }]}
            >
              {schemeDetails?.promotionType ===
                'products_percentage_discount' ||
              schemeDetails?.promotionType === 'product_discount'
                ? `For every ${schemeDetails?.schemeMinQty} you will get ${schemeDetails?.discountPercentage}% discount`
                : `For every ${schemeDetails?.schemeMinQty} Pcs you will get ${schemeDetails?.freeQty} Pcs free`}
            </Text>
          </View>
          <View style={[styles.container2]}>
            <Text
              style={[
                styles.heading,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color: theme.text.primary,
                  opacity: 0.5,
                },
              ]}
            >
              Scheme Type
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={[
                  styles.value,
                  {
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                {schemeDetails?.promotionType === 'buy_x_get_y_free'
                  ? 'Free Product'
                  : 'Discount'}
              </Text>
              <Image
                source={{
                  uri:
                    schemeDetails?.promotionType === 'buy_x_get_y_free'
                      ? SVGS.Free
                      : SVGS.offer,
                }}
                style={{
                  marginRight: 8,
                  marginTop: 2,
                  width: 15,
                  height: 15,
                }}
              />
              {schemeDetails.isExclusive ? (
                <View style={styles.box}>
                  <Text style={styles.text2}>EXCLUSIVE</Text>
                </View>
              ) : null}
            </View>
          </View>
          <View
            style={[
              styles.container2,
              { marginTop: -10, marginBottom: -2, maxHeight: 68 },
            ]}
          >
            <Text
              style={[
                styles.heading,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color: theme.text.primary,
                  opacity: 0.5,
                },
              ]}
            >
              Start Date - End Date
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={{ uri: SVGS?.CalendarIcon }}
                style={{
                  marginRight: 8,
                  marginTop: 2,
                  width: 15,
                  height: 15,
                }}
              />
              <Text
                style={[
                  styles.value,
                  {
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                {`${getSelectedDay(schemeDetails?.startsAt)} - ${getSelectedDay(
                  schemeDetails?.endsAt
                )}`}
              </Text>
            </View>
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Offer Details',
      value: [...offer_details],
      divider: true,
    },
    {
      heading: 'Product Details',
      value: (
        <>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'SKU Code'}
                value={schemeDetails?.sku}
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={isPharmConnect ? 'PTS' : 'Buying Price'}
                value={
                  schemeDetails?.pts.toString()
                    ? `₹ ${(Number(schemeDetails?.pts) / 100 ?? 0).toFixed(2)}`
                    : `-`
                }
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={isPharmConnect ? 'PTR' : 'Selling Price'}
                value={
                  schemeDetails?.ptr
                    ? `₹ ${(Number(schemeDetails?.ptr) / 100 ?? 0).toFixed(2)}`
                    : '-'
                }
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'MRP'}
                value={
                  schemeDetails?.mrp !== '-'
                    ? `₹ ${(Number(schemeDetails?.mrp) / 100 ?? 0).toFixed(2)}`
                    : `-`
                }
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem heading={'UPC'} value={schemeDetails?.upc} />
            </View>
          </View>
        </>
      ),
      divider: true,
    },
    {
      heading: 'Base Unit & Pack Size',
      value: (
        <>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Base UoM'}
                value={schemeDetails?.baseUom ?? ''}
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Pack Size'}
                value={schemeDetails?.packSize.toString()}
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Box Qty'}
                value={schemeDetails?.boxQty?.toString()}
              />
            </View>
          </View>
        </>
      ),
      divider: false,
    },
  ];

  return (
    <>
      <ScrollView
        style={{
          paddingHorizontal: 10,
          paddingVertical: 20,
          flex: 1,
        }}
      >
        {data?.map((item) => (
          <SchemeDetailsSection
            heading={item.heading}
            value={item.value}
            divider={item.divider}
          />
        ))}
      </ScrollView>
      {!isPrincipal &&
        !isCfa && loggedInUserType === 'distributor' &&
        (productInACart === 0 ? (
          <View style={styles.button}>
            <Button
              variant={'gradient'}
              text={'Add to Cart'}
              onPress={() => onSubmit()}
              gradientColors={Object.values(theme.gradientButton)}
              outerStyle={{ marginVertical: 8 }}
              style={{
                paddingVertical: 16,
                paddingHorizontal: 40,
                borderRadius: 6,
              }}
              textStyle={[
                styles.buttonText,
                { fontFamily: theme.fontConfig.semiBold.fontFamily },
              ]}
              isLoading={addToCartResponse.isLoading}
            />
          </View>
        ) : (
          <View
            style={{
              paddingBottom: 10,
              paddingHorizontal: 20,
              alignItems: 'center',
              justifyContent: 'space-between',
              flexDirection: 'row',
              shadowColor: '#000000',
              shadowOffset: { height: -6, width: 0 },
              shadowOpacity: 0.1,
              shadowRadius: 6,
              borderTopWidth: 1,
              borderStyle: 'solid',
              borderColor: theme.enableEdit ? 'rgb(41, 41, 51)' : '#C9CCD680',
            }}
          >
            <Text
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              Scheme Product added to cart
            </Text>
            <View style={{ marginRight: 20 }}>
              <AddToCart selectedOrder={schemeDetails?.selectedOrder} />
            </View>
          </View>
        ))}
    </>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue } from '@zonofi/common';

const styles = EStyleSheet.create({
  container: {
    marginLeft: 20,
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  width: {
    width: '50%',
    maxHeight: 68,
  },
  container3: {
    width: '33%',
    maxHeight: 68,
  },
  offerbox: {
    borderWidth: 1,
    borderColor: '#DFE0E0B3',
    flexDirection: 'row',
    alignItems: 'center',
    width: '94%',
    borderRadius: 4,
    height: 32,
  },
  text: {
    color: '#F08943',
    fontStyle: 'italic',
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 4,
  },
  container2: {
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 25,
  },
  heading: {
    fontSize: 12,
    paddingBottom: 6,
  },
  value: {
    fontSize: 16,
    marginRight: 8,
  },
  box: {
    backgroundColor: '#EED3E9',
    width: 67,
    height: 16,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text2: {
    color: '#853071',
    fontSize: 10,
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: 20,
    shadowColor: '#000000',
    shadowOffset: { height: -6, width: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
});

export default SchemeDetails;
