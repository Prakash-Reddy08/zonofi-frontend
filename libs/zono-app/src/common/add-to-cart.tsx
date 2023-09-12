import {
  POLineData,
  getActivePOOrderLines,
  getSelectedCustomerDetails,
  getSelectedPrincipalAccount,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { CartAction, ImportSourceEnum, InputKeyboardType } from '../types';

interface AddToCartProps {
  selectedOrder: any;
  fromCart?: boolean;
  defaultMOQ?: number;
  isDisabled?: boolean;
}

export const AddToCart: React.FC<AddToCartProps> = ({
  selectedOrder,
  fromCart = false,
  defaultMOQ = 1,
  isDisabled = false,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const orderLines = useAppSelector(getActivePOOrderLines);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const [loader, setLoader] = useState(false);
  const [moqError, setMoqError] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const product = useMemo(() => {
    const selectedOrderId = selectedOrder?.id || selectedOrder?.product?.sku;
    const filteredProduct = orderLines?.find(
      (line: POLineData) =>
        (line?.productVariantId === selectedOrderId ||
          line.product.sku === selectedOrderId ||
          line?.product?.productVariantId === selectedOrderId) &&
        (fromCart
          ? line.orderLineId === selectedOrder?.orderLineId ||
            line.id === selectedOrder?.poFileLineId ||
            line.id === selectedOrder?.orderLineId
          : true)
    );
    setLoader(false);
    return {
      quantity: filteredProduct?.quantity || 0,
      importSource: fromCart
        ? filteredProduct?.modeOfOrder || ImportSourceEnum.MANUAL
        : ImportSourceEnum.MANUAL,
    };
  }, [fromCart, orderLines, selectedOrder]);

  const [quantity, setQuantity] = useState<number>(Number(product.quantity));

  const isLoading = useMemo(() => response.isLoading, [response]);

  const sendPostRequest = useCallback(
    (quantity: number) => {
      setLoader(true);
      !isLoading &&
        post({
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          body: {
            customerId: selectedCustomer?.id || selectedPrincipal?.inviteId,
            sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
            poFileId: selectedOrder.poFileId,
            source: product.importSource,
            lines: [
              {
                productVariantId: selectedOrder?.id,
                quantity: quantity,
                ...(selectedOrder?.poFileLineId !== undefined && {
                  poFileLineId: selectedOrder.poFileLineId,
                }),
              },
            ],
          },
        });
    },
    [
      isLoading,
      post,
      selectedPrincipal,
      selectedOrder,
      product,
      selectedCustomer,
    ]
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

  const getQuantity = useCallback(
    (action: CartAction) => {
      switch (action) {
        case CartAction.add:
          setQuantity(Number(product.quantity) + qtyMultiplier);
          return Number(product.quantity) + qtyMultiplier;
        case CartAction.delete:
          setQuantity(Number(product.quantity) - qtyMultiplier);
          return Number(product.quantity) - qtyMultiplier;
        case CartAction.remove:
          setQuantity(0);
          return 0;
        default:
          throw new Error('invalid action');
      }
    },
    [product.quantity, qtyMultiplier]
  );

  const changeQuantityToCart = useCallback(
    (action: CartAction) => {
      const quantity = getQuantity(action);
      if (action !== CartAction.remove && quantity < minOrderQty) {
        setMoqError(true);
      } else {
        sendPostRequest(quantity);
      }
    },
    [getQuantity, minOrderQty, sendPostRequest]
  );

  useEffect(() => {
    if (moqError) {
      setTimeout(() => setMoqError(false), 2300);
    }
  }, [moqError]);

  const updateQuantity = useCallback(
    (value: number) => {
      const qty = Math.ceil(value / qtyMultiplier) * qtyMultiplier;
      setQuantity(qty);
      sendPostRequest(qty);
    },
    [sendPostRequest, qtyMultiplier]
  );

  return product.quantity === 0 ? (
    loader ? (
      <ActivityIndicator color={colors['lightTheme'].grey} size={20} />
    ) : (
      <TouchableOpacity
        style={[
          globalStyles.pH12,
          globalStyles.pV6,
          globalStyles.borderRd4,
          { backgroundColor: colors['lightTheme'].crayolaBlue },
        ]}
        onPress={() => sendPostRequest(minOrderQty)}
        disabled={isDisabled}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            { color: colors['lightTheme'].textTertiary },
          ]}
        >
          {Strings.ADD_TO_CART}
        </Text>
      </TouchableOpacity>
    )
  ) : (
    <View
      style={
        fromCart
          ? globalStyles.flexColumnAlFlexEnd
          : globalStyles.flexRowAlCenter
      }
    >
      {fromCart && (
        <TouchableOpacity
          onPress={() => changeQuantityToCart(CartAction.remove)}
          style={[globalStyles.alignItemsCenter, globalStyles.pB40]}
        >
          <Icon
            type="feather"
            name="trash-2"
            color={colors['lightTheme'].grey}
            size={22}
          />
        </TouchableOpacity>
      )}
      <View style={[globalStyles.flexRowAlCenter]}>
        {isLoading && (
          <ActivityIndicator color={colors['lightTheme'].grey} size={20} />
        )}
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.borderRd4,
            globalStyles.borderSolid,
            {
              borderColor: moqError
                ? colors['lightTheme'].red
                : colors['lightTheme'].steelBlueOpacity20,
            },
          ]}
        >
          <TouchableOpacity
            style={[
              globalStyles.padding7,
              globalStyles.borderRd3,
              {
                backgroundColor: moqError
                  ? colors['lightTheme'].grey25Opacity
                  : colors['lightTheme'].crayolaBlue,
              },
            ]}
            disabled={isLoading}
            onPress={() => changeQuantityToCart(CartAction.delete)}
          >
            <Icon
              name="minus"
              type="antdesign"
              color={
                moqError
                  ? colors['lightTheme'].grey
                  : colors['lightTheme'].white
              }
              size={22}
            />
          </TouchableOpacity>
          <View style={[globalStyles.pH13]}>
            <TextInput
              onChangeText={(value) => {
                setIsEdit(true);
                setQuantity(Number(value));
              }}
              editable={!isLoading}
              value={isEdit ? quantity : product.quantity.toString()}
              style={[
                globalStyles.poppinBold14,
                globalStyles.padding0,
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
          <TouchableOpacity
            style={[
              globalStyles.padding7,
              globalStyles.borderRd3,
              {
                backgroundColor: colors['lightTheme'].crayolaBlue,
              },
            ]}
            disabled={isLoading}
            onPress={() => changeQuantityToCart(CartAction.add)}
          >
            <Icon
              name="plus"
              type="antdesign"
              color={colors['lightTheme'].white}
              size={22}
            />
          </TouchableOpacity>
        </View>
      </View>
      {!fromCart && (
        <TouchableOpacity
          onPress={() => changeQuantityToCart(CartAction.remove)}
          style={[globalStyles.alignItemsCenter]}
        >
          <Icon
            type="feather"
            name="trash-2"
            color={colors['lightTheme'].grey}
            size={22}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
