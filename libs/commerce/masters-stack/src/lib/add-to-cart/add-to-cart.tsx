import { ThemeContext } from 'libs/shared/src/lib/contexts/ThemeContext';
import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  ErrorVariants,
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';
import {
  POLineData,
  dispatch,
  getActiveOrderLines,
  getActivePOOrderLines,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface OrderLine {
  productVariantId: string;
  quantity: number;
}

interface AddToCartProps {
  selectedOrder?: any | undefined;
  isScheme?: boolean;
}

enum Action {
  add = 'add',
  remove = 'remove',
  delete = 'delete',
}

export const AddToCart: React.FC<AddToCartProps> = ({
  // orderLines,
  selectedOrder,
  isScheme,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActivePOOrderLines);
  const prductInACart =
    orderLines?.find((x: POLineData) => x?.productVariantId === (selectedOrder.id || selectedOrder?.product?.sku))
      ?.quantity || 0;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [focusedInputId, setFocusedInputId] = useState<string | null>(null);

  const [quantity, setQuantity] = useState(prductInACart);
  useEffect(() => {
    setQuantity(prductInACart);
  }, [prductInACart]);
  const minOrderQty =
    _.isUndefined(selectedOrder?.minOrderQty) ||
    selectedOrder?.minOrderQty === 0
      ? 1
      : selectedOrder?.minOrderQty ?? 1;
  const maxOrderQty =
    _.isUndefined(selectedOrder?.maxOrderQty) ||
    selectedOrder?.maxOrderQty === 0
      ? 1000
      : selectedOrder?.maxOrderQty ?? 1000;
  const qtyMultiplier =
    _.isUndefined(selectedOrder?.qtyMultiplier) ||
    selectedOrder?.qtyMultiplier === 0
      ? 1
      : selectedOrder?.qtyMultiplier ?? 1;
  const baseUOM = selectedOrder?.baseUom ?? 'PCS';
  const isAllowedQnty =
    minOrderQty <= quantity &&
    quantity <= maxOrderQty &&
    quantity % qtyMultiplier === 0;
  const isAllowedMultiplier =
    minOrderQty > quantity ||
    quantity > maxOrderQty ||
    quantity % qtyMultiplier !== 0;

  const updateQuantity = async (id: string, value: number) => {
    setQuantity(value);
  };

  const updateQuantityToCart = () => {
    !response.isLoading &&
      post({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          lines: [
            {
              productVariantId: selectedOrder?.id,
              quantity: quantity > 0 ? quantity : minOrderQty,
            },
          ],
        },
      });
  };
  useEffect(() => {
    //TODO: Error handing and dispatch better do it in API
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
  const changeQuantityToCart = (action: Action) => {
    !response.isLoading &&
      post({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          lines: [
            {
              productVariantId: selectedOrder?.id,
              quantity: getQuantity(action),
            },
          ],
        },
      });
    function getQuantity(action: Action) {
      switch (action) {
        case Action.add:
          return isScheme
            ? Number(quantity) + Number(minOrderQty)
            : quantity + 1;
        case Action.delete:
          return isScheme
            ? Number(quantity) - Number(minOrderQty)
            : quantity - 1;
        case Action.remove:
          return 0;
        default:
          throw new Error('invalid action');
      }
    }
  };

  return (
    <View style={styles.container}>
      {prductInACart === 0 ? (
        <View
          style={{
            // paddingLeft: '3.5vw'
            paddingLeft: 4,
          }}
        >
          <TouchableOpacity
            onPress={async () => {
              setQuantity(minOrderQty);
              await updateQuantityToCart();
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: theme?.table.underline,
                ...fontConfig.default.medium,
              }}
            >
              Add to Cart
              <Icon
                type={'font-awesome'}
                name={'arrow-circle-right'}
                color={theme?.table.underline}
                size={12}
                style={styles.addToCartIcon}
              />
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.cartContainer}>
          <View style={styles.cartContent}>
            <Text
              style={[
                styles.baseUOM,
                {
                  fontFamily: theme?.fontConfig.regular.fontFamily,
                  color: '#BFC0C2',
                  fontSize: 14,
                  marginRight: 8,
                },
              ]}
            >
              {!isAllowedMultiplier && !response?.isLoading && baseUOM}
            </Text>
            {isAllowedMultiplier && (
              <Popup
                trigger={
                  <img
                    src={SVGS.infoOutlineIcon}
                    style={{
                      cursor: 'pointer',
                      zIndex: 9999,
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
                    {prductInACart % qtyMultiplier !== 0
                      ? `Please enter a quantity in multipliers of ${qtyMultiplier}`
                      : `Please enter a quantity between the range ${minOrderQty} - ${maxOrderQty}`}
                  </Text>
                </View>
              </Popup>
            )}
            {isAllowedQnty && response?.isLoading && (
              <ActivityIndicator
                color={theme?.text.primary}
                size={20}
                style={styles.activityIndicator}
              />
            )}
            <View style={[styles.flexEndColumn]}>
              <View
                style={[
                  styles.counterContainer,
                  {
                    backgroundColor: theme?.highlight.primary,
                    // paddingLeft: '-3vw',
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
                  onChangeText={(value) =>
                    updateQuantity(selectedOrder?.id, Number(value))
                  }
                  value={quantity.toString()}
                  style={[
                    styles.inputBox,
                    {
                      color: theme?.text.primary,
                      backgroundColor: theme?.addToCart?.input,
                      borderColor: colors.venetianRed.color,
                      borderWidth:
                        !response?.isLoading && isAllowedQnty ? 0 : 0.2,
                      fontSize: 14,
                    },
                  ]}
                  onBlur={() => isAllowedQnty && updateQuantityToCart()}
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
                style={styles.trashButton}
                onPress={() => {
                  changeQuantityToCart(Action.remove);
                }}
              >
                <Icon
                  type="feather"
                  name="trash-2"
                  color={colors.cadetGrey.color}
                  size={22}
                />
              </TouchableOpacity>
            </View>
          </View>
          {focusedInputId === selectedOrder?.id && (
            <Text
              style={[
                styles.limitText,
                { fontFamily: theme?.fontConfig.regular.fontFamily },
              ]}
            >
              Limit • {minOrderQty} - {maxOrderQty}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    // width: '18vw',
  },
  addToCartIcon: {
    marginLeft: 8,
    marginTop: 1,
  },
  cartContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    display: 'flex',
    height: 50,
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 5,
  },
  cartContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    display: 'flex',
    alignItems: 'center',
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
  activityIndicator: {
    marginLeft: -20,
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
  baseUOM: {
    fontSize: 16,
    color: '#9295A5',
  },
  limitText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.lightGrey.color,
    marginTop: 6,
    marginLeft: -20,
    fontStyle: 'italic',
  },
  counterContainer: {
    flexDirection: 'row',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 2,
  },
  flexEndColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: wp(14),
    height: hp(6),
  },
  trashButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  incrementButtons: { paddingHorizontal: 10, paddingVertical: 5 },
});

export default AddToCart;
