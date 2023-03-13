import { AccordionList } from '@zonofi/commerce-design-system';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import { colors, DropDownOptions, fontConfig } from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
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
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productDetails,
  editableView,
  setProductData,
  productData,
  taxResponse,
}) => {
  const ProductDetailsList = [
    {
      title: 'Description',
      contents: <Text style={styles.text}>{productDetails?.description}</Text>,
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
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'TAX CODE'}
            value={productDetails?.taxCategoryName}
          />
        </View>
      ),
    },
    {
      title: 'Features',
      contents: (
        <View style={{ paddingRight: '3%' }}>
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
    // {
    //   title: 'Drug',
    //   contents: <></>,
    // },
    // {
    //   title: 'Molecule',
    //   contents: <></>,
    // },
    // {
    //   title: 'Shipping & Sizing',
    //   contents: <></>,
    // },
    // {
    //   title: 'Media',
    //   contents: <></>,
    // },
  ];
  return (
    <>
      {!editableView ? (
        <AccordionList list={ProductDetailsList} />
      ) : (
        <ProductEditDetails
          setProductData={setProductData}
          productData={productData}
          taxResponse={taxResponse}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    ...fontConfig.default.regular,
    color: colors.white.color,
  },
  identifiers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // borderWidth: 1,
    // borderRadius: 6,
    // borderColor: colors.onyx.primary,
    paddingRight: '3%',
    // paddingLeft: '-3%',

    // alignItems: 'center',
    paddingVertical: '3%',
  },
});
export default ProductDetails;
