import {
  POLineData,
  dispatch,
  getActivePOOrderLines,
  getSelectedPrincipalAccount,
  showToast,
  store,
  useAppSelector,
  useDeleteFromActiveOrderMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  TouchableOpacity,
  View,
  ActivityIndicator,
  TextInput,
  StyleSheet,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import {
  AppName,
  CartAction,
  ErrorVariants,
  ImportSourceEnum,
  InputKeyboardType,
} from '../types';
import { GradientButton } from './gradient-button';
import UltimateConfig from 'react-native-ultimate-config';

enum AddToCartVariant {
  CART = 'cart',
  LIST = 'list',
  DETAILS = 'details',
}

interface AddToCartProps {
  selectedOrder: any;
  defaultMOQ?: number;
  isDisabled?: boolean;
  variant?: AddToCartVariant;
}

export const AddToCartView: React.FC<AddToCartProps> = ({
  selectedOrder,
  defaultMOQ = 1,
  isDisabled = false,
  variant = AddToCartVariant.LIST,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [deleteLine, deleteResponse] = useDeleteFromActiveOrderMutation();
  let orderLines = useAppSelector(getActivePOOrderLines);
  const [type, setType] = useState('');
  if (selectedOrder?.poFile) {
    orderLines = _.flatMap(selectedOrder?.poFileRes?.files, 'lines');
  }
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const [isEdit, setIsEdit] = useState(false);

  const product = useMemo(() => {
    const selectedOrderId = selectedOrder?.id || selectedOrder?.product?.sku;
    const filteredProduct = orderLines?.find((line: POLineData) => {
      const isMatching =
        line?.productVariantId === selectedOrderId ||
        line?.product?.sku === selectedOrderId ||
        line?.product?.productVariantId === selectedOrderId;
      return isMatching;
    });
    if (variant === AddToCartVariant.CART) {
      const { quantity, modeOfOrder, orderId, orderLineId } = selectedOrder;
      return {
        quantity,
        importSource: modeOfOrder,
        orderId,
        orderLineId,
      };
    } else if (filteredProduct) {
      const { quantity, orderId, orderLineId } = filteredProduct;
      return {
        quantity,
        importSource: ImportSourceEnum.MANUAL,
        orderId,
        orderLineId,
      };
    } else {
      return {
        quantity: 0,
        importSource: ImportSourceEnum.MANUAL,
      };
    }
  }, [variant, orderLines, selectedOrder]);

  const [quantity, setQuantity] = useState<number>(Number(product.quantity));

  const isLoading = useMemo(
    () => response.isLoading || deleteResponse?.isLoading,
    [response, deleteResponse]
  );

  const sendPostRequest = useCallback(
    (quantity: number) => {
      if (!isLoading) {
        post({
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          body: {
            customerId: selectedPrincipal?.inviteId,
            sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
            poFileId: selectedOrder.poFileId,
            source: product.importSource,
            lines: [
              {
                productVariantId: selectedOrder?.id,
                quantity: quantity,
                operator: quantity > product.quantity ? 'add' : 'minus',
                ...(selectedOrder?.poFileLineId !== undefined && {
                  poFileLineId: selectedOrder.poFileLineId,
                }),
              },
            ],
          },
          isDispatchPOFile: product.importSource === ImportSourceEnum.MANUAL,
        });
      }
    },
    [isLoading, post, selectedPrincipal, selectedOrder, product]
  );

  const deleteRequest = useCallback(() => {
    if (!isLoading) {
      deleteLine({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
        importSource: product.importSource,
        lines: [
          { orderId: product?.orderId, orderLineId: product?.orderLineId },
        ],
        ...(product.importSource !== ImportSourceEnum.MANUAL &&
          selectedOrder?.poFileId && {
            poFileId: selectedOrder.poFileId,
          }),
      });
    }
  }, [deleteLine, isLoading, selectedPrincipal, product]);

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
      if (action === CartAction.remove) {
        deleteRequest();
      } else {
        setType(quantity > product.quantity ? 'add' : 'minus');
        sendPostRequest(quantity);
      }
    },
    [deleteRequest, getQuantity, minOrderQty, sendPostRequest]
  );

  const displayToast = (message: string, variant: ErrorVariants) => {
    dispatch(
      showToast({
        canDisplay: true,
        message,
        responseStatus: '',
        type: variant,
      })
    );
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      if (response.data.errors && !_.isEmpty(response.data.errors)) {
        displayToast(response.data.errors[0].msg, ErrorVariants.DANGER);
      } else if (
        response.originalArgs?.body?.lines?.[0]?.quantity === minOrderQty
      ) {
        displayToast(Strings.PRODUCT_ADDED, ErrorVariants.SUCCESS);
      }
    } else if (response.isError) {
      displayToast(Strings.FAILED_TO_UPDATE_PRODUCT, ErrorVariants.DANGER);
    }
  }, [response, minOrderQty]);

  useEffect(() => {
    if (deleteResponse?.isSuccess && deleteResponse?.data) {
      if (!_.isEmpty(deleteResponse?.data?.msg)) {
        displayToast(Strings.PRODUCT_REMOVED, ErrorVariants.DANGER);
      } else {
        displayToast(Strings.FAILED_TO_DELETE_PRODUCT, ErrorVariants.WARNING);
      }
    } else if (deleteResponse.isError) {
      displayToast(Strings.FAILED_TO_DELETE_PRODUCT, ErrorVariants.WARNING);
    }
  }, [deleteResponse]);

  const updateQuantity = useCallback(
    (value: number) => {
      const qty = Math.ceil(value / qtyMultiplier) * qtyMultiplier;
      setQuantity(qty);
      sendPostRequest(qty);
    },
    [sendPostRequest, qtyMultiplier]
  );

  const DeleteButton = () => {
    return (
      <TouchableOpacity
        onPress={() => changeQuantityToCart(CartAction.remove)}
        style={[
          globalStyles.padding7,
          globalStyles.alignItemsCenter,
          styles(variant).deleteIcon,
          {
            borderWidth: 1,
            borderRadius: 50,
            borderColor: colors['lightTheme'].danger,
          },
        ]}
      >
        <Icon
          type="feather"
          name="trash-2"
          color={colors['lightTheme'].danger}
          size={22}
        />
      </TouchableOpacity>
    );
  };

  return product.quantity === 0 ? (
    isLoading ? (
      <ActivityIndicator
        color={colors['lightTheme'].grey}
        size={variant === AddToCartVariant.DETAILS ? 40 : 20}
      />
    ) : (
      <GradientButton
        onPress={() => sendPostRequest(minOrderQty)}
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
        gradientColor={
          variant === AddToCartVariant.DETAILS
            ? [colors['lightTheme'].black, colors['lightTheme'].black]
            : [colors['lightTheme'].white, colors['lightTheme'].white]
        }
        textStyle={[
          globalStyles.poppinSemiBold14,
          globalStyles.textAlignCenter,
          globalStyles.mT2,
          {
            color:
              variant === AddToCartVariant.DETAILS
                ? colors['lightTheme'].white
                : colors['lightTheme'].black,
          },
        ]}
        disabled={isDisabled}
      />
    )
  ) : (
    <View
      style={
        variant === AddToCartVariant.CART
          ? [globalStyles.flexRowAlCenter]
          : styles(variant).alignment
      }
    >
      <View
        style={[
          styles(variant).alignment,
          variant === AddToCartVariant.DETAILS && globalStyles.flex1,
        ]}
      >
        {variant !== AddToCartVariant.CART && isLoading && (
          <ActivityIndicator
            style={[globalStyles.pH9]}
            color={colors['lightTheme'].grey}
            size={20}
          />
        )}
        {variant !== AddToCartVariant.CART && <DeleteButton />}
        <View
          style={[
            styles(variant).alignment,
            variant !== AddToCartVariant.CART && [
              globalStyles.mL10,
              globalStyles.p2,
            ],
            variant === AddToCartVariant.DETAILS && globalStyles.flex1,
            {
              borderWidth: 1.5,
              borderBottomWidth: 3,
              borderRadius: 50,
              borderColor: colors['lightTheme'].black,
            },
          ]}
        >
          {isLoading &&
          variant === AddToCartVariant.CART &&
          type === 'minus' ? (
            <ActivityIndicator
              style={[globalStyles.pH9]}
              color={colors['lightTheme'].grey}
              size={20}
            />
          ) : (
            <QuantityButton
              type={'minus'}
              isMoq={product.quantity === minOrderQty}
              isLoading={isLoading}
              onPress={() => changeQuantityToCart(CartAction.delete)}
            />
          )}

          <View
            style={[
              globalStyles.pH2,
              variant === AddToCartVariant.DETAILS && globalStyles.flex1,
            ]}
          >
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
          {isLoading && variant === AddToCartVariant.CART && type === 'add' ? (
            <ActivityIndicator
              style={[globalStyles.pH9]}
              color={colors['lightTheme'].grey}
              size={20}
            />
          ) : (
            <QuantityButton
              type={'plus'}
              isMoq={false}
              isLoading={isLoading}
              onPress={() => changeQuantityToCart(CartAction.add)}
            />
          )}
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
          color={
            isLoading || isMoq
              ? colors['lightTheme'].silverSand
              : colors['lightTheme'].black
          }
          size={21}
        />
      }
      containerStyle={[
        globalStyles.padding7,
        globalStyles.borderRd3,
        globalStyles.alignItemsCenter,
        globalStyles.pV3,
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
    deleteIcon:
      variant === AddToCartVariant.DETAILS
        ? { ...globalStyles.flex40Percent, ...globalStyles.mL24 }
        : globalStyles.mL12,
    addToCartButton:
      variant === AddToCartVariant.DETAILS
        ? {
            ...globalStyles.pV12,
            ...globalStyles.borderRd50,
          }
        : {
            ...globalStyles.pV4,
            ...globalStyles.borderRd16,
          },
    addToCartText:
      variant === AddToCartVariant.DETAILS
        ? globalStyles.poppinBold16
        : globalStyles.poppinSemiBold14,
    alignment:
      variant === AddToCartVariant.DETAILS
        ? globalStyles.flexRowAlCenterJcSpaceBetn
        : globalStyles.flexRowAlCenter,
  });

export const AddToCart = React.memo(AddToCartView);
