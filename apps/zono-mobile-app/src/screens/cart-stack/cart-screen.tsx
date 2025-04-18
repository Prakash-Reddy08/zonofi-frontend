import { FlashList } from '@shopify/flash-list/src';
import {
  getActivePOOrderLines,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  POLineData,
  TrackEventType,
  useAppSelector,
  useUpdateDiscountAndPriceOrderMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CartScreenModalGroup,
  CartScreenModalGroupRefObject,
  CartStackNavProps,
  colors,
  Divider,
  EmptyStateView,
  globalStyles,
  ListShimmerLoader,
  mapPOLineToProductVariant,
  ProductCardType,
  ProductsInfoCard,
  RemapProductType,
  ScreenWrapper,
  Strings,
  Text,
  TopHeader,
  useGetCartData,
  ViewCart,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CartScreen: React.FC<CartStackNavProps<'CartScreen'>> = ({
  navigation,
}) => {
  // api
  const [updatePriceOrDiscount, updatePriceOrDiscountRes] =
    useUpdateDiscountAndPriceOrderMutation();
  // Redux data
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const cartData: POLineData[] = useAppSelector(getActivePOOrderLines);
  const [checkoutSkuCount, setCheckouSkuCount] = React.useState(0);

  const productList = React.useMemo(
    () =>
      cartData.map((line) => ({
        product: mapPOLineToProductVariant(line),
        lineDetail: line,
      })),
    [cartData]
  );

  // Ref
  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);
  // hooks
  const bottomInsets = useSafeAreaInsets().bottom;
  // data manipulation
  const isLoading = false;

  const subHeaderText = React.useMemo(
    () => selectedPrincipal?.customerName || currentChannel?.customerName,
    [currentChannel, selectedPrincipal]
  );

  // handler
  const handleGoBack = () => navigation.goBack();
  const handleSearch = () =>
    cartScreenModalGroupRef?.current?.showSearchModal();
  const onCheckoutPress = () => {
    cartScreenModalGroupRef?.current?.showCheckOutModal();
  };

  const onOpenDiscountModal = React.useCallback((data: POLineData) => {
    cartScreenModalGroupRef?.current?.showAddDiscountModal(data);
  }, []);

  const onRemoveDiscount = React.useCallback(
    (line: POLineData) => {
      const body = {
        customerId:
          selectedPrincipal.inviteId || currentChannel?.customerId || '',
        lines: [
          {
            quantity: line?.quantity,
            productVariantId: line?.productVariantId,
            discount: 0,
            discountType: line.lineDiscount.discountType,
          },
        ],
        orderId: line?.orderId?.toString(),
      };

      updatePriceOrDiscount({
        workspaceId:
          selectedPrincipal.principalWorkspaceId ||
          currentChannel?.sellerWorkspaceId ||
          '',
        body,
      });
    },
    [currentChannel, selectedPrincipal, updatePriceOrDiscount]
  );

  const { getCart, totalOrderValue, schemeSavings, totalSkuCounts } =
    useGetCartData({
      sellerWorkspaceId:
        selectedPrincipal?.principalWorkspaceId ||
        currentChannel?.sellerWorkspaceId ||
        '',
      customerId:
        selectedPrincipal?.inviteId || currentChannel?.customerId || '',
    });

  React.useEffect(() => {
    if (updatePriceOrDiscountRes.isSuccess) {
      getCart();
    }
  }, [updatePriceOrDiscountRes]);

  React.useEffect(() => {
    getCart();
  }, [getCart]);

  React.useEffect(() => {
    if (totalSkuCounts) {
      setCheckouSkuCount(totalSkuCounts);
    }
  }, [totalSkuCounts]);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CART))}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onSearchClick={handleSearch}
      />
      <View
        style={[
          globalStyles.p12,
          globalStyles.borderRd12,
          globalStyles.mT16,
          globalStyles.mH16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {'References'}
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={globalStyles.hitSlopStyle}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {'View'}
            </Text>
          </TouchableOpacity>
        </View>
        <Divider
          style={[
            globalStyles.mV12,
            { backgroundColor: colors['lightTheme'].mistGray },
          ]}
        />
      </View>
      {isLoading ? (
        <ListShimmerLoader />
      ) : (
        <FlashList
          data={productList}
          renderItem={({ item, index }) => {
            return (
              <ProductsInfoCard
                item={item.product}
                key={index}
                lineData={item.lineDetail}
                type={ProductCardType.CART}
                onAddDiscount={onOpenDiscountModal}
                onRemoveDiscount={onRemoveDiscount}
                onOpenRemapModal={(lineData: POLineData) => {
                  cartScreenModalGroupRef?.current?.showRemapModal(lineData);
                }}
                remapType={
                  item.product?.productVariantId
                    ? RemapProductType.REPLACE
                    : RemapProductType.REMAP
                }
              />
            );
          }}
          keyExtractor={(item, index) => index?.toString()}
          onEndReachedThreshold={0.3}
          style={[{ marginBottom: 60 }]}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 16,
          }}
          estimatedItemSize={130}
          ListEmptyComponent={() => (
            <EmptyStateView headerText={Strings.EMPTY_CART.replace('X', '')} />
          )}
          ListHeaderComponent={() => (
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                globalStyles.pT12,
                globalStyles.pB10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >{`${productList.length
              .toString()
              .padStart(2, '0')} ${Strings.PRODUCTS.toUpperCase()}`}</Text>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
      {!!totalSkuCounts && (
        <ViewCart
          totalSkuCounts={totalSkuCounts}
          totalOrderValue={totalOrderValue}
          schemeSavings={schemeSavings}
          onPress={onCheckoutPress}
          buttonText={Strings.CHECK_OUT}
          disabled={!productList.length}
          topGradientStyles={globalStyles.posRelative}
          gradientStyles={[{ bottom: 4 + bottomInsets }]}
          eventType={TrackEventType.CLICKS_CHECKOUT_PRODUCTS}
        />
      )}
      <CartScreenModalGroup
        navigation={navigation}
        ref={cartScreenModalGroupRef}
        checkoutSkuCount={checkoutSkuCount}
      />
    </ScreenWrapper>
  );
};
