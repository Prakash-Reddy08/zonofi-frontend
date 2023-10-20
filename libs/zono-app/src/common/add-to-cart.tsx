import {
  POLineData,
  RootState,
  dispatch,
  getActivePOOrderLines,
  getSelectedCustomerDetails,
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
  Text,
  View,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import {
  CartAction,
  ErrorVariants,
  ImportSourceEnum,
  InputKeyboardType,
} from '../types';

interface AddToCartProps {
  selectedOrder: any;
  defaultMOQ?: number;
  isDisabled?: boolean;
  variant?: 'cart' | 'list' | 'details';
}

export const AddToCartView: React.FC<AddToCartProps> = ({
  selectedOrder,
  defaultMOQ = 1,
  isDisabled = false,
  variant = 'list',
}) => {
  const lastItemId = React.useRef(selectedOrder?.id);

  const [post, response] = useUpdateActiveOrderItemMutation();
  const [deleteLine, deleteResponse] = useDeleteFromActiveOrderMutation();
  const orderLines = useAppSelector(getActivePOOrderLines);
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const [loader, setLoader] = useState(false);
  const [moqError, setMoqError] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  if (selectedOrder?.id !== lastItemId.current) {
    lastItemId.current = selectedOrder?.id;
    setLoader(false);
  }

  const product = useMemo(() => {
    const selectedOrderId = selectedOrder?.id || selectedOrder?.product?.sku;
    const filteredProduct = orderLines?.find((line: POLineData) => {
      const isMatching =
        line?.productVariantId === selectedOrderId ||
        line.product?.sku === selectedOrderId ||
        line?.product?.productVariantId === selectedOrderId;

      if (variant === 'cart') {
        return (
          isMatching &&
          (line?.orderLineId === selectedOrder?.orderLineId ||
            line?.id === selectedOrder?.poFileLineId ||
            line?.id === selectedOrder?.orderLineId)
        );
      } else {
        return isMatching && line?.modeOfOrder === ImportSourceEnum.MANUAL;
      }
    });

    setLoader(false);

    if (filteredProduct) {
      const { quantity, modeOfOrder, orderId, orderLineId } = filteredProduct;
      return {
        quantity,
        importSource:
          variant === 'cart' ? modeOfOrder : ImportSourceEnum.MANUAL,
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
      setLoader(true);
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
                ...(selectedOrder?.poFileLineId !== undefined && {
                  poFileLineId: selectedOrder.poFileLineId,
                }),
              },
            ],
          },
        });
      }
    },
    [isLoading, post, selectedPrincipal, selectedOrder, product]
  );

  const deleteRequest = useCallback(() => {
    setLoader(true);
    if (!isLoading) {
      deleteLine({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
        lines: [
          { orderId: product?.orderId, orderLineId: product?.orderLineId },
        ],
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
      } else if (quantity < minOrderQty) {
        setMoqError(true);
      } else {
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
    if (moqError) {
      setTimeout(() => setMoqError(false), 2300);
      displayToast(
        Strings.MIN_PCK_SIZE_ERR.replace('X', minOrderQty?.toString()),
        ErrorVariants.DANGER
      );
    }
  }, [moqError, minOrderQty]);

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
      displayToast(
        'Failed to update the product quantity',
        ErrorVariants.DANGER
      );
    }
  }, [response]);

  useEffect(() => {
    if (
      deleteResponse?.isSuccess &&
      deleteResponse?.data &&
      !_.isEmpty(deleteResponse?.data?.msg)
    ) {
      displayToast(Strings.PRODUCT_REMOVED, ErrorVariants.DANGER);
    } else if (deleteResponse.isError) {
      displayToast(
        'Failed to delete the product from cart',
        ErrorVariants.DANGER
      );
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

  const styles = {
    deleteIcon:
      variant === 'cart'
        ? globalStyles.pB40
        : variant === 'details' && globalStyles.flex40Percent,
    addToCartButton:
      variant === 'details'
        ? { ...globalStyles.pV12, ...globalStyles.borderRd8 }
        : { ...globalStyles.pV6, ...globalStyles.borderRd4 },
    addToCartText:
      variant === 'details'
        ? globalStyles.poppinBold16
        : globalStyles.poppinSemiBold14,
    alignment:
      variant === 'details'
        ? globalStyles.flexRowAlCenterJcSpaceBetn
        : globalStyles.flexRowAlCenter,
  };

  const DeleteButton = () => {
    return (
      <TouchableOpacity
        onPress={() => changeQuantityToCart(CartAction.remove)}
        style={[globalStyles.alignItemsCenter, styles.deleteIcon]}
      >
        <Icon
          type="feather"
          name="trash-2"
          color={colors['lightTheme'].grey}
          size={22}
        />
      </TouchableOpacity>
    );
  };

  return product.quantity === 0 ? (
    loader ? (
      <ActivityIndicator
        color={colors['lightTheme'].grey}
        size={variant === 'details' ? 40 : 20}
      />
    ) : (
      <TouchableOpacity
        style={[
          globalStyles.pH12,
          styles.addToCartButton,
          { backgroundColor: colors['lightTheme'].crayolaBlue },
        ]}
        onPress={() => sendPostRequest(minOrderQty)}
        disabled={isDisabled}
      >
        <Text
          style={[
            globalStyles.textAlignCenter,
            styles.addToCartText,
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
        variant === 'cart' ? globalStyles.flexColumnAlFlexEnd : styles.alignment
      }
    >
      {variant === 'cart' && <DeleteButton />}
      <View
        style={[styles.alignment, variant === 'details' && globalStyles.flex1]}
      >
        {(isLoading || loader) && (
          <ActivityIndicator color={colors['lightTheme'].grey} size={20} />
        )}
        <View
          style={[
            styles.alignment,
            globalStyles.borderRd4,
            globalStyles.borderSolid,
            variant === 'details' && globalStyles.flex1,
            {
              borderColor: moqError
                ? colors['lightTheme'].red
                : colors['lightTheme'].steelBlueOpacity20,
            },
          ]}
        >
          <QuantityButton
            type={'minus'}
            moqError={moqError}
            isLoading={isLoading || loader}
            onPress={() => changeQuantityToCart(CartAction.delete)}
          />
          <View
            style={[
              globalStyles.pH13,
              variant === 'details' && globalStyles.flex1,
            ]}
          >
            <TextInput
              onChangeText={(value) => {
                setIsEdit(true);
                setQuantity(Number(value));
              }}
              editable={!isLoading}
              value={
                isEdit || loader
                  ? quantity.toString()
                  : product.quantity.toString()
              }
              style={[
                globalStyles.poppinBold14,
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
            moqError={moqError}
            isLoading={isLoading || loader}
            onPress={() => changeQuantityToCart(CartAction.add)}
          />
        </View>
      </View>
      {variant !== 'cart' && <DeleteButton />}
    </View>
  );
};

interface QuantityButtonProps {
  type: 'minus' | 'plus';
  moqError: boolean;
  isLoading: boolean;
  onPress: () => void;
}

const QuantityButton: React.FC<QuantityButtonProps> = ({
  type,
  moqError,
  isLoading,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[
        globalStyles.padding7,
        globalStyles.borderRd3,
        globalStyles.alignItemsCenter,
        moqError || isLoading
          ? { backgroundColor: colors['lightTheme'].grey25Opacity }
          : { backgroundColor: colors['lightTheme'].crayolaBlue },
      ]}
      disabled={isLoading}
      onPress={onPress}
    >
      <Icon
        name={type}
        type="antdesign"
        color={
          moqError || isLoading
            ? colors['lightTheme'].grey
            : colors['lightTheme'].white
        }
        size={22}
      />
    </TouchableOpacity>
  );
};

export const AddToCart = React.memo(AddToCartView);
