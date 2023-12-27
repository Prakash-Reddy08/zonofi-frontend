import { EditLineData, ProductVariants } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, getFormattedAmount } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { NativeSyntheticEvent } from 'react-native';
import {
  FlexAlignType,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface AddToOrderProps {
  product: ProductVariants;
  productInOrder: EditLineData;
  setOrderData?: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData
  ) => void;
  showDelete?: boolean;
  alignment?: FlexAlignType | undefined;
}

export const AddToOrder: React.FC<AddToOrderProps> = ({
  product,
  productInOrder,
  setOrderData,
  showDelete = true,
  alignment,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [value, setValue] = useState(productInOrder?.newQty?.toString());

  const onAdd = () => {
    let disc = 0;
    if (product?.promotions) {
      disc = product?.promotions[0]?.discount
        ? Number(product?.promotions[0]?.discount)
        : 0;
    }

    const newLineData: EditLineData = {
      skuCode: product?.sku,
      productTitle: {
        text: product?.name,
        promotionId:
          product?.promotions && !_.isEmpty(product?.promotions)
            ? Number(product?.promotions[0])
            : 0,
      },
      pts: product?.price / 100 - disc,
      uploadedQty: 0,
      orderedAmt: 0,
      // (product?.price / 100 - disc) *
      // (product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC),
      orderSaving: 0,
      division: '',
      headerDivision: '',
      scheme: '-',
      id: '',
      productVariantId: product?.productVariantId,
      newQty: product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC,
      isEdited: true,
      multiMapping: '-',
    };
    setOrderData &&
      setOrderData('addLine', productInOrder?.productVariantId, newLineData);
  };

  const onIncrement = () => {
    const newLineData: EditLineData = { ...productInOrder };
    if (productInOrder?.newQty) {
      newLineData.newQty = productInOrder?.newQty + 1;
      newLineData.isEdited = true;
      // newLineData.orderedAmt = productInOrder?.pts * newLineData?.newQty;
    }
    setOrderData &&
      setOrderData('updateLine', productInOrder?.productVariantId, newLineData);
  };

  const onDecrement = () => {
    const newLineData: EditLineData = { ...productInOrder, isEdited: true };
    if (
      productInOrder?.newQty &&
      productInOrder?.newQty !== 0 &&
      !(productInOrder?.newQty - 1 < 0)
    ) {
      newLineData.newQty = productInOrder?.newQty - 1;
      // newLineData.orderedAmt = productInOrder?.pts * newLineData?.newQty;
    }
    if (newLineData.newQty === 0) {
      setOrderData &&
        setOrderData(
          'deleteLine',
          productInOrder?.productVariantId,
          newLineData
        );
    } else {
      setOrderData &&
        setOrderData(
          'updateLine',
          productInOrder?.productVariantId,
          newLineData
        );
    }
  };

  const onDelete = () => {
    setOrderData &&
      setOrderData('deleteLine', productInOrder?.productVariantId, {
        ...productInOrder,
        isEdited: true,
      });
  };

  const onEditQty = () => {
    const newLineData: EditLineData = { ...productInOrder };
    if (productInOrder?.newQty) {
      newLineData.newQty = Number(value);
      newLineData.isEdited = true;
    }
    if (newLineData?.newQty === 0) {
      setOrderData &&
        setOrderData(
          'deleteLine',
          productInOrder?.productVariantId,
          productInOrder
        );
    } else {
      setOrderData &&
        setOrderData(
          'updateLine',
          productInOrder?.productVariantId,
          newLineData
        );
    }
  };

  return (
    <View style={{ alignItems: alignment }}>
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
            <TouchableOpacity
              style={{
                flex: 1,
              }}
              onPress={() => onDecrement()}
            >
              <Icon
                type="antdesign"
                name="minus"
                color={theme?.table.underline}
                size={20}
                style={[styles.incrementButtons]}
              />
            </TouchableOpacity>
            <TextInput
              value={value}
              onChangeText={(val) => {
                if (isFinite(Number(val)) && Number(val) >= 0) {
                  setValue(val);
                }
              }}
              onBlur={onEditQty}
              style={[
                styles.inputBox,
                {
                  backgroundColor: theme?.addToCart?.input,
                  fontSize: 14,
                },
              ]}
            />
            <TouchableOpacity style={{ flex: 1 }} onPress={() => onIncrement()}>
              <Icon
                type="antdesign"
                name="plus"
                size={20}
                color={theme?.table.underline}
                style={[styles.incrementButtons]}
              />
            </TouchableOpacity>
          </View>
          {showDelete ? (
            <TouchableOpacity
              onPress={() => onDelete()}
              style={{ marginLeft: 5, marginRight: 5, alignItems: 'center' }}
            >
              <Icon
                type="feather"
                name="trash-2"
                color={colors.cadetGrey.color}
                size={22}
              />
            </TouchableOpacity>
          ) : null}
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
    paddingVertical: 5,
  },
  counterContainer: {
    flexDirection: 'row',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    minWidth: 120,
  },
  incrementButtons: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'rgba(68, 129, 180, 0.05)',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  uomText: {
    color: '#BFC0C2',
    fontSize: 14,
    textAlign: 'center',
    minWidth: 35,
  },
  inputBox: {
    width: wp(3.5),
    height: hp(3.5),
    display: 'flex',
    padding: 3,
    textAlign: 'center',
    alignSelf: 'center',
  },
});
