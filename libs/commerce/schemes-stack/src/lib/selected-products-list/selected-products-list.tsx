import {
  CreateBuyXGetYRequest,
  getSelectedScheme,
  getSelectedTab,
  Product,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  SchemeActionButtons,
  SchemeTypes,
  Strings,
} from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProductsList } from '@zonofi/commerce-products-stack';

/* eslint-disable-next-line */
export interface SelectedProductsListProps {
  products: Product[];
  inputFormParams: CreateBuyXGetYRequest;
  setInputFormParams: (val: CreateBuyXGetYRequest) => void;
}

export const SelectedProductsList: React.FC<SelectedProductsListProps> = ({
  products,
  inputFormParams,
  setInputFormParams,
}) => {
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);

  const addItem = (productIds: number[]) => {
    if (selectedScheme === SchemeTypes.BUYXGETY) {
      let temp: Product[] = [];
      temp = products?.filter((x) => productIds.includes(x.id)) ?? [];
      if (selection === SchemeActionButtons.CONDITIONS) {
        setInputFormParams({
          ...inputFormParams,
          SkusX: temp.map((x) => x.parentSku),
        });
      } else if (selection === SchemeActionButtons.ACTIONS) {
        setInputFormParams({
          ...inputFormParams,
          SkusY: temp.map((x) => x.parentSku),
        });
      }
    } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
    }
  };

  return (
    <View style={{ maxHeight: '38vh' }}>
      {selection === SchemeActionButtons.RULEINFO ? (
        <View />
      ) : (
        <>
          <View style={styles.container}>
            <Text style={styles.text}>
              {Strings.SELECTED_PRODUCTS.replace(
                'X',
                products?.length.toString()
              )}
            </Text>
          </View>
          {products?.length !== 0 && (
            <ProductsList
              fromSchemes={true}
              response={products}
              productIds={[]}
              setProductIds={(val: number[]) => {}}
            />
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: '1%' },
  text: {
    ...fontConfig.default.bold,
    fontSize: 16,
    color: colors.white.color,
  },
});

export default SelectedProductsList;
