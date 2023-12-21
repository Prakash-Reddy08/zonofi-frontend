import { EditLineData, ProductVariants } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, getFormattedAmount } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';

interface AddToOrderProps {
  product: ProductVariants;
  productInOrder: EditLineData;
  setOrderData?: (
    actionType: string,
    productVariantId: number,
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
      orderedQty: 0,
      orderedAmt: '0',
      orderSaving: '0',
      division: '',
      headerDivision: '',
      scheme: '-',
      id: '',
      productVariantId: product?.productVariantId,
      newQty: product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC,
    };
    setOrderData &&
      setOrderData('addLine', productInOrder?.productVariantId, newLineData);
  };

  const onIncrement = () => {
    const newLineData: EditLineData = { ...productInOrder };
    if (productInOrder?.newQty) {
      newLineData.newQty = productInOrder?.newQty + 1;
    }
    setOrderData &&
      setOrderData('updateLine', productInOrder?.productVariantId, newLineData);
  };

  const onDecrement = () => {
    const newLineData: EditLineData = { ...productInOrder };
    if (
      productInOrder?.newQty &&
      productInOrder?.newQty !== 0 &&
      !(productInOrder?.newQty - 1 < 0)
    ) {
      newLineData.newQty = productInOrder?.newQty - 1;
    }
    setOrderData &&
      setOrderData('updateLine', productInOrder?.productVariantId, newLineData);
  };

  return (
    <View>
      {productInOrder?.newQty ? (
        <View style={styles.cartContainer}>
          <Text style={[theme.fontConfig.regular, styles.uomText]}>
            {product?.baseUom}
          </Text>
          <View
            style={[
              styles.counterContainer,
              {
                borderColor: '#DFE0E0',
              },
            ]}
          >
            <TouchableOpacity onPress={() => onDecrement()}>
              <Icon
                type="antdesign"
                name="minus"
                color={theme?.table.underline}
                size={20}
                style={[
                  styles.incrementButtons,
                  {
                    backgroundColor: 'rgba(68, 129, 180, 0.05)',
                    borderWidth: 1,
                    borderColor: 'transparent',
                  },
                ]}
              />
            </TouchableOpacity>
            <Text>{productInOrder?.newQty}</Text>
            <TouchableOpacity onPress={() => onIncrement()}>
              <Icon
                type="antdesign"
                name="plus"
                size={20}
                color={theme?.table.underline}
                style={[
                  styles.incrementButtons,
                  {
                    backgroundColor: 'rgba(68, 129, 180, 0.05)',
                    borderWidth: 1,
                    borderColor: 'transparent',
                  },
                ]}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => {}}
            style={{ marginLeft: 5, marginRight: 5, alignItems: 'center' }}
          >
            <Icon
              type="feather"
              name="trash-2"
              color={colors.cadetGrey.color}
              size={22}
            />
          </TouchableOpacity>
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
const styles = StyleSheet.create({
  cartContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    minWidth: 35,
  },
  counterContainer: {
    flexDirection: 'row',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  incrementButtons: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  uomText: {
    color: '#BFC0C2',
    fontSize: 14,
    textAlign: 'center',
    minWidth: 35,
  },
});
