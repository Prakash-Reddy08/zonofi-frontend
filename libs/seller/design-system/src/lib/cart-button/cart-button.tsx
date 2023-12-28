import {
  dispatch,
  getPrincipalWorkspaceDetails,
  toggleCartModal,
  updateHeaderVisible,
  updatePaginationKey,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  getUserPermissions,
  getCartSummary,
  cartSummary,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  LoadingSpinner,
  ThemeContext,
  colors,
  getFormattedAmount,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { MutableRefObject, useContext, useRef, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface CartButtonProps {
  navigateToUploadOrderFilePath?: () => void;
  navigateToSearchAndOrderPath?: () => void;
  summary?: cartSummary;
  isLoading: boolean;
  tourRef?: MutableRefObject<any>;
  onPressHandle?: () => void;
}

const useGetIsUserPermitted = (permissions: any) => {
  const userPermissions = useAppSelector(getUserPermissions);

  if (
    userPermissions &&
    permissions &&
    !_.isEmpty(permissions) &&
    !permissions.some((item: any) => userPermissions.includes(item))
  ) {
    return false;
  }

  return true;
};

export const CartButton: React.FC<CartButtonProps> = ({
  navigateToUploadOrderFilePath,
  navigateToSearchAndOrderPath,
  summary,
  isLoading,
  tourRef,
  onPressHandle,
}) => {
  const currentTheme = useContext(ThemeContext);
  const isUserPermitted = useGetIsUserPermitted(
    CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions
  );
  const { theme } = currentTheme;

  let cartSummary = useAppSelector(getCartSummary);

  // for Distributor Home page need to call cartSummary api for each principal card
  cartSummary = summary ?? cartSummary;

  const selectedPrincipalName = useAppSelector(
    getPrincipalWorkspaceDetails
  ).spaceName;
  const cartCount = cartSummary?.totalSKUCount ?? 0;
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null) as any;
  const cartButtonStyle =
    navigateToSearchAndOrderPath && navigateToUploadOrderFilePath
      ? theme.headerCartButton
      : theme.cartButton;

  const onPress = () => {
    onPressHandle && onPressHandle();
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updatePaginationKey(20));
    dispatch(toggleCartModal());
  };

  const goToUploadOrder = () => {
    dispatch(updateHeaderVisible(false));
    ref.current?.close();
    navigateToUploadOrderFilePath && navigateToUploadOrderFilePath();
  };

  const goToProductsPage = () => {
    dispatch(updateHeaderVisible(false));
    ref.current?.close();
    navigateToSearchAndOrderPath && navigateToSearchAndOrderPath();
  };

  const goToRecommendedProducts = () => {
    ref.current?.close();
    navigate(
      CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(selectedPrincipalName),
      {
        state: { selectedTab: 1 },
      }
    );
  };

  const displayItem = (
    title: string,
    value: string,
    style: { bold?: boolean; color?: string; size?: number }
  ) => {
    return (
      <View style={{ minWidth: 120, paddingVertical: 5 }}>
        <Text
          style={{
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: theme.filter.text,
          }}
        >
          {title}
        </Text>
        <Text
          style={[
            !_.isUndefined(style.bold) && style.bold
              ? theme.fontConfig.bold
              : theme.fontConfig.regular,
            {
              color: style.color ?? theme.text.primary,
              fontSize: style.size ?? 16,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };
  if (!isUserPermitted) return null;
  return (
    <TouchableOpacity onPress={onPress} ref={tourRef}>
      <div
        style={{
          height: 32,
          width:
            navigateToSearchAndOrderPath && navigateToUploadOrderFilePath
              ? 85
              : 65,
          borderRadius: 19,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: cartButtonStyle.background,
        }}
      >
        <CustomPopUp
          event="hover"
          icon={
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 5,
                width: 60,
              }}
            >
              <Icon
                type="entypo"
                name="shopping-cart"
                color={cartButtonStyle.iconColor}
                size={18}
              />
              <View
                style={{
                  height: 14,
                  width: 24,
                  borderRadius: 10,
                  backgroundColor: cartButtonStyle.bubbleColor,
                  position: 'absolute',
                  right: 10,
                  top: -1,
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    ...theme.fontConfig.bold,
                    color: cartButtonStyle.textColor,
                    fontSize: 10,
                    textAlign: 'center',
                    lineHeight: 14,
                    display: 'flex',
                  }}
                >
                  {isLoading ? '...' : cartCount > 999 ? `999+` : cartCount}
                  {/* {cartCount} */}
                </Text>
              </View>
            </View>
          }
          arrow={true}
          content={
            <View
              style={[
                { backgroundColor: theme.primary },
                {
                  padding: 20,
                  minWidth: 300,
                  shadowColor: colors.black.color,
                  shadowOpacity: 0.08,
                  shadowRadius: 12,
                  shadowOffset: { height: 4, width: 0 },
                },
              ]}
            >
              {isLoading ? (
                <LoadingSpinner size={'small'} />
              ) : (
                <>
                  <Text
                    style={[
                      { ...theme.fontConfig.bold, color: theme.filter.text },
                      { letterSpacing: 1, fontSize: 10, paddingVertical: 10 },
                    ]}
                  >
                    CART SUMMARY
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}
                  >
                    <View style={{ marginRight: 15 }}>
                      {displayItem(
                        'Net Order Value',
                        getFormattedAmount(
                          (cartSummary?.totalOrderValue ?? 0) +
                            (cartSummary?.totalTax ?? 0) -
                            (cartSummary?.totalDiscount ?? 0)
                        ),
                        { bold: true, size: 20 }
                      )}
                      {displayItem(
                        'Total Order Value',
                        getFormattedAmount(cartSummary?.totalOrderValue ?? 0),
                        {}
                      )}
                      {displayItem(
                        '(+) Tax',
                        getFormattedAmount(cartSummary?.totalTax ?? 0),
                        {}
                      )}
                    </View>
                    <View>
                      {displayItem(
                        'SKU Count',
                        (cartSummary?.totalSKUCount ?? 0).toLocaleString(),
                        {
                          bold: true,
                          size: 20,
                        }
                      )}
                      {displayItem(
                        '(-) Scheme Savings',
                        getFormattedAmount(cartSummary?.totalDiscount ?? 0),
                        { color: theme.status.success }
                      )}
                    </View>
                  </View>
                </>
              )}
            </View>
          }
        />
        {navigateToSearchAndOrderPath && navigateToUploadOrderFilePath && (
          <>
            <View
              style={{
                backgroundColor: colors.white.color,
                opacity: 0.3,
                width: 1,
                height: 33,
              }}
            />
            <CustomPopUp
              popupRef={ref}
              icon={
                <View
                  style={[
                    {
                      height: 33,
                      width: 25,
                      flexDirection: 'row',
                      alignItems: 'center',
                      borderTopRightRadius: 19,
                      borderBottomRightRadius: 19,
                      justifyContent: 'center',
                    },
                    open && { backgroundColor: colors.steelBlue.color },
                  ]}
                >
                  <Icon
                    type="antdesign"
                    name={open ? 'caretup' : 'caretdown'}
                    color={colors.white.color}
                    size={10}
                  />
                </View>
              }
              event="click"
              arrow={true}
              onOpen={() => setOpen(true)}
              onClose={() => setOpen(false)}
              content={
                <View
                  style={{
                    backgroundColor: theme.dropDown.background,
                    borderWidth: 1,
                    borderColor: colors.chineseWhite.primary,
                    borderRadius: 6,
                    borderStyle: 'solid',
                  }}
                >
                  <TouchableOpacity
                    onPress={goToProductsPage}
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      // @ts-ignore
                      cursor: 'pointer',
                      alignItems: 'center',
                      flexDirection: 'row',
                    }}
                  >
                    <Icon
                      type="antdesign"
                      name="search1"
                      color={theme.text.primary}
                      size={16}
                    />
                    <Text
                      style={{
                        color: theme.text.primary,
                        ...theme.fontConfig.regular,
                        paddingLeft: 8,
                        fontSize: 16,
                      }}
                    >
                      Search and Add Products
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={goToUploadOrder}
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      // @ts-ignore
                      cursor: 'pointer',
                      alignItems: 'center',
                      flexDirection: 'row',
                    }}
                  >
                    <Icon
                      type="antdesign"
                      name="upload"
                      color={theme.text.primary}
                      size={16}
                    />
                    <Text
                      style={{
                        color: theme.text.primary,
                        ...theme.fontConfig.regular,
                        paddingLeft: 8,
                        fontSize: 16,
                      }}
                    >
                      Upload File
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={goToRecommendedProducts}
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      // @ts-ignore
                      cursor: 'pointer',
                      alignItems: 'center',
                      flexDirection: 'row',
                    }}
                  >
                    <Icon
                      type="antdesign"
                      name="search1"
                      color={theme.text.primary}
                      size={16}
                    />
                    <Text
                      style={{
                        color: theme.text.primary,
                        ...theme.fontConfig.regular,
                        paddingLeft: 8,
                        fontSize: 16,
                      }}
                    >
                      Recommended Orders
                    </Text>
                  </TouchableOpacity>
                </View>
              }
            />
          </>
        )}
      </div>
    </TouchableOpacity>
  );
};

export default CartButton;
