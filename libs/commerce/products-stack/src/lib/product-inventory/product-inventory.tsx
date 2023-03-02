import { AccordionList } from '@zonofi/commerce-design-system';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import { colors, DropDownOptions } from '@zonofi/shared';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import ProductDetailsItemInfo from '../product-details-info-item/product-details-info-item';
import ProductEditInventory from '../product-edit-inventory/product-edit-inventory';

/* eslint-disable-next-line */
export interface ProductInventoryProps {
  productDetails: ProductDetailsInputData;
  editableView: boolean;
  setProductData: (emptyState: ProductDetailsInputData) => void;
  productData: ProductDetailsInputData;
  initialDivisions: DropDownOptions[];
  selectedDivisions: string[];
  setSelectedDivisions: (type: string[]) => void;
}

export const ProductInventory: React.FC<ProductInventoryProps> = ({
  productDetails,
  editableView,
  setProductData,
  productData,
  initialDivisions,
  selectedDivisions,
  setSelectedDivisions,
}) => {
  const ProductInventoryViewList = [
    {
      title: 'Product Attributes',
      contents: (
        <View style={styles.attribute}>
          <View style={styles.justify}>
            <View style={styles.margin}>
              <ProductDetailsItemInfo
                title={'Sort Order'}
                value={productDetails?.sortOrder}
              />
            </View>
            <ProductDetailsItemInfo
              title={'Min Order Qty'}
              value={productDetails?.minOrderQty}
            />
          </View>
          <View style={styles.justify}>
            <ProductDetailsItemInfo
              title={'Max Order Qty'}
              value={productDetails?.maxOrderQty}
            />
            <ProductDetailsItemInfo
              title={'Qty Multiplier'}
              value={productDetails?.qtyMultiplier}
            />
          </View>
          <View style={styles.justify}>
            <ProductDetailsItemInfo
              title={'Warranty'}
              value={productDetails?.warranty}
            />
            <ProductDetailsItemInfo
              title={'Condition'}
              value={productDetails?.condition}
            />
          </View>
        </View>
      ),
    },
    {
      title: 'Base Unit And Pack Size',
      contents: (
        <View style={styles.baseUnit}>
          <ProductDetailsItemInfo
            title={'Base UOM'}
            value={productDetails?.baseUom}
          />
          <ProductDetailsItemInfo
            title={'Pack Size'}
            value={productDetails?.packSize}
          />
          <ProductDetailsItemInfo title={''} value={''} />
        </View>
      ),
    },
    {
      title: 'Shipping & Sizing',
      contents: (
        <View style={styles.shipping}>
          <ProductDetailsItemInfo
            title={'Gross Weight'}
            value={productDetails?.grossWeight}
          />
          <ProductDetailsItemInfo
            title={'Net Weight'}
            value={productDetails?.netWeight}
          />
          <ProductDetailsItemInfo
            title={'Volume'}
            value={productDetails?.volume}
          />
        </View>
      ),
    },
  ];

  return (
    <>
      {!editableView ? (
        <AccordionList list={ProductInventoryViewList} />
      ) : (
        <ProductEditInventory
          setProductData={setProductData}
          productData={productData}
          initialDivisions={initialDivisions}
          selectedDivisions={selectedDivisions}
          setSelectedDivisions={setSelectedDivisions}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  attribute: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: colors.onyx.primary,
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },
  justify: {
    justifyContent: 'space-between',
  },
  margin: { marginBottom: 20 },
  shipping: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: colors.onyx.primary,
    paddingHorizontal: '3%',
    alignItems: 'center',
    paddingVertical: '3%',
  },
  baseUnit: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: colors.onyx.primary,
    paddingHorizontal: '3%',
    alignItems: 'center',
    paddingVertical: '3%',
    paddingRight: '10%',
  },
});
export default ProductInventory;
