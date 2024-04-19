import {
  dispatch,
  useAppSelector,
  useDeleteFromActiveOrderMutation,
  useUpdateActiveOrderItemMutation,
  updateReOrderProductList,
  getReOrderProductsList,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useMemo, useState } from 'react';
import { View, ActivityIndicator, TextInput, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { InputKeyboardType } from '../types';
import { GradientButton } from '../common';

enum AddToCartVariant {
  CART = 'cart',
  LIST = 'list',
  DETAILS = 'details',
}

interface QuantityHandlerProps {
  selectedOrder: any;
  defaultMOQ?: number;
  isDisabled?: boolean;
  variant?: AddToCartVariant;
}

export const QuantityHandler: React.FC<QuantityHandlerProps> = ({
  selectedOrder,
  defaultMOQ = 1,
  isDisabled = false,
  variant = AddToCartVariant.LIST,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [deleteLine, deleteResponse] = useDeleteFromActiveOrderMutation();

  const [isEdit, setIsEdit] = useState(false);

  const productsList = useAppSelector(getReOrderProductsList);

  const product = selectedOrder;

  const [quantity, setQuantity] = useState<number>(Number(product.quantity));

  const isLoading = useMemo(
    () => response.isLoading || deleteResponse?.isLoading,
    [response, deleteResponse]
  );

  const getDefaultValueIfNotExists = (
    value: number | undefined,
    defaultValue: number
  ) => {
    return _.isUndefined(value) || value === 0 ? defaultValue : value;
  };

  const qtyMultiplier = useMemo(
    () => getDefaultValueIfNotExists(selectedOrder?.packSize, 1),
    [selectedOrder]
  );

  const minOrderQty = useMemo(
    () =>
      Math.ceil(
        getDefaultValueIfNotExists(selectedOrder?.minOrderQty, defaultMOQ) /
          qtyMultiplier
      ) * qtyMultiplier,
    [qtyMultiplier, selectedOrder, defaultMOQ]
  );

  const updateQuantity = useCallback((value: number) => {
    if (value % product?.minOrderQty === 0) {
      const itemData = {
        ...product,
        quantity: Number(value),
      };
      const newData = productsList?.map((i) => {
        if (i?.productVariant?.id === itemData?.productVariant?.id) {
          return itemData;
        } else {
          return i;
        }
      });
      dispatch(updateReOrderProductList(newData));
    } else {
      return;
    }
  }, []);

  const handleQuantity = (item, type) => {
    const itemData = {
      ...item,
      quantity:
        type === 'minus'
          ? Number(item?.quantity) - Number(item?.minOrderQty)
          : Number(item?.quantity) + Number(item?.minOrderQty),
    };
    const newData = productsList?.map((i) => {
      if (i?.productVariant?.id === itemData?.productVariant?.id) {
        return itemData;
      } else {
        return i;
      }
    });
    dispatch(updateReOrderProductList(newData));
  };

  return product.quantity === 0 ? (
    isLoading ? (
      <ActivityIndicator color={colors['lightTheme'].grey} size={20} />
    ) : (
      <GradientButton
        onPress={() => null}
        text={Strings.ADD_TO_CART}
        containerStyle={[
          globalStyles.pH12,
          styles(variant).addToCartButton,
          globalStyles.alignItemsCenter,
          {
            borderWidth: 1.5,
            borderBottomWidth: 3,
            borderRadius: 50,
            borderColor: 'black',
          },
        ]}
        gradientColor={[colors['lightTheme'].white, colors['lightTheme'].white]}
        textStyle={[
          globalStyles.poppinSemiBold14,
          globalStyles.textAlignCenter,
          globalStyles.mT2,
          { color: colors['lightTheme'].black },
        ]}
        disabled={isDisabled}
      />
    )
  ) : (
    <View
      style={
        variant === AddToCartVariant.CART
          ? globalStyles.flexColumnAlFlexEnd
          : styles(variant).alignment
      }
    >
      <View style={[styles(variant).alignment]}>
        {isLoading && (
          <ActivityIndicator color={colors['lightTheme'].grey} size={20} />
        )}

        <View
          style={[
            styles(variant).alignment,
            globalStyles.mL10,
            {
              borderWidth: 1.5,
              borderBottomWidth: 3,
              borderRadius: 50,
              borderColor: colors['lightTheme'].black,
            },
          ]}
        >
          <QuantityButton
            type={'minus'}
            isMoq={product.quantity === minOrderQty}
            isLoading={isLoading}
            onPress={() => handleQuantity(product, 'minus')}
          />
          <View style={[globalStyles.pH2]}>
            <TextInput
              onChangeText={(value) => {
                setIsEdit(true);
                setQuantity(Number(value));
              }}
              editable={!isLoading}
              value={
                isEdit ? quantity?.toString() : product?.quantity?.toString()
              }
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.padding0,
                globalStyles.textAlignCenter,
                {
                  color: isLoading
                    ? colors['lightTheme'].grey
                    : colors['lightTheme'].textPrimary,
                },
              ]}
              onBlur={() => {
                updateQuantity(quantity);
                setIsEdit(false);
              }}
              keyboardType={InputKeyboardType.NUMBER}
            />
          </View>
          <QuantityButton
            type={'plus'}
            isMoq={false}
            isLoading={isLoading}
            onPress={() => handleQuantity(product, 'plus')}
          />
        </View>
      </View>
    </View>
  );
};

interface QuantityButtonProps {
  type: 'minus' | 'plus';
  isMoq: boolean;
  isLoading: boolean;
  onPress: () => void;
}

const QuantityButton: React.FC<QuantityButtonProps> = ({
  type,
  isMoq,
  isLoading,
  onPress,
}) => {
  return (
    <GradientButton
      onPress={onPress}
      text=""
      icon={
        <Icon
          name={type}
          type="antdesign"
          color={colors['lightTheme'].black}
          size={22}
        />
      }
      containerStyle={[
        globalStyles.padding7,
        globalStyles.borderRd3,
        globalStyles.alignItemsCenter,
        globalStyles.pV5,
        {
          borderWidth: 1,
          borderColor: colors['lightTheme'].transparent,
          borderRadius: 50,
        },
      ]}
      gradientColor={[colors['lightTheme'].white, colors['lightTheme'].white]}
      disabled={isLoading || isMoq}
    />
  );
};

const styles = (variant: AddToCartVariant) =>
  StyleSheet.create({
    addToCartButton: { ...globalStyles.pV4, ...globalStyles.borderRd16 },
    addToCartText: globalStyles.poppinSemiBold14,
    alignment: globalStyles.flexRowAlCenter,
  });

export const QuantityHandlerButton = React.memo(QuantityHandler);
