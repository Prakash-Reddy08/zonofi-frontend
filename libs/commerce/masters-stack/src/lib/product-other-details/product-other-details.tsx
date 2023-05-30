/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView } from 'react-native';
import React, { useContext } from 'react';
import { Button, colors, ThemeContext } from '@zonofi/shared';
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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const data = [
    {
      heading: 'Stock And Sales',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <ProductDetailsItem
                heading={'Current Stock'}
                value={productDetails?.stock?.toString() ?? '-'}
              />
            </View>
            <ProductDetailsItem heading={'CFA Inventory'} value={'-'} />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <ProductDetailsItem
                heading={'Sales (Last 30 Days)'}
                value={productDetails?.sales?.toString() ?? '-'}
              />
            </View>
            <ProductDetailsItem heading={'Inventory Days'} value={'-'} />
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
            <View style={styles.width}>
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
            <View style={styles.width}>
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
          <ProductDetailsItem
            heading={'ZINS'}
            value={productDetails?.ZINS?.toString()}
          />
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

  let finalData = enableIcon
    ? data.filter((x) =>
        ['Product Attributes', 'Shipping & Size'].includes(x.heading)
      )
    : data.filter((x) =>
        ['Stock And Sales', 'Product Attributes', 'Shipping & Size'].includes(
          x.heading
        )
      );
  return (
    <>
      <ScrollView
        style={styles.container}
        // contentContainerStyle={{ height: '77vh' }}
      >
        {finalData.map((item) => (
          <ProductDetailsSection
            heading={item.heading}
            value={item.value}
            divider={item.divider}
          />
        ))}
      </ScrollView>
      {!enableIcon && (
        <View style={styles.button}>
          <Button
            variant={'gradient'}
            text={'Add to Cart'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              { fontFamily: theme.fontConfig.semiBold.fontFamily },
            ]}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginHorizontal: 25,
    paddingHorizontal: 20,
    height: '77vh',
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
