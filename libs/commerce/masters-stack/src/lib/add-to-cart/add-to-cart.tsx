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
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';
import {
  getActiveOrderLines,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
  getOrderLineQuantityByProductVariantId,
} from '@zonofi/seller-rtk-store';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface Product {
  quantity: number;
  id: string;
  minOrderQty?: number;
  maxOrderQty?: number;
  qtyMultiplier?: number;
  baseUom?: string;
}

interface OrderLine {
  productVariantId: string;
  quantity: number;
}

interface AddToCartProps {
  data: any | undefined;
  // orderLines?: OrderLine[];
  selectedOrder?: ProductQnty | undefined;
  isScheme?: boolean;
}

interface ProductQnty {
  id: number;
  quantity: number;
  update: boolean;
  addLoading?: boolean;
}
enum Action {
  add = 'add',
  remove = 'remove',
  delete = 'delete',
}

export const AddToCart: React.FC<AddToCartProps> = ({
  data,
  // orderLines,
  selectedOrder,
  isScheme,
}) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActiveOrderLines);
  const prductInACart = getOrderLineQuantityByProductVariantId(data?.id) || 0;
  // const prductInACart =
  //   orderLines?.find((x: OrderLine) => x?.productVariantId === data.id)
  //     ?.quantity || 0;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [focusedInputId, setFocusedInputId] = useState<string | null>(null);

  const [quantity, setQuantity] = useState(prductInACart);
  useEffect(() => {
    setQuantity(prductInACart);
  }, [prductInACart]);
  const minOrderQty =
    _.isUndefined(data?.minOrderQty) || data?.minOrderQty === 0
      ? 1
      : data?.minOrderQty ?? 1;
  const maxOrderQty =
    _.isUndefined(data?.maxOrderQty) || data?.maxOrderQty === 0
      ? 1000
      : data?.maxOrderQty ?? 1000;
  const qtyMultiplier =
    _.isUndefined(data?.qtyMultiplier) || data?.qtyMultiplier === 0
      ? 1
      : data?.qtyMultiplier ?? 1;
  const baseUOM = data?.baseUom ?? 'PCS';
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
              productVariantId: data?.id,
              quantity: quantity > 0 ? quantity : minOrderQty,
            },
          ],
        },
      });
    //
  };

  const changeQuantityToCart = (action: Action) => {
    !response.isLoading &&
      post({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          lines: [
            {
              productVariantId: data?.id,
              quantity: getQuantity(action),
            },
          ],
        },
      });
    function getQuantity(action: Action) {
      switch (action) {
        case Action.add:
          return isScheme ? quantity + minOrderQty : quantity + 1;
        case Action.delete:
          return isScheme ? quantity - minOrderQty : quantity - 1;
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
        <View style={{ paddingLeft: '3.5vw' }}>
          <TouchableOpacity
            onPress={async () => {
              setQuantity(minOrderQty);
              await updateQuantityToCart();
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: theme.table.underline,
                ...fontConfig.default.medium,
              }}
            >
              Add to Cart
              <Icon
                type={'font-awesome'}
                name={'arrow-circle-right'}
                color={theme.table.underline}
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
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: '#BFC0C2',
                },
              ]}
            >
              {!isAllowedMultiplier && baseUOM}
            </Text>
            {isAllowedMultiplier && (
              <View style={styles.infoIconContainer}>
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
                      { backgroundColor: theme.addToCart.backGround },
                    ]}
                  >
                    <Text
                      style={[
                        styles.popupTitle,
                        {
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          fontSize: 10,
                          color: theme.text.primary,
                        },
                      ]}
                    >
                      INCORRECT Quantity
                    </Text>
                    <Text
                      style={[
                        styles.popupText,
                        {
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          color: theme.text.primary,
                        },
                      ]}
                    >
                      {prductInACart % qtyMultiplier !== 0
                        ? `Please enter a quantity in multipliers of ${qtyMultiplier}`
                        : `Please enter a quantity between the range ${minOrderQty} - ${maxOrderQty}`}
                    </Text>
                  </View>
                </Popup>
              </View>
            )}
            {isAllowedQnty && response?.isLoading && (
              <ActivityIndicator
                color={theme.text.primary}
                size={20}
                style={styles.activityIndicator}
              />
            )}
            <View
              style={[
                styles.flexEndColumn,
                response.isSuccess
                  ? styles.editInputBox
                  : styles.editInputBoxFailed,
              ]}
            >
              <View
                style={[
                  styles.counterContainer,
                  { backgroundColor: theme.addToCart.backGround },
                ]}
              >
                <Icon
                  onPress={() => {
                    changeQuantityToCart(Action.delete);
                  }}
                  type="antdesign"
                  name="minus"
                  color={theme.table.underline}
                  size={22}
                  style={styles.incrementButtons}
                />
                <TextInput
                  onChangeText={(value) =>
                    updateQuantity(data?.id, Number(value))
                  }
                  value={quantity.toString()}
                  style={[
                    styles.inputBox,
                    {
                      marginLeft:
                        isAllowedMultiplier || isAllowedQnty ? 10 : 15,
                      color: theme.text.primary,
                      backgroundColor: theme.addToCart.input,
                      borderColor:
                        !response?.isLoading && isAllowedQnty
                          ? colors.munsellGreen.color
                          : colors.venetianRed.color,
                      borderWidth: 1,
                      fontSize: 14,
                    },
                  ]}
                  onBlur={() => isAllowedQnty && updateQuantityToCart()}
                  onFocus={() => {
                    setFocusedInputId(data?.id);
                  }}
                />
                <Icon
                  onPress={() => {
                    changeQuantityToCart(Action.add);
                  }}
                  type="antdesign"
                  name="plus"
                  size={22}
                  color={theme.table.underline}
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
          {focusedInputId === data?.id && (
            <Text
              style={[
                styles.limitText,
                { fontFamily: theme.fontConfig.regular.fontFamily },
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
    width: '18vw',
  },
  addToCartIcon: {
    marginLeft: 8,
    marginTop: 1,
  },
  cartContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    display: 'flex',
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
  infoIconContainer: {
    marginLeft: -20,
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
    width: 47,
    height: 30,
    display: 'flex',
    padding: 3,
    borderRadius: 8,
    textAlign: 'center',
    alignSelf: 'center',
  },
  editInputBox: {
    marginLeft: 15,
  },
  editInputBoxFailed: {
    marginLeft: 10,
  },
  baseUOM: {
    fontSize: 16,
    color: '#9295A5',
    marginRight: 5,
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
    alignItems: 'flex-end',
    width: wp(12),
  },
  trashButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  incrementButtons: { paddingHorizontal: 10, paddingVertical: 5 },
});

export default AddToCart;
