import { ThemeContext } from 'libs/shared/src/lib/contexts/ThemeContext';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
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
import { ErrorVariants, colors, fontConfig } from '@zonofi/shared';
import _, { max, min } from 'lodash';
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
import { DeleteWarningModal } from '@zonofi/commerce-masters-stack';

interface AddToCartProps {
  selectedOrder?: any | undefined;
  isScheme?: boolean;
  minWidth?: string | number;
  isDisabled?: boolean;
  fromCart?: boolean;
}

enum Action {
  add = 'add',
  remove = 'remove',
  delete = 'delete',
}

const isProductDeleted = (response: any): boolean => {
  if (response?.originalArgs) {
    const deletedLines = !_.isEmpty(response?.originalArgs.body.lines)
      ? response?.originalArgs.body.lines
      : null;

    return deletedLines && deletedLines[0]?.quantity === 0 ? true : false;
  }

  return false;
};

export const AddToCart: React.FC<AddToCartProps> = ({
  selectedOrder,
  isScheme,
  minWidth,
  isDisabled,
  fromCart,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActivePOOrderLines);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [isEdit, setIsEdit] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  
  const warningMessage = useMemo(
    () => (
      <Text>
        Are you sure you what to delete this product{' '}
        <strong>
          {`${ selectedOrder?.sku ?? selectedOrder?.product?.sku ?? '-'} `}
        </strong>
      </Text>
    ),
    []
  );


  const product = useMemo(() => {
    const selectedOrderId = selectedOrder?.id || selectedOrder?.product?.sku;
    const filteredProduct = orderLines?.find(
      (x: POLineData) =>
        x?.productVariantId == selectedOrderId &&
        (fromCart ? x.orderLineId == selectedOrder?.orderLineId : true)
    );

    return {
      quantity: filteredProduct?.quantity || 0,
      importSource: filteredProduct?.modeOfOrder || 'manual',
    };
  }, [fromCart, orderLines, selectedOrder]);

  const [quantity, setQuantity] = useState<Number>(Number(product.quantity));

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [focusedInputId, setFocusedInputId] = useState<string | null>(null);

  const getDefaultValueIfNotExists = (
    value: number | undefined,
    defaultValue: number
  ) => {
    return _.isUndefined(value) || value === 0 ? defaultValue : value;
  };

  const minOrderQty = useMemo(
    () => getDefaultValueIfNotExists(selectedOrder?.minOrderQty ?? selectedOrder?.MOQ, 1),
    [selectedOrder]
  );
  const maxOrderQty = useMemo(
    () => getDefaultValueIfNotExists(selectedOrder?.maxOrderQty, 1000),
    [selectedOrder]
  );

  const qtyMultiplier = useMemo(
    () => getDefaultValueIfNotExists(selectedOrder?.qtyMultiplier, 1),
    [selectedOrder]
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
      !isLoading &&
        post({
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          body: {
            customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
            sellerWorkspaceId: selectedPrincipal?.sellerId,
            source: product.importSource,
            lines: [
              {
                productVariantId: selectedOrder?.id,
                quantity: quantity,
              },
            ],
          },
        });
    },
    [isLoading, post, selectedPrincipal, selectedOrder]
  );

  const showLimitExceedWarning = (
    qty: number,
    minOrderQty: number,
    maxOrderQty: number,
    isEdit: boolean | null = null
  ) => {
    if (qty <= minOrderQty) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `Product quantity can't be decreased as it is below or equals to MOQ (${minOrderQty})`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    } else if (qty >= maxOrderQty) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `Product quantity can't be increased as it is above or equals to maximum quantity (${maxOrderQty}) allowed`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
    if(isEdit !== null) {
      setIsEdit(false);
    }
  };

  const updateQuantity = useCallback(
    (id: string, value: number) => {
      if (value >= minOrderQty && value <= maxOrderQty) {
        sendPostRequest(value);
        setIsEdit(false);
      } else {
        showLimitExceedWarning(value, minOrderQty, maxOrderQty, isEdit);
      }
    },
    [sendPostRequest]
  );

  const getQuantity = useCallback(
    (action: Action) => {
      switch (action) {
        case Action.add:
          return min([
            isScheme
              ? Number(product.quantity) + Number(minOrderQty)
              : product.quantity + 1,
            maxOrderQty,
          ]);
        case Action.delete:
          return max([
            isScheme
              ? Number(product.quantity) - Number(minOrderQty)
              : product.quantity - 1,
            minOrderQty,
          ]);
        case Action.remove:
          return 0;
        default:
          throw new Error('invalid action');
      }
    },
    [isScheme, product.quantity, minOrderQty]
  );

  const changeQuantityToCart = useCallback(
    (action: Action) => {
      const currentQuantity = getQuantity(action);
      if (
        action === Action.remove ||
        (product.quantity > minOrderQty && product.quantity < maxOrderQty)
      ) {
        sendPostRequest(currentQuantity);
      } else {
        showLimitExceedWarning(product.quantity, minOrderQty, maxOrderQty);
      }
    },
    [getQuantity, sendPostRequest]
  );

  useEffect(() => {
    if (
      response?.isSuccess &&
      response?.data?.errors &&
      !_.isEmpty(response?.data?.errors)
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${response?.data?.errors[0]?.msg}${response?.data?.errors[0]?.productVariantId}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    } else if (
      response?.isSuccess &&
      response?.data?.errors &&
      _.isEmpty(response?.data?.errors) &&
      isProductDeleted(response)
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Product removed from the cart successfully!',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      setOpenWarningModal(false)
    } else if (response?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(response?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [response]);

  return product.quantity === 0 ? (
    <View style={{ alignItems: 'flex-start' }}>
      {isLoading ? (
        <ActivityIndicator color={theme?.text.primary} size={20} />
      ) : (
        <TouchableOpacity
          onPress={async () => {
            sendPostRequest(minOrderQty);
          }}
          disabled={isDisabled ? isDisabled : false}
        >
          <Text
            style={{
              fontSize: 16,
              color: isDisabled
                ? isDisabled
                  ? '#808285'
                  : theme?.table.underline
                : theme?.table.underline,
              ...fontConfig.default.medium,
            }}
          >
            Add to Cart
            <Icon
              type={'font-awesome'}
              name={'arrow-circle-right'}
              color={
                isDisabled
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
        <Text
          style={[
            {
              fontFamily: theme?.fontConfig.regular.fontFamily,
              color: '#BFC0C2',
              fontSize: 15,
              textAlign: 'center',
              marginRight: 5,
            },
          ]}
        >
          {isAllowedMultiplier && !response?.isLoading && baseUOM}
        </Text>
        {isAllowedQnty && response?.isLoading && (
          <ActivityIndicator color={theme?.text.primary} size={16} />
        )}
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
          <Icon
            onPress={() => {
              changeQuantityToCart(Action.delete);
            }}
            type="antdesign"
            name="minus"
            color={theme?.table.underline}
            size={22}
            style={styles.incrementButtons}
          />
          <TextInput
            onChangeText={(value) => {
              setIsEdit(true);
              setQuantity(Number(value));
            }}
            onKeyPress={(e) =>
              e.nativeEvent.key === 'Enter' &&
              updateQuantity(selectedOrder?.id, Number(quantity))
            }
              value={isEdit ? quantity : product.quantity.toString()}
            style={[
              styles.inputBox,
              {
                color: theme?.text.primary,
                backgroundColor: theme?.addToCart?.input,
                borderColor: colors.venetianRed.color,
                borderWidth: !response?.isLoading && isAllowedQnty ? 0 : 0.2,
                fontSize: 14,
              },
            ]}
            onBlur={() => updateQuantity(selectedOrder?.id, Number(quantity))}
            onFocus={() => {
              setFocusedInputId(selectedOrder?.id);
            }}
          />
          <Icon
            onPress={() => {
              changeQuantityToCart(Action.add);
            }}
            type="antdesign"
            name="plus"
            size={20}
            color={theme?.table.underline}
            style={styles.incrementButtons}
          />
        </View>
        <TouchableOpacity
          onPress={() => {
            setOpenWarningModal(true)
          }}
          style={{ width: '20%', alignItems: 'center' }}
        >
          <Icon
            type="feather"
            name="trash-2"
            color={colors.cadetGrey.color}
            size={22}
          />
        </TouchableOpacity>
      </View>

      {focusedInputId === selectedOrder?.id && (
        <Text style={[styles.limitText, theme?.fontConfig.regular]}>
          {`Limit • ${minOrderQty} - ${maxOrderQty}`}
        </Text>
      )}
      <DeleteWarningModal
        open={openWarningModal}
        warningMessage={warningMessage}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => changeQuantityToCart(Action.remove)}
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
    width: wp(2.5),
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
