/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import ProductDetailsItem from '../product-details-item/product-details-item';
import ProductDetailsSection from '../product-details-section/product-details-section';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';

export interface ProductOtherDetailsProps {
  productDetails: ProductDetailsInputData;
  enableIcon: boolean;
}

export const ProductOtherDetails: React.FC<ProductOtherDetailsProps> = ({
  productDetails,
  enableIcon,
}) => {
  const data = [
    {
      heading: 'Product Attributes',
      value: (
        <View>
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem
                heading={'Sort Order'}
                value={productDetails?.sortOrder.toString()}
              />
            </View>
            <ProductDetailsItem
              heading={'Min Order Qty'}
              value={productDetails?.minOrderQty.toString()}
            />
          </View>
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem
                heading={'Max Order Qty'}
                value={productDetails?.maxOrderQty.toString()}
              />
            </View>
            <ProductDetailsItem
              heading={'Qty Multiplier'}
              value={productDetails?.qtyMultiplier.toString()}
            />
          </View>
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem
                heading={'Product Expiry'}
                value={productDetails?.warranty}
              />
            </View>
            <ProductDetailsItem
              heading={'Conditions'}
              value={productDetails?.condition}
            />
          </View>
          <ProductDetailsItem heading={'ZINS'} value={''} />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Shipping & Size',
      value: (
        <View>
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem
                heading={'Gross Weight'}
                value={productDetails?.grossWeight.toString()}
              />
            </View>
            <ProductDetailsItem
              heading={'Net Weight'}
              value={productDetails?.netWeight.toString()}
            />
          </View>
          <ProductDetailsItem
            heading={'Volume'}
            value={productDetails?.volume.toString()}
          />
        </View>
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
export default ProductOtherDetails;
