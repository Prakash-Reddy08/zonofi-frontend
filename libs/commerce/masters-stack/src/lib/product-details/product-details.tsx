/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import ProductDetailsItem from '../product-details-item/product-details-item';
import ProductDetailsSection from '../product-details-section/product-details-section';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
export interface ProductDetailsProps {
  productDetails: ProductDetailsInputData;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const data = [
    {
      heading: 'Product Identifiers',
      value: (
        <View>
          <ProductDetailsItem
            heading={'Product Title'}
            value={productDetails?.title}
          />
          <ProductDetailsItem
            heading={'Description'}
            value={productDetails?.description}
          />
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem heading={'UPC'} value={productDetails?.upc} />
            </View>
            <ProductDetailsItem heading={'HSN'} value={productDetails?.hsn} />
          </View>
          <ProductDetailsItem heading={'Collections'} value={''} />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Pricing & Tax',
      value: (
        <View>
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem
                heading={'PTS'}
                value={productDetails?.price}
              />
            </View>
            <ProductDetailsItem heading={'MRP'} value={''} />
          </View>
          <ProductDetailsItem
            heading={'Tax Category'}
            value={
              !_.isUndefined(productDetails?.taxCategoryName) &&
              productDetails?.taxCategoryName.toString()
            }
          />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Base Unit & Pack Size',
      value: (
        <View style={styles.row}>
          <View style={{ width: '50%' }}>
            <ProductDetailsItem
              heading={'Base UoM'}
              value={productDetails?.baseUom}
            />
          </View>
          <ProductDetailsItem
            heading={'Pack Size'}
            value={productDetails?.packSize.toString()}
          />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Facets',
      value: (
        <>
          {productDetails?.facets?.map((item) => (
            <View style={styles.row}>
              {item?.values?.map((x) => (
                <>
                  <View style={{ width: '50%' }}>
                    <ProductDetailsItem
                      heading={'Brand Name'}
                      value={
                        !_.isUndefined(x?.facetValue) &&
                        x?.facetValue.toString()
                      }
                    />
                  </View>
                  <ProductDetailsItem
                    heading={'Brand Code'}
                    value={
                      !_.isUndefined(x?.facetValueCode) &&
                      x?.facetValueCode.toString()
                    }
                  />
                </>
              ))}
            </View>
          ))}
        </>
      ),
      divider: false,
    },
  ];
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ height: '80vh' }}
    >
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
    marginHorizontal: 25,
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
});
export default ProductDetails;
