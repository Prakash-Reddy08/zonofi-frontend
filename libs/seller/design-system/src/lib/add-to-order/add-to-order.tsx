import { EditLineData, ProductVariants } from '@zonofi/seller-rtk-store';
import { ThemeContext, getFormattedAmount } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';

interface AddToOrderProps {
  product: ProductVariants;
  productInOrder: EditLineData;
  setOrderData?: (
    actionType: string,
    lineId: number,
    updatedLineData: EditLineData
  ) => void;
}

export const AddToOrder: React.FC<AddToOrderProps> = ({
  product,
  productInOrder,
  setOrderData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const onAdd = () => {
    //@ts-ignore
    const disc = Number(product?.promotions[0]?.discount);
    const newLineData: EditLineData = {
      skuCode: product?.sku,
      productTitle: {
        text: product?.name,
        promotionId:
          product?.promotions && !_.isEmpty(product?.promotions)
            ? Number(product?.promotions[0])
            : 0,
      },
      pts: getFormattedAmount((product.price ?? 0) / (100 - disc)),
      orderedQty: product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC,
      modifyQty: '',
      orderedAmt: '0',
      orderSaving: '0',
      division: '',
      headerDivision: '',
      scheme: '-',
      id: '',
      productVariantId: product?.productVariantId,
    };
    setOrderData &&
      setOrderData('addLine', productInOrder?.productVariantId, newLineData);
  };

  return (
    <View>
      {productInOrder?.orderedQty ? (
        <View>
          <Text>{productInOrder?.orderedQty}</Text>
        </View>
      ) : (
        <Pressable
          onPress={onAdd}
          disabled={false}
          style={[{ padding: 10, alignItems: 'flex-end' }]}
        >
          <Text
            style={[
              theme.fontConfig.medium,
              {
                fontSize: 14,
                color: theme?.table.underline,
              },
            ]}
          >
            + Add
          </Text>
        </Pressable>
      )}
    </View>
  );
};
