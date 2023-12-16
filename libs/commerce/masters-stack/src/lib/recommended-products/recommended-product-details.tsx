/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView, Text, Image } from 'react-native';
import React, { useContext } from 'react';
import {
  colors,
  ThemeContext,
  titleTruncate,
  DetailsItem,
  getFormattedAmount,
} from '@zonofi/shared';
import ProductDetailsSection from '../product-details-section/product-details-section';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
export interface Props {
  productDetails: ProductDetailsInputData;
}

const currentStockDetailsMock = [
  {
    batchNo: 'RUS-EW332E',
    stock: 100,
    orderedDate: '10/06/2023',
  },
  {
    batchNo: 'EIF-EW333E',
    stock: 60,
    orderedDate: '11/07/2023',
  },
  {
    batchNo: 'RUS-EW334E',
    stock: 83,
    orderedDate: '12/08/2023',
  },
];

export const RecommendedProductDetails: React.FC<Props> = ({
  productDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(productDetails?.MRP, 'productDetailsDivision');
  const getTag = (text: string, icon?: string, type?: boolean) => {
    return (
      <View
        style={{
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          padding: 4,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          borderRadius: 4,
          maxWidth: 80,
          marginRight: 15,
          marginBottom: 8,
          backgroundColor: type ? '#EFFBDA' : 'transparent',
        }}
      >
        {icon && <Image source={{ uri: icon }} style={{ padding: 3 }} />}
        <Text
          style={{
            fontSize: 10,
            color: type ? '#7AA049' : theme.text.primary,
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {titleTruncate(text ?? '-', 10)}
        </Text>
      </View>
    );
  };
  const data = [
    {
      heading: 'Product Details',
      value: (
        <View>
          <DetailsItem
            heading={'Product Title'}
            value={productDetails?.title}
          />
          <DetailsItem
            heading={'Description'}
            value={productDetails?.description}
          />
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <DetailsItem heading={'UPC'} value={productDetails?.upc} />
            </View>
            <DetailsItem heading={'HSN Code'} value={productDetails?.hsn} />
          </View>
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <DetailsItem
                heading={'Division'}
                list={
                  <View style={{ flexDirection: 'row' }}>
                    {productDetails?.division?.map((x) =>
                      getTag(x?.name, undefined, true)
                    )}
                  </View>
                }
              />
            </View>
            <DetailsItem heading={'Category'} value={''} />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Current Stock Details',
      value: (
        <View style={styles.row}>
          <View style={styles.oneThirdWidth}>
            <DetailsItem
              heading={'Batch Number'}
              list={
                <View>
                  {currentStockDetailsMock.map((currentStock) => (
                    <Text
                      style={{
                        color: theme.text.primary,
                        fontSize: 16,
                        paddingTop: 10,
                      }}
                    >
                      {currentStock.batchNo}
                    </Text>
                  ))}
                </View>
              }
            />
          </View>
          <View style={styles.oneThirdWidth}>
            <DetailsItem
              heading={'Stock'}
              list={
                <View>
                  {currentStockDetailsMock.map((currentStock) => (
                    <Text
                      style={{
                        color: theme.text.primary,
                        fontSize: 16,
                        paddingTop: 10,
                      }}
                    >
                      {currentStock.stock}
                    </Text>
                  ))}
                </View>
              }
            />
          </View>
          <DetailsItem
            heading={'Ordered Date'}
            list={
              <View>
                {currentStockDetailsMock.map((currentStock) => (
                  <Text
                    style={{
                      color: theme.text.primary,
                      fontSize: 16,
                      paddingTop: 10,
                    }}
                  >
                    {currentStock.orderedDate}
                  </Text>
                ))}
              </View>
            }
          />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Base Unit & Pack Size',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <DetailsItem
                heading={'Base UoM'}
                value={productDetails?.baseUom}
              />
            </View>
            <DetailsItem
              heading={'Pack Size'}
              value={productDetails?.packSize.toString()}
            />
          </View>
          <DetailsItem
            heading={'Box Qty'}
            value={productDetails?.packingInfo ?? '-'}
          />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Pricing & Tax',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <DetailsItem
                heading={'PTS'}
                value={`₹${productDetails?.price}`}
              />
            </View>
            <DetailsItem
              heading={'PTR'}
              value={
                productDetails.PTR && productDetails.PTR !== 0
                  ? getFormattedAmount(productDetails.PTR / 100)
                  : '-'
              }
            />
          </View>
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <DetailsItem
                heading={'MRP'}
                value={`₹${productDetails?.MRP?.toString() ?? '-'}`}
              />
            </View>
            <DetailsItem
              heading={'Tax Category'}
              value={
                !_.isUndefined(productDetails?.taxCategoryName)
                  ? productDetails?.taxCategoryName.toString()
                  : ''
              }
            />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Offer Details',
      value: (
        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <DetailsItem heading={'Min Qty'} value={'66 Pcs'} />
          </View>
          <View style={styles.halfWidth}>
            <DetailsItem heading={'Max Qty'} value={'200 Pcs'} />
          </View>
          <DetailsItem heading={'Discount'} value={'8%'} />
        </View>
      ),
      divider: false,
    },
  ];
  return (
    <ScrollView style={styles.container}>
      {data.map((item) => (
        <ProductDetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </ScrollView>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: '77vh',
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  halfWidth: {
    width: '50%',
  },
  oneThirdWidth: {
    width: '33.33%',
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    marginTop: '1%',
    marginBottom: '2%',
    marginHorizontal: '2%',
  },
});
export default RecommendedProductDetails;
