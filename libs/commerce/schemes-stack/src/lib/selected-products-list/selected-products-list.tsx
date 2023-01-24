import {
  CreateSchemeInputs,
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
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProductsList } from '@zonofi/commerce-products-stack';

/* eslint-disable-next-line */
export interface SelectedProductsListProps {
  products: Product[];
  inputFormParams: CreateSchemeInputs;
  setInputFormParams: (val: CreateSchemeInputs) => void;
}

export const SelectedProductsList: React.FC<SelectedProductsListProps> = ({
  products,
  inputFormParams,
  setInputFormParams,
}) => {
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  const [productIds, setProductIds] = useState<number[]>([]);

  useEffect(() => {
    let skus: string[] = [];
    if (selectedScheme === SchemeTypes.BUYXGETY) {
      if (selection === SchemeActionButtons.CONDITIONS) {
        skus = inputFormParams?.SkusX ?? [];
      } else if (selection === SchemeActionButtons.ACTIONS) {
        skus = inputFormParams?.SkusY ?? [];
      }
    } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
      skus = inputFormParams?.skus ?? [];
    }
    setProductIds(
      products
        .filter((x) => skus.includes(x.parentSku))
        .map((x) => x.productVariants[0].id)
    );
  }, [selectedScheme, selection, products]);

  const deleteItem = (id: number) => {
    let temp: Product[] = [];
    temp =
      products?.filter((x) =>
        productIds.filter((y) => y !== id).includes(x.productVariants[0].id)
      ) ?? [];

    if (selectedScheme === SchemeTypes.BUYXGETY) {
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
      if (selection === SchemeActionButtons.CONDITIONS) {
        setInputFormParams({
          ...inputFormParams,
          skus: temp.map((x) => x.parentSku),
        });
      }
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
              productIds={productIds}
              setProductIds={(val: number[]) => {}}
              allowSelection={false}
              deleteItem={deleteItem}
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
