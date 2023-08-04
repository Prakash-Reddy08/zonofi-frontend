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
export interface ProductDetailsProps {
  productDetails: ProductDetailsInputData;
  enableIcon: boolean;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productDetails,
  enableIcon,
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
            <View style={styles.width}>
              <DetailsItem heading={'UPC'} value={productDetails?.upc} />
            </View>
            <DetailsItem heading={'HSN Code'} value={productDetails?.hsn} />
          </View>
          {!enableIcon && (
            <View style={styles.row}>
              <View style={styles.width}>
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
              {/* <ProductDetailsItem heading={'Category'} value={''} /> */}
            </View>
          )}
          <View style={{ width: '100%' }}>
            <DetailsItem
              heading={'Collections'}
              list={
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {productDetails?.collections?.map((x) =>
                    x === 'New' ? getTag(x, SVGS.New) : getTag(x, SVGS.Folder)
                  )}
                </View>
              }
            />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Pricing & Tax',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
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
            <View style={styles.width}>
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
      heading: 'Base Unit & Pack Size',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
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
      heading: 'Facets',
      value: productDetails?.facets?.map((item) => (
        <View style={styles.row}>
          <View style={styles.width}>
            <DetailsItem
              heading={item?.name}
              value={
                item?.values?.map((x) =>
                  !_.isUndefined(x?.facetValue) ? x?.facetValue.toString() : ''
                )[0]
              }
            />
          </View>
        </View>
      )),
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

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: '77vh',
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  width: {
    width: '50%',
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
export default ProductDetails;
