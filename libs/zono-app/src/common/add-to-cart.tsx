import {
  POLineData,
  TrackEventType,
  dispatch,
  getActivePOOrderLines,
  getSelectedPrincipalAccount,
  showToast,
  useAppSelector,
  useDeleteFromActiveOrderMutation,
  useUpdateActiveOrderItemMutation,
  useUpdateQtyOrRemapOrderMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  TouchableOpacity,
  View,
  ActivityIndicator,
  TextInput,
  StyleSheet,
  Platform,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { flatMap, isEmpty, isUndefined } from 'lodash';
import {
  CartAction,
  ErrorVariants,
  ImportSourceEnum,
  InputKeyboardType,
  ProductCardType,
} from '../types';
import { GradientButton } from './gradient-button';
import { SVGS } from '../assets';
import { Text } from './text';
import { getFormattedAmount } from '@zonofi/common';
import { ToastAndroid } from 'react-native';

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
  isRemap?: boolean;
  reMapProductHandler?: () => void;
  reMapLine: POLineData;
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
  isRemap,
  reMapProductHandler,
  reMapLine,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [editOrder, editOrderRes] = useUpdateQtyOrRemapOrderMutation();
  const [remapProduct, remapProductRes] = useUpdateQtyOrRemapOrderMutation();
  const [deleteLine, deleteResponse] = useDeleteFromActiveOrderMutation();
  let orderLines = useAppSelector(getActivePOOrderLines);
  const [type, setType] = useState('');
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
      } = selectedOrder;
      return {
        quantity,
        importSource: modeOfOrder,
        orderId,
        orderLineId,
        price: discountedUnitPrice || unitPrice,
        productVariantId,
      };
    } else if (filteredProduct) {
      const {
        quantity,
        orderId,
        orderLineId,
        unitPrice,
        productVariantId,
        discountedUnitPrice,
      } = filteredProduct;
      return {
        quantity,
        importSource: ImportSourceEnum.MANUAL,
        orderId,
        orderLineId,
        price: discountedUnitPrice || unitPrice,
        productVariantId,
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
    () =>
      response.isLoading || deleteResponse?.isLoading || editOrderRes.isLoading,
    [response, deleteResponse, editOrderRes]
  );

  const addToCartRequest = useCallback(
    (quantity: number) => {
      if (!isLoading) {
        post({
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          body: {
            customerId: selectedPrincipal?.inviteId,
            sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
            poFileId: selectedOrder.poFileId,
            source: ImportSourceEnum.WHATSAPP,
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
          isDispatchPOFile: true,
        });
      }
    },
    [isLoading, post, selectedPrincipal, selectedOrder, product]
  );

  const updateOrderRequest = useCallback(
    (quantity: number) => {
      if (isLoading) return;

      editOrder({
        workspaceId: selectedPrincipal?.principalWorkspaceId || '',
        isDispatchPOFile: true,
        body: {
          customerId: selectedPrincipal?.inviteId || '',
          lines: [
            {
              productVariantId: product?.productVariantId,
              quantity: quantity,
              operator: quantity > product.quantity ? 'add' : 'minus',
            },
          ],
          orderId: product?.orderId?.toString(),
        },
      });
    },
    [isLoading, selectedPrincipal, product, editOrder]
  );

  const reMapProduct = useCallback(
    (product: ProductVariants) => {
      remapProduct({
        workspaceId: selectedPrincipal?.principalWorkspaceId || '',
        body: {
          customerId: selectedPrincipal?.inviteId || '',
          lines: [
            {
              productVariantId: product?.id,
              // issue with reMapLine?.poFileId
              poFileLineId: reMapLine?.poFileId,
              quantity: product?.minOrderQty,
              orderLineId: reMapLine?.orderLineId,
            },
          ],
          orderId: (reMapLine?.orderId || 0).toString(),
        },
      });
    },
    [selectedPrincipal, reMapLine, remapProduct]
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
    return isUndefined(value) || value === 0 ? defaultValue : value;
  };

  const minOrderQty = useMemo(
    () => getDefaultValueIfNotExists(selectedOrder?.minOrderQty, defaultMOQ),
    [selectedOrder, defaultMOQ]
  );

  const getQuantity = useCallback(
    (action: CartAction) => {
      switch (action) {
        case CartAction.add:
          setQuantity(Number(product.quantity) + 1);
          return Number(product.quantity) + 1;
        case CartAction.delete:
          setQuantity(Number(product.quantity) - 1);
          return Number(product.quantity) - 1;
        case CartAction.remove:
          setQuantity(0);
          return 0;
        default:
          throw new Error('invalid action');
      }
    },
    [product.quantity]
  );

  const changeQuantityToCart = useCallback(
    (action: CartAction) => {
      const quantity = getQuantity(action);
      if (action === CartAction.remove || quantity <= 0) {
        deleteRequest();
      } else {
        setType(quantity > product.quantity ? 'add' : 'minus');
        updateOrderRequest(quantity);
      }
    },
    [deleteRequest, getQuantity, minOrderQty, updateOrderRequest]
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
      if (response.data.errors && !isEmpty(response.data.errors)) {
        displayToast(response.data?.errors?.[0]?.msg, ErrorVariants.DANGER);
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
      if (!isEmpty(deleteResponse?.data?.msg)) {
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
      setQuantity(value);
      if (value <= 0) deleteRequest();
      else if (value?.toString().length > 3 && Platform.OS === 'android') {
        ToastAndroid.show(Strings.MAX_QNTY_ALERT, ToastAndroid.SHORT);
      } else {
        updateOrderRequest(value);
      }
    },
    [updateOrderRequest, deleteRequest]
  );

  const DeleteButton = () => {
    return (
      <TouchableOpacity
        onPress={() => changeQuantityToCart(CartAction.remove)}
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
      onPress={() => addToCartRequest(minOrderQty)}
      text={
        product.productVariantId ? Strings.ADD_TO_CART : Strings.MAP_PRODUCT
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
            onPress={() => changeQuantityToCart(CartAction.delete)}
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
                updateQuantity(quantity);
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
            onPress={() => changeQuantityToCart(CartAction.add)}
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
