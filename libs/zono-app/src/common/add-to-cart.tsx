import React, { useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import {
  getFormattedAmount,
  isAndroid,
  isIos,
  onlyDigits,
} from '@zonofi/common';
import {
  POLineData,
  TrackEventType,
  getActivePOOrderLines,
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { flatMap, isUndefined } from 'lodash';
import { colors, globalStyles } from '../styles';
import { Strings } from '../locales';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import { SVGS } from '../assets';
import { useCart } from '../hooks';
import {
  AddToCartVariant,
  ImportSourceEnum,
  InputKeyboardType,
  ProductCardType,
  RemapProductType,
} from '../types';
import { GradientButton } from './gradient-button';
import { Text } from './text';
import { TextInput } from './text-input';
import { ACTUAL_WIDTH } from '../constants';

interface AddToCartProps {
  selectedOrder: any;
  defaultMOQ?: number;
  isDisabled?: boolean;
  variant?: AddToCartVariant;
  productCardType?: ProductCardType;
  isShowTotalAmount?: boolean;
  remapLine?: POLineData;
  onOpenRemapModal?: (product: POLineData) => void;
  onCloseRemapModal?: () => void;
  remapType?: RemapProductType;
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
  remapLine,
  remapType,
  onOpenRemapModal,
  onCloseRemapModal,
}) => {
  const {
    onIncrement,
    onDecrement,
    onChangeQuantity,
    onDelete,
    onAddToCart,
    onReplaceUnMappedProduct,
    onReplace,
    isLoading,
  } = useCart({
    onCloseRemapModal,
  });

  let orderLines = useAppSelector(getActivePOOrderLines);
  if (selectedOrder?.poFile) {
    orderLines = flatMap(selectedOrder?.poFileRes?.files, 'lines');
  }
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [isEdit, setIsEdit] = useState(false);

  const product = useMemo(() => {
    const selectedOrderId =
      selectedOrder?.id ||
      selectedOrder?.productVariantId ||
      selectedOrder?.product?.sku;
    const filteredProduct = orderLines?.find((line: POLineData) => {
      return (
        line?.productVariantId === selectedOrderId ||
        line?.product?.sku === selectedOrderId ||
        line?.product?.productVariantId === selectedOrderId
      );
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
    }

    if (filteredProduct) {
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
    }

    return {
      quantity: 0,
      importSource: ImportSourceEnum.WHATSAPP,
    };
  }, [variant, orderLines, selectedOrder]);

  const [quantity, setQuantity] = useState<number>(Number(product.quantity));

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

  const DeleteButton = () => {
    return (
      <TouchableOpacity
        onPress={() =>
          onDelete(
            selectedOrder,
            String(selectedPrincipal?.principalWorkspaceId),
            String(selectedPrincipal?.inviteId),
            !selectedOrder?.productVariantId
          )
        }
        style={[globalStyles.padding7, styles(variant).deleteIcon]}
      >
        <SVGS.Delete />
      </TouchableOpacity>
    );
  };

  return product.quantity === 0 ? (
    <View style={[globalStyles.flexRowAlCenter, globalStyles.gap2]}>
      <View
        style={[
          globalStyles.borderRd50,
          globalStyles.borderWidth1plus,
          {
            borderBottomWidth: 4,
            borderColor: colors['lightTheme'].black,
            backgroundColor: colors['lightTheme'].white,
            overflow: 'hidden',
          },
        ]}
      >
        <GradientButton
          onPress={() => {
            if (
              (remapLine && remapType === RemapProductType.REMAP) ||
              remapType === RemapProductType.REPLACE
            ) {
              const func =
                remapType === RemapProductType.REPLACE
                  ? onReplace
                  : onReplaceUnMappedProduct;
              func(
                remapLine,
                selectedPrincipal?.principalWorkspaceId,
                selectedPrincipal?.inviteId,
                {
                  productVariantId: selectedOrder?.productVariantId,
                  moq: selectedOrder?.minOrderQty,
                }
              );
            } else if (selectedOrder?.productVariantId) {
              onAddToCart(
                { ...(selectedOrder || {}), moq: minOrderQty },
                String(selectedPrincipal?.principalWorkspaceId),
                String(selectedPrincipal?.inviteId)
              );
            } else {
              onOpenRemapModal?.(selectedOrder);
            }
          }}
          text={
            remapLine
              ? remapType?.toUpperCase() || ''
              : selectedOrder?.productVariantId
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
          ]}
          gradientColor={[
            colors['lightTheme'].white,
            colors['lightTheme'].white,
          ]}
          textStyle={[
            globalStyles.ttHovesDemiBold14,
            globalStyles.textAlignCenter,
            { color: colors['lightTheme'].black },
          ]}
          disabled={isDisabled}
        />
      </View>
      {productCardType === ProductCardType.CART && <DeleteButton />}
    </View>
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
              backgroundColor: colors['lightTheme'].black,
            },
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
          <View style={[isIos() ? globalStyles.pH6 : globalStyles.pH2]}>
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
              validateInput={onlyDigits}
            />

            {isLoading && (
              <ActivityIndicator
                color={colors['lightTheme'].white}
                style={[
                  globalStyles.alignItemsCenter,
                  globalStyles.posAbsolute,
                  globalStyles.posLeft0,
                  globalStyles.posRight0,
                  { top: isAndroid() ? 5 : undefined },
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

export const QuantityButton: React.FC<QuantityButtonProps> = ({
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
        globalStyles.borderRd3,
        globalStyles.alignItemsCenter,
        globalStyles.pV3,
        globalStyles.pH8,
        isIos() && type === 'plus' && globalStyles.mL2,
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
            ...globalStyles.pV6,
            width: ACTUAL_WIDTH * 0.9,
            ...globalStyles.borderRd50,
          }
        : {
            ...globalStyles.pV6,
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
      ...globalStyles.ttHovesDemiBold13,
      ...(variant !== AddToCartVariant.DETAILS
        ? { ...globalStyles.alignSelfFlexEnd, ...globalStyles.mR4 }
        : {}),
    },
  });

export const AddToCart = React.memo(AddToCartView);
