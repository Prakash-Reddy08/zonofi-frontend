import React from 'react';
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  dispatch,
  getActivePOOrderLines,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  OrderSourceFiles,
  POLineData,
  TrackEventType,
  updateIsDistributorFlow,
  updateSelectedPrincipal,
  useAppSelector,
  useUpdateDiscountAndPriceOrderMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  MediaReferencesComponent,
  CartScreenModalGroup,
  CartScreenModalGroupRefObject,
  CartStackNavProps,
  colors,
  EmptyStateView,
  globalStyles,
  ListShimmerLoader,
  mapPOLineToProductVariant,
  ProductCardType,
  RemapProductType,
  ScreenWrapper,
  Strings,
  Text,
  TopHeader,
  useGetCartData,
  ViewCart,
  ZONOAPPROUTES,
  ProductCard,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CartScreen: React.FC<CartStackNavProps<'CartScreen'>> = ({
  navigation,
  route,
}) => {
  const { isNewOrder } = route?.params || {};
  // api
  const [updatePriceOrDiscount, updatePriceOrDiscountRes] =
    useUpdateDiscountAndPriceOrderMutation();
  // Redux data
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const cartData: POLineData[] = useAppSelector(getActivePOOrderLines);
  const [checkoutSkuCount, setCheckouSkuCount] = React.useState(0);
  const workspaceId = useAppSelector(getWorkspaceId);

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

  const handleGoBack = () => {
    if (isNewOrder) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
      return true;
    } else {
      navigation.goBack();
      return true;
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => handleGoBack();
      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [isNewOrder])
  );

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

  const {
    getCart,
    totalOrderValue,
    schemeSavings,
    totalSkuCounts,
    orderSourceFiles,
  } = useGetCartData({
    sellerWorkspaceId:
      selectedPrincipal?.principalWorkspaceId ||
      currentChannel?.sellerWorkspaceId ||
      '',
    customerId: selectedPrincipal?.inviteId || currentChannel?.customerId || '',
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

  // modal handler
  const onOpenAddProductModal = () => {
    dispatch(
      updateSelectedPrincipal({
        customerName: currentChannel?.companyName || '',
        id: String(currentChannel?.id),
        inviteId: currentChannel?.customerId,
        principalWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
        spaceName: currentChannel?.companyName,
        workspaceId: String(currentChannel?.workspaceId),
        profilePic: currentChannel?.customerInfo?.profilePic,
        customerCode: currentChannel?.customerInfo?.customerCode,
      })
    );
    dispatch(updateIsDistributorFlow(true));
    setTimeout(() => {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
      });
    }, 200);
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CART))}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onAddIconClick={onOpenAddProductModal}
        onSearchClick={handleSearch}
      />
      {orderSourceFiles.length > 0 && (
        <MediaReferencesComponent
          sourceFiles={orderSourceFiles as OrderSourceFiles[]}
          onViewPress={() => {
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.MEDIA_REFERENCE_SCREEN);
          }}
          onItemPress={(item) => {
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.MEDIA_REFERENCE_SCREEN, {
              data: item,
            });
          }}
        />
      )}

      {isLoading ? (
        <ListShimmerLoader />
      ) : (
        <FlashList
          data={productList}
          renderItem={({ item, index }) => {
            return (
              <ProductCard
                key={item.product.productVariantId}
                item={item.product}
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
                hideActiveView
              />
            );
          }}
          keyExtractor={(item, index) => index?.toString()}
          onEndReachedThreshold={0.3}
          style={[{ marginBottom: 60 }]}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 16,
            paddingTop: orderSourceFiles.length > 0 ? 0 : 16,
          }}
          estimatedItemSize={130}
          ListEmptyComponent={() => (
            <EmptyStateView headerText={Strings.EMPTY_CART.replace('X', '')} />
          )}
          ListHeaderComponent={() => (
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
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
