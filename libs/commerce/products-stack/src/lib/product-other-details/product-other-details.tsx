/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import { colors, DetailsItem } from '@zonofi/shared';
import { DetailsSection } from '@zonofi/shared';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import EStyleSheet from 'react-native-extended-stylesheet';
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
      heading: 'Stock And Sales',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Current Stock'}
                value={productDetails?.stock?.toString() ?? '-'}
              />
            </View>
            <DetailsItem heading={'CFA Inventory'} value={'-'} />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Sales (Last 30 Days)'}
                value={productDetails?.sales?.toString() ?? '-'}
              />
            </View>
            <DetailsItem heading={'Inventory Days'} value={'-'} />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Product Attributes',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Sort Order'}
                value={productDetails?.sortOrder.toString()}
              />
            </View>
            <DetailsItem
              heading={'Remaining Shelf Life'}
              value={
                productDetails?.minRemShelfLife &&
                productDetails?.minRemShelfLife > 0
                  ? productDetails?.minRemShelfLife
                  : '-'
              }
            />
            {/* <DetailsItem
              heading={'Min Order Qty'} 
              value={productDetails?.minOrderQty.toString()}
            /> */}
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Max Order Qty'}
                value={productDetails?.maxOrderQty.toString()}
              />
            </View>
            <DetailsItem
              heading={'Qty Multiplier'}
              value={productDetails?.qtyMultiplier.toString()}
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Product Expiry'}
                value={productDetails?.warranty}
              />
            </View>
            <DetailsItem
              heading={'Conditions'}
              value={productDetails?.condition}
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'ZINS'}
                value={productDetails?.ZINS?.toString()}
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Shelf-life in days'}
                value={productDetails?.minRemShelfLife?.toString()}
              />
            </View>
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Shipping & Size',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Gross Weight'}
                value={productDetails?.grossWeight.toString()}
              />
            </View>
            <DetailsItem
              heading={'Net Weight'}
              value={productDetails?.netWeight.toString()}
            />
          </View>
          <DetailsItem
            heading={'Volume'}
            value={productDetails?.volume.toString()}
          />
        </View>
      ),
      divider: false,
    },
  ];

  const finalData = enableIcon
    ? data.filter((x) =>
        ['Product Attributes', 'Shipping & Size'].includes(x.heading)
      )
    : data.filter((x) =>
        ['Stock And Sales', 'Product Attributes', 'Shipping & Size'].includes(
          x.heading
        )
      );
  return (
    <ScrollView style={styles.container}>
      {finalData?.map((item) => (
        <DetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </ScrollView>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    flex: 1,
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  width: { width: '50%' },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: '2%',
    paddingTop: '1%',
    paddingBottom: '2%',
  },
});
export default ProductOtherDetails;
