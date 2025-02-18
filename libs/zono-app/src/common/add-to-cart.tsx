import {
  ErrorVariants,
  POLineData,
  TrackEventType,
  dispatch,
  getActivePOOrderLines,
  getSelectedPrincipalAccount,
  showToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useState } from 'react';
import {
  TouchableOpacity,
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { flatMap, isEmpty, isUndefined } from 'lodash';
import { ImportSourceEnum, InputKeyboardType, ProductCardType } from '../types';
import { GradientButton } from './gradient-button';
import { SVGS } from '../assets';
import { Text } from './text';
import { getFormattedAmount } from '@zonofi/common';
import { TextInput } from './text-input';
import { useCart } from '../hooks';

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
  productCardType?: ProductCardType;
  isShowTotalAmount?: boolean;
}

const EMPTY_CART_LOADER_SIZE = 18,
  CART_LOADER_SIZE = 20,
  INPUT_WIDTH = 36;

export const AddToCartView: React.FC<AddToCartProps> = ({
  selectedOrder,
  defaultMOQ = 1,
  isDisabled = false,
  variant = AddToCartVariant.LIST,
  isShowTotalAmount = true,
  productCardType,
}) => {
  const {
    onIncrement,
    onDecrement,
    onChangeQuantity,
    onDelete,
    callCartAPI,
    onAddToCart,
    onReplaceUnMappedProduct,
    editOrderResponse,
    addToCartAPIResponse,
  } = useCart();
  let orderLines = useAppSelector(getActivePOOrderLines);
  if (selectedOrder?.poFile) {
    orderLines = flatMap(selectedOrder?.poFileRes?.files, 'lines');
  }
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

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
      const {
        quantity,
        modeOfOrder,
        orderId,
        orderLineId,
        unitPrice,
        productVariantId,
        discountedUnitPrice,
        poFileId,
        poFileLineId,
      } = selectedOrder;
      return {
        quantity,
        importSource: modeOfOrder,
        orderId,
        orderLineId,
        price: discountedUnitPrice || unitPrice,
        productVariantId,
        poFileId,
        poFileLineId,
      };
    } else if (filteredProduct) {
      const {
        quantity,
        orderId,
        orderLineId,
        unitPrice,
        productVariantId,
        discountedUnitPrice,
        poFileId,
        poFileLineId,
      } = filteredProduct;
      return {
        quantity,
        importSource: ImportSourceEnum.WHATSAPP,
        orderId,
        orderLineId,
        price: discountedUnitPrice || unitPrice,
        productVariantId: productVariantId || selectedOrder?.productVariantId,
        poFileId,
        poFileLineId,
      };
    } else {
      return {
        quantity: 0,
        importSource: ImportSourceEnum.WHATSAPP,
      };
    }
  }, [variant, orderLines, selectedOrder]);

  const [quantity, setQuantity] = useState<number>(Number(product.quantity));

  const isLoading = useMemo(
    () => editOrderResponse.isLoading || addToCartAPIResponse?.isLoading,
    [editOrderResponse, addToCartAPIResponse]
  );

  const getDefaultValueIfNotExists = (
    value: number | undefined,
    defaultValue: number
  ) => {
    return isUndefined(value) || value === 0 ? defaultValue : value;
  };

  const minOrderQty = useMemo(
    () => getDefaultValueIfNotExists(selectedOrder?.minOrderQty, defaultMOQ),
    [selectedOrder, defaultMOQ]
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

  React.useEffect(() => {
    if (editOrderResponse?.isSuccess && !editOrderResponse?.isLoading) {
      callCartAPI({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        includeActiveOrders: true,
        includeSummary: true,
        importSource: ImportSourceEnum.WHATSAPP,
      });
    }
  }, [editOrderResponse?.isSuccess]);

  React.useEffect(() => {
    if (addToCartAPIResponse?.isSuccess && !addToCartAPIResponse?.isLoading) {
      callCartAPI({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        includeActiveOrders: true,
        includeSummary: true,
        importSource: ImportSourceEnum.WHATSAPP,
      });
    }
  }, [addToCartAPIResponse?.isSuccess]);

  useEffect(() => {
    if (addToCartAPIResponse.isSuccess && addToCartAPIResponse.data) {
      if (
        addToCartAPIResponse.data.errors &&
        !isEmpty(addToCartAPIResponse.data.errors)
      ) {
        displayToast(
          addToCartAPIResponse.data?.errors?.[0]?.msg,
          ErrorVariants.DANGER
        );
      } else if (
        addToCartAPIResponse.originalArgs?.body?.lines?.[0]?.quantity ===
        minOrderQty
      ) {
        displayToast(Strings.PRODUCT_ADDED, ErrorVariants.SUCCESS);
      }
    } else if (addToCartAPIResponse.isError) {
      displayToast(Strings.FAILED_TO_UPDATE_PRODUCT, ErrorVariants.DANGER);
    }
  }, [addToCartAPIResponse, minOrderQty]);

  const DeleteButton = () => {
    return (
      <TouchableOpacity
        onPress={() =>
          onDelete(
            product,
            selectedPrincipal?.principalWorkspaceId,
            selectedPrincipal?.inviteId
          )
        }
        style={[
          globalStyles.padding7,
          // globalStyles.alignItemsCenter,
          styles(variant).deleteIcon,
        ]}
      >
        <SVGS.Delete />
      </TouchableOpacity>
    );
  };

  return product.quantity === 0 ? (
    <GradientButton
      onPress={() => {
        console.log('selectedOrder :>> ', product, selectedOrder);
        if (selectedOrder.productVariantId) {
          onAddToCart(
            { ...(selectedOrder || {}), moq: minOrderQty },
            selectedPrincipal?.principalWorkspaceId,
            selectedPrincipal?.inviteId
          );
        } else {
          onReplaceUnMappedProduct(
            selectedOrder,
            selectedPrincipal?.principalWorkspaceId,
            selectedPrincipal?.inviteId,
            {
              productVariantId: selectedOrder?.productVariantId,
              moq: selectedOrder?.minOrderQty,
            }
          );
        }
      }}
      text={
        selectedOrder?.productVariantId
          ? Strings.ADD_TO_CART
          : Strings.MAP_PRODUCT
      }
      loaderColor={colors['lightTheme'].black}
      isLoading={isLoading}
      loaderStyle={[globalStyles.pH30]}
      loaderSize={EMPTY_CART_LOADER_SIZE}
      containerStyle={[
        globalStyles.pH12,
        styles(variant).addToCartButton,
        globalStyles.alignItemsCenter,
        {
          borderWidth: 1.5,
          borderBottomWidth: 3,
          borderRadius: 50,
          borderColor: colors['lightTheme'].black,
        },
      ]}
      gradientColor={[colors['lightTheme'].white, colors['lightTheme'].white]}
      textStyle={[
        globalStyles.ttHovesDemiBold14,
        globalStyles.textAlignCenter,
        {
          color: colors['lightTheme'].black,
        },
      ]}
      disabled={isDisabled}
    />
  ) : (
    <View
      style={[
        globalStyles.gap4,
        variant !== AddToCartVariant.DETAILS
          ? [globalStyles.flexColumnAlCenter]
          : styles(variant).alignment,
      ]}
    >
      <View
        style={[
          styles(variant).alignment,
          variant === AddToCartVariant.DETAILS && globalStyles.flex1,
        ]}
      >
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
            { backgroundColor: colors['lightTheme'].black },
          ]}
        >
          <QuantityButton
            type={'minus'}
            isMoq={product.quantity === minOrderQty}
            isLoading={isLoading}
            onPress={() =>
              onDecrement(
                product,
                selectedPrincipal?.principalWorkspaceId,
                selectedPrincipal?.inviteId
              )
            }
            eventType={TrackEventType.CLICKS_SUB_PRODUCT}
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
                    : colors['lightTheme'].white,
                },
                variant !== AddToCartVariant.DETAILS && {
                  maxWidth: INPUT_WIDTH,
                },
              ]}
              onBlur={() => {
                onChangeQuantity(
                  product,
                  quantity,
                  selectedPrincipal?.principalWorkspaceId,
                  selectedPrincipal?.inviteId
                );
                setIsEdit(false);
              }}
              keyboardType={InputKeyboardType.NUMBER}
            />
            {isLoading && (
              <ActivityIndicator
                color={colors['lightTheme'].white}
                style={[
                  globalStyles.pT4,
                  globalStyles.alignItemsCenter,
                  globalStyles.posAbsolute,
                ]}
                size={CART_LOADER_SIZE}
              />
            )}
          </View>
          <QuantityButton
            type={'plus'}
            isMoq={false}
            isLoading={isLoading}
            onPress={() =>
              onIncrement(
                product,
                selectedPrincipal?.principalWorkspaceId,
                selectedPrincipal?.inviteId
              )
            }
            eventType={TrackEventType.CLICKS_ADD_PRODUCT}
          />
        </View>
        {productCardType === ProductCardType.CART && <DeleteButton />}
      </View>
      {!isUndefined(product?.price) && isShowTotalAmount && (
        <Text style={styles(variant).linePrice}>
          {getFormattedAmount(
            (isEdit ? quantity : product.quantity) * product?.price
          )}
        </Text>
      )}
    </View>
  );
};

interface QuantityButtonProps {
  type: 'minus' | 'plus';
  isMoq: boolean;
  isLoading: boolean;
  onPress: () => void;
  eventType?: TrackEventType;
}

const QuantityButton: React.FC<QuantityButtonProps> = ({
  type,
  isMoq,
  isLoading,
  onPress,
  eventType,
}) => {
  return (
    <GradientButton
      onPress={onPress}
      text=""
      eventType={eventType}
      icon={
        <Icon
          name={type}
          type="antdesign"
          color={
            isLoading || isMoq
              ? colors['lightTheme'].silverSand
              : colors['lightTheme'].white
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
      gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
      disabled={isLoading || isMoq}
    />
  );
};

const styles = (variant: AddToCartVariant) =>
  StyleSheet.create({
    deleteIcon:
      variant === AddToCartVariant.DETAILS
        ? { ...globalStyles.flex40Percent, ...globalStyles.mL24 }
        : globalStyles.mL2,
    addToCartButton:
      variant === AddToCartVariant.DETAILS
        ? {
            ...globalStyles.pV12,
            ...globalStyles.borderRd50,
          }
        : {
            ...globalStyles.pV8,
            ...globalStyles.borderRd16,
          },
    addToCartText:
      variant === AddToCartVariant.DETAILS
        ? globalStyles.ttHovesBold16
        : globalStyles.ttHovesDemiBold14,
    alignment:
      variant === AddToCartVariant.DETAILS
        ? globalStyles.flexRowAlCenterJcSpaceBetn
        : globalStyles.flexRowAlCenter,
    linePrice: {
      color: colors['lightTheme'].primaryTextBlack,
      // ...globalStyles.mR2,
      ...globalStyles.ttHovesMedium12,
      ...(variant !== AddToCartVariant.DETAILS
        ? { ...globalStyles.alignSelfFlexEnd, ...globalStyles.mR4 }
        : {}),
    },
  });

export const AddToCart = React.memo(AddToCartView);
