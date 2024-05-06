import {
  getDivisionsList,
  ProductDetailsInputData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  DropDownOptions,
  DropDownSearch,
  SelectDropDown,
} from '@zonofi/shared';
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import ProductDetailsInputItem from '../product-details-input-item/product-details-input-item';
import ProductDetailsItem from '../product-details-item/product-details-item';

/* eslint-disable-next-line */
export interface ProductEditInventoryProps {
  setProductData: (emptyState: ProductDetailsInputData) => void;
  productData: ProductDetailsInputData;
  initialDivisions: DropDownOptions[];
  selectedDivisions: string[];
  setSelectedDivisions: (type: string[]) => void;
}

const BASEUOM: DropDownOptions[] = [
  { id: '1', mainText: 'DZ' },
  { id: '2', mainText: 'PC' },
  { id: '3', mainText: 'CSE' },
  { id: '4', mainText: 'KG' },
  { id: '5', mainText: 'GM' },
  { id: '6', mainText: 'M' },
  { id: '7', mainText: 'CM' },
  { id: '8', mainText: 'PU' },
  { id: '9', mainText: 'PCK' },
  { id: '10', mainText: 'PH' },
];

export const ProductEditInventory: React.FC<ProductEditInventoryProps> = ({
  setProductData,
  productData,
  initialDivisions,
  selectedDivisions,
  setSelectedDivisions,
}) => {
  const getDivisionList = useAppSelector(getDivisionsList);
  const divisionsList = getDivisionList?.map((x) => {
    return { mainText: x.name, id: x.id };
  });

  const onSelectBaseUOM = (id: string) => {
    const val = BASEUOM?.find((x) => x.id == id)?.mainText;
    setProductData({
      ...productData,
      baseUom: val ?? '',
    });
  };

  const onSelectDivisionList = (id: string) => {
    setSelectedDivisions(
      selectedDivisions?.includes(id)
        ? selectedDivisions?.filter((x) => x !== id)
        : [...selectedDivisions, id]
    );
  };
  const productEditInventory = [
    {
      heading: 'Product Attributes',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Sort Order'}
              initialValue={productData?.sortOrder.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, sortOrder: text })
              }
            />
            <ProductDetailsInputItem
              label={'Min Order Qty'}
              initialValue={productData?.minOrderQty.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, minOrderQty: text })
              }
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Max Order Qty'}
              initialValue={productData?.maxOrderQty.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, maxOrderQty: text })
              }
            />
            <ProductDetailsInputItem
              label={'Qty Multiplier'}
              initialValue={productData?.qtyMultiplier.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, qtyMultiplier: text })
              }
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Warranty Information'}
              initialValue={productData?.warranty ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, warranty: text })
              }
            />
            <ProductDetailsInputItem
              label={'Condition'}
              initialValue={productData?.condition ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, condition: text })
              }
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Base Unit And Pack Size',
      content: (
        <View style={[styles.rowStyle, styles.alignment]}>
          <View style={styles.width}>
            <SelectDropDown
              title={'Base UOM'}
              optionList={BASEUOM}
              initialValue={BASEUOM?.filter(
                (x) => x?.mainText === productData?.baseUom
              )}
              onSelect={onSelectBaseUOM}
            />
          </View>
          <ProductDetailsInputItem
            label={'Pack Size'}
            initialValue={productData?.packSize.toString() ?? '-'}
            onChangeText={(text: any) =>
              setProductData({ ...productData, packSize: text })
            }
          />
        </View>
      ),
    },
    {
      heading: 'Shipping & Sizing',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Gross Weight'}
              initialValue={productData?.grossWeight?.toString()}
              onChangeText={(text: any) =>
                setProductData({ ...productData, grossWeight: text })
              }
            />
            <ProductDetailsInputItem
              label={'Net Weight'}
              initialValue={productData?.netWeight?.toString()}
              onChangeText={(text: any) =>
                setProductData({ ...productData, netWeight: text })
              }
            />
          </View>
          <View style={{ width: '112%' }}>
            <ProductDetailsInputItem
              label={'Volume'}
              initialValue={productData?.volume?.toString()}
              onChangeText={(text: any) =>
                setProductData({ ...productData, volume: text })
              }
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Divisions',
      content: (
        <View style={styles.divisions}>
          <DropDownSearch
            color={'#2D7D9A'}
            optionList={divisionsList}
            initialValue={initialDivisions ?? []}
            onSelect={onSelectDivisionList}
            resetSelectedItems={() => setSelectedDivisions([])}
          />
        </View>
      ),
    },
  ];
  return (
    <ScrollView
      scrollEnabled
      style={styles.scrollView}
      contentContainerStyle={{
        alignItems: 'flex-start',
        marginLeft: '-5%',
        marginTop: '2%',
      }}
    >
      {productEditInventory.map((item, key) => (
        <ProductDetailsItem
          key={key}
          heading={item.heading}
          content={item.content}
          number={key + 1}
        />
      ))}
    </ScrollView>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '31vw',
  },
  width: { width: '15vw' },
  scrollView: { height: '75vh', marginRight: '-1.5%' },
  divisions: { marginTop: '1%', width: '31vw' },
  alignment: { alignItems: 'center' },
});
export default ProductEditInventory;
