import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  ErrorVariants,
  KeyboardItemMetaData,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import _ from 'lodash';
import {
  POLineData,
  dispatch,
  getActivePOOrderLines,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';

interface AddToCartProps {
  selectedOrder?: any | undefined;
  minWidth?: string | number;
  isDisabled?: boolean;
  defaultMOQ?: number;
  fromCart?: boolean;
  keyboardItemMetaData?: KeyboardItemMetaData;
}

enum Action {
  add = 'add',
  remove = 'remove',
  delete = 'delete',
}

export const AddToCart: React.FC<AddToCartProps> = ({
  selectedOrder,
  minWidth,
  isDisabled,
  fromCart,
  defaultMOQ,
  keyboardItemMetaData,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActivePOOrderLines);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [isEdit, setIsEdit] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [loader, setLoader] = useState(false);
  const warningMessage = useMemo(
    () => <Text>Are you sure you want to delete this product?</Text>,
    []
  );

  const [keyboardAddToCart, setKeyboardAddToCart] = useState(
    keyboardItemMetaData?.keyboardAddToCart
  );

  const inputRef = useRef(null) as any;

  const product = useMemo(() => {
    const selectedOrderId = selectedOrder?.id || selectedOrder?.product?.sku;
    const filteredProduct = orderLines?.find(
      (x: POLineData) =>
        (x?.productVariantId === selectedOrderId ||
          x.product.sku === selectedOrderId) &&
        (fromCart
          ? x.orderLineId === selectedOrder?.orderLineId ||
            x.id === selectedOrder?.poFileLineId ||
            x.id === selectedOrder?.orderLineId
          : true)
    );
    setLoader(false);
    return {
      quantity: filteredProduct?.quantity || 0,
      importSource: filteredProduct?.modeOfOrder || 'manual',
    };
  }, [fromCart, orderLines, selectedOrder]);

  const [quantity, setQuantity] = useState<number>(Number(product.quantity));
  const [tabInput, setTabInput] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
        getDefaultValueIfNotExists(selectedOrder?.minOrderQty, 1) /
          qtyMultiplier
      ) * qtyMultiplier,
    [qtyMultiplier, selectedOrder]
  );

  const isAllowedQnty = true;
  const isAllowedMultiplier = true;

  const baseUOM = useMemo(
    () =>
      !_.isUndefined(selectedOrder?.baseUom) &&
      !_.isEmpty(selectedOrder?.baseUom)
        ? selectedOrder?.baseUom
        : 'Qty',
    [selectedOrder]
  );

  const isLoading = useMemo(() => response.isLoading, [response]);

  const sendPostRequest = useCallback(
    (quantity: number) => {
      setLoader(true);
      !isLoading &&
        post({
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          body: {
            customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
            sellerWorkspaceId: selectedPrincipal?.sellerId,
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

  const updateQuantity = useCallback(
    (value: number) => {
      const qty = Math.ceil(value / qtyMultiplier) * qtyMultiplier;
      setQuantity(qty);
      sendPostRequest(qty);
    },
    [sendPostRequest, qtyMultiplier]
  );

  const getQuantity = useCallback(
    (action: Action) => {
      switch (action) {
        case Action.add:
          setQuantity(Number(product.quantity) + qtyMultiplier);
          return Number(product.quantity) + qtyMultiplier;
        case Action.delete:
          setQuantity(Number(product.quantity) - qtyMultiplier);
          return Number(product.quantity) - qtyMultiplier;
        case Action.remove:
          setQuantity(0);
          return 0;
        default:
          throw new Error('invalid action');
      }
    },
    [product.quantity, qtyMultiplier]
  );

  const changeQuantityToCart = useCallback(
    (action: Action) => {
      sendPostRequest(getQuantity(action));
    },
    [getQuantity, sendPostRequest]
  );

  const handleKeyPress = (e: any) => {
    setTabInput(false);
    if (e.nativeEvent.key === 'Enter') {
      updateQuantity(Number(quantity));
    } else if (e.nativeEvent.key === 'ArrowUp') {
      e.nativeEvent.preventDefault();
      changeQuantityToCart(Action.add);
    } else if (e.nativeEvent.key === 'ArrowDown') {
      e.nativeEvent.preventDefault();
      if (!(Number(product.quantity) - qtyMultiplier < minOrderQty)) {
        changeQuantityToCart(Action.delete);
      }
    } else if (e.nativeEvent.key === 'Escape') {
      e.nativeEvent.preventDefault();
      inputRef.current?.blur();
      keyboardItemMetaData?.keyboardCallback(
        keyboardItemMetaData?.keyboardListIndex,
        'escape'
      );
    } else if (e.shiftKey && e.nativeEvent.key === 'Tab') {
      setTabInput(true);
      e.nativeEvent.preventDefault();
      inputRef.current?.blur();
      keyboardItemMetaData?.keyboardCallback(
        keyboardItemMetaData?.keyboardListIndex,
        'shiftTab'
      );
    } else if (e.nativeEvent.key === 'Tab') {
      setTabInput(true);
      e.nativeEvent.preventDefault();
      inputRef.current?.blur();
      keyboardItemMetaData?.keyboardCallback(
        keyboardItemMetaData?.keyboardListIndex,
        'tab'
      );
    } else if (e.nativeEvent.key === 'Delete') {
      e.nativeEvent.preventDefault();
      changeQuantityToCart(Action.remove);
      keyboardItemMetaData?.keyboardCallback(
        keyboardItemMetaData?.keyboardListIndex,
        'delete'
      );
    }
  };

  const handleClick = () => {
    keyboardItemMetaData?.keyboardCallback(
      keyboardItemMetaData?.keyboardListIndex,
      'click'
    );
    setIsEdit(true);
  };

  const handleBlur = () => {
    updateQuantity(Number(quantity));
    keyboardItemMetaData?.keyboardCallback(
      keyboardItemMetaData?.keyboardListIndex,
      'blur'
    );
  };

  useEffect(() => {
    if (
      response?.isSuccess &&
      response?.data?.errors &&
      !_.isEmpty(response?.data?.errors)
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${response?.data?.errors[0]?.msg}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
      setOpenWarningModal(false);
    } else if (
      response?.isSuccess &&
      _.isEmpty(response?.data?.errors) &&
      response?.originalArgs &&
      response?.originalArgs?.body.lines[0]?.quantity === 0
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Product removed from the cart successfully!',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      setOpenWarningModal(false);
      keyboardItemMetaData?.keyboardCallback(
        keyboardItemMetaData?.keyboardListIndex,
        'delete'
      );
    } else if (response?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(response?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
      setOpenWarningModal(false);
    }
  }, [response]);

  useEffect(() => {
    if (keyboardItemMetaData?.keyboardAddToCart) {
      if (product.quantity === 0) {
        sendPostRequest(minOrderQty);
      }
    }
    setKeyboardAddToCart(keyboardItemMetaData?.keyboardAddToCart);
  }, [keyboardItemMetaData?.keyboardAddToCart]);

  useEffect(() => {
    if (keyboardItemMetaData?.keyboardEditQty) {
      inputRef.current?.focus();
      setIsEdit(true);
    } else {
      inputRef.current?.blur();
      setIsEdit(false);
    }
  }, [keyboardItemMetaData?.keyboardEditQty]);

  useEffect(() => {
    if (keyboardItemMetaData?.keyboardEditQty) {
      setQuantity(product?.quantity);
      inputRef.current?.focus();
      setIsEdit(true);
    }
  }, [product?.quantity]);

  return product.quantity === 0 ? (
    <View style={{ alignItems: 'flex-start' }}>
      {loader ? (
        <ActivityIndicator color={theme?.text.primary} size={20} />
      ) : (
        <TouchableOpacity
          onPress={async () => {
            sendPostRequest(defaultMOQ ? defaultMOQ : minOrderQty);
          }}
          disabled={isDisabled ? isDisabled : false}
          style={
            keyboardItemMetaData?.keyboardIsActive
              ? {
                  padding: 10,
                  backgroundColor: theme?.table.underline,
                  borderRadius: 6,
                }
              : {
                  padding: 10,
                }
          }
        >
          <Text
            style={
              keyboardItemMetaData?.keyboardIsActive
                ? {
                    fontSize: 16,
                    color: 'white',
                    ...fontConfig.default.medium,
                  }
                : {
                    fontSize: 16,
                    color: isDisabled
                      ? isDisabled
                        ? '#808285'
                        : theme?.table.underline
                      : theme?.table.underline,
                    ...fontConfig.default.medium,
                  }
            }
          >
            Add to Cart
            <Icon
              type={'font-awesome'}
              name={'arrow-circle-right'}
              color={
                keyboardItemMetaData?.keyboardIsActive
                  ? 'white'
                  : isDisabled
                  ? isDisabled
                    ? '#808285'
                    : theme?.table.underline
                  : theme?.table.underline
              }
              size={12}
              style={styles.addToCartIcon}
            />
          </Text>
        </TouchableOpacity>
      )}
    </View>
  ) : (
    <View style={{ flexDirection: 'column' }}>
      <View style={styles.cartContainer}>
        <View
          style={{
            minWidth: 35,
          }}
        >
          <Text
            style={[
              {
                fontFamily: theme?.fontConfig.regular.fontFamily,
                color: '#BFC0C2',
                fontSize: 15,
                textAlign: 'center',
              },
            ]}
          >
            {isAllowedMultiplier && !response?.isLoading && baseUOM}
          </Text>
          {isAllowedQnty && response?.isLoading && !tabInput && (
            <ActivityIndicator color={theme?.text.primary} size={16} />
          )}
        </View>
        {/* {isAllowedMultiplier && (
            <Popup
              trigger={
                <img
                  src={SVGS.infoOutlineIcon}
                  style={{
                    cursor: 'pointer',
                    zIndex: 9999,
                    width: 20,
                  }}
                />
              }
              on={['click']}
              position={['bottom center', 'top center']}
              closeOnDocumentClick
              contentStyle={{ zIndex: 1500 }}
              arrowStyle={{ color: '#34353e' }}
            >
              <View
                style={[
                  styles.popupContainer,
                  { backgroundColor: theme?.addToCart?.backGround },
                ]}
              >
                <Text
                  style={[
                    styles.popupTitle,
                    {
                      fontFamily: theme?.fontConfig.regular.fontFamily,
                      fontSize: 10,
                      color: theme?.text.primary,
                    },
                  ]}
                >
                  INCORRECT Quantity
                </Text>
                <Text
                  style={[
                    styles.popupText,
                    {
                      fontFamily: theme?.fontConfig.regular.fontFamily,
                      color: theme?.text.primary,
                    },
                  ]}
                >
                    {productInACart % qtyMultiplier !== 0
                    ? `Please enter a quantity in multipliers of ${qtyMultiplier}`
                    : `Please enter a quantity between the range ${minOrderQty} - ${maxOrderQty}`}
                </Text>
              </View>
            </Popup>
          )} */}

        <View
          style={[
            styles.counterContainer,
            {
              minWidth: minWidth ?? '',
              borderColor: '#DFE0E0',
              borderWidth: 1,
            },
          ]}
        >
          <TouchableOpacity
            disabled={isLoading || product.quantity === minOrderQty}
            onPress={() => {
              changeQuantityToCart(Action.delete);
            }}
          >
            <Icon
              type="antdesign"
              name="minus"
              color={
                isLoading || product.quantity === minOrderQty
                  ? colors.cadetGrey.color
                  : theme?.table.underline
              }
              size={22}
              style={styles.incrementButtons}
            />
          </TouchableOpacity>
          <TextInput
            ref={inputRef}
            onChangeText={(value) => {
              setIsEdit(true);
              setQuantity(Number(value));
            }}
            editable={!isLoading}
            onKeyPress={handleKeyPress}
            onFocus={handleClick}
            value={isEdit ? quantity : product.quantity.toString()}
            style={[
              styles.inputBox,
              {
                color: isLoading ? colors.cadetGrey.color : theme?.text.primary,
                backgroundColor: theme?.addToCart?.input,
                fontSize: 14,
              },
            ]}
            onBlur={handleBlur}
          />
          <TouchableOpacity
            disabled={isLoading}
            onPress={() => {
              changeQuantityToCart(Action.add);
            }}
          >
            <Icon
              type="antdesign"
              name="plus"
              size={20}
              color={
                isLoading ? colors.cadetGrey.color : theme?.table.underline
              }
              style={styles.incrementButtons}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => {
            setOpenWarningModal(true);
          }}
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

      {/* {focusedInputId === selectedOrder?.id && (
        <Text style={[styles.limitText, theme?.fontConfig.regular]}>
          {`Limit • ${minOrderQty} - ${maxOrderQty}`}
        </Text>
      )} */}
      <DeleteWarningModal
        open={openWarningModal}
        warningMessage={warningMessage}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => {
          setOpenWarningModal(false);
          changeQuantityToCart(Action.remove);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  addToCartIcon: {
    marginLeft: 8,
    marginTop: 1,
  },
  cartContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  infoIcon: {
    cursor: 'pointer',
    zIndex: 9999,
  },
  popupContainer: {
    backgroundColor: '#34353e',
    padding: '15px',
    borderRadius: 4,
  },
  popupTitle: {
    margin: 0,
    color: '#9295a5',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  popupText: {
    margin: 0,
    fontSize: 14,
    paddingTop: '6px',
  },
  checkIcon: {
    marginLeft: -20,
  },
  inputBox: {
    width: wp(3.5),
    height: hp(3.5),
    display: 'flex',
    padding: 3,
    textAlign: 'center',
    alignSelf: 'center',
  },
  limitText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.lightGrey.color,
    fontStyle: 'italic',
    textAlign: 'center',
    minHeight: 15,
  },
  counterContainer: {
    flexDirection: 'row',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  incrementButtons: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: 'rgba(68, 129, 180, 0.05)',
  },
});

export default AddToCart;
