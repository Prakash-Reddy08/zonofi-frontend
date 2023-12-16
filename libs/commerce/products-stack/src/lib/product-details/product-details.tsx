import { AccordionList } from '@zonofi/commerce-design-system';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import {
  colors,
  DropDownOptions,
  fontConfig,
  ThemeContext,
} from '@zonofi/shared';
import { style } from 'd3';
import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { emptyState } from '../product-details-drawer/product-details-drawer';
import ProductDetailsItemInfo from '../product-details-info-item/product-details-info-item';
import ProductEditDetails from '../product-edit-details/product-edit-details';
import ProductFeaturesItem from '../product-features-item/product-features-item';

/* eslint-disable-next-line */
export interface ProductDetailsProps {
  productDetails: ProductDetailsInputData;
  editableView: boolean;
  setProductData: (emptyState: ProductDetailsInputData) => void;
  productData: ProductDetailsInputData;
  taxResponse: DropDownOptions[];
  selectedId: number;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productDetails,
  editableView,
  setProductData,
  productData,
  taxResponse,
  selectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const ProductDetailsList = [
    {
      title: 'Description',
      contents: (
        <Text
          style={[
            styles.text,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {productDetails?.description}
        </Text>
      ),
    },
    {
      title: 'Identifiers',
      contents: (
        <View style={styles.identifiers}>
          <ProductDetailsItemInfo
            title={'SKU CODE'}
            value={productDetails?.sku}
          />
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'HSN CODE'}
            value={productDetails?.hsn}
          />
        </View>
      ),
    },
    {
      title: 'Pricing',
      contents: (
        <View style={styles.identifiers}>
          <ProductDetailsItemInfo
            title={'PRICE'}
            value={`₹${productDetails?.price}`}
          />
          <ProductDetailsItemInfo
            title={'TAX CODE'}
            value={productDetails?.taxCategoryName}
          />
          <ProductDetailsItemInfo title={''} value={''} />
        </View>
      ),
    },
    {
      title: 'Features',
      contents: (
        <View style={styles.features}>
          {productDetails?.facets?.map((item) => {
            return (
              <ProductFeaturesItem
                domain={item?.name}
                domainValue={item?.values?.map((x) => x?.facetValue).join(', ')}
              />
            );
          })}
        </View>
      ),
    },
  ];
  return (
    <>
      {!editableView ? (
        <AccordionList list={ProductDetailsList} />
      ) : (
        <>
          <ProductEditDetails
            setProductData={setProductData}
            productData={productData}
            taxResponse={taxResponse}
            selectedId={selectedId}
          />
        </>
      )}
    </>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  text: {
    fontSize: 14,
    // ...fontConfig.default.regular,
    // color: colors.white.color,
  },
  identifiers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: '3%',
    paddingVertical: '3%',
  },
  features: { paddingRight: '3%' },
});
export default ProductDetails;
