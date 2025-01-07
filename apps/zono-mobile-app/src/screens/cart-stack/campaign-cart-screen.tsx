import { FlashList } from '@shopify/flash-list/src';
import { getFormattedAmount } from '@zonofi/common';
import {
  getActiveManualPOOrderLines,
  getActivePOOrderLines,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  POLineData,
  useAppSelector,
  useLazyGetCartQuery,
  useUpdateDiscountAndPriceOrderMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CartScreenModalGroup,
  CartScreenModalGroupRefObject,
  CartStackNavProps,
  colors,
  EmptyStateView,
  globalStyles,
  ListShimmerLoader,
  mapPOLineToProductVariant,
  ProductCardType,
  ProductsInfoCard,
  Strings,
  Text,
  TopHeader,
  ViewCart,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CampaignCartScreen: React.FC<
  CartStackNavProps<'CampaignCartScreen'>
> = ({ navigation }) => {
  // api
  const [updatePriceOrDiscount, updatePriceOrDiscountRes] =
    useUpdateDiscountAndPriceOrderMutation();
  const [fetchCart] = useLazyGetCartQuery();
  // Redux data
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const activeOrderLines: POLineData[] = useAppSelector(getActivePOOrderLines);
  const [checkoutSkuCount, setCheckouSkuCount] = React.useState(0);

  const productList = React.useMemo(
    () =>
      activeOrderLines.map((line) => ({
        product: mapPOLineToProductVariant(line),
        lineDetail: line,
      })),
    [activeOrderLines]
  );

  // Ref
  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);
  // hooks
  const bottomInsets = useSafeAreaInsets().bottom;
  // data manipulation
  const isLoading = false;
  const totalOrderValue = activeOrderLines?.reduce(
    (totalTax, currentPO) =>
      totalTax + Number(currentPO?.linePriceWithTax ?? 0),
    0
  );

  const cartSchemeSavings = React.useMemo(
    () =>
      activeOrderLines?.reduce(
        (tempSchemeSavings, i) =>
          tempSchemeSavings +
          Number(i?.linePrice || 0) -
          Number(i?.discountedLinePrice || 0),
        0
      ) || 0,
    [activeOrderLines]
  );

  const subHeaderText = React.useMemo(
    () => selectedPrincipal?.customerName || currentChannel?.customerName,
    [currentChannel, selectedPrincipal]
  );

  // handler
  const navigateToCart = () => {};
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

  React.useEffect(() => {
    if (updatePriceOrDiscountRes.isSuccess) {
      fetchCart({
        workspaceId:
          selectedPrincipal?.principalWorkspaceId ||
          currentChannel?.sellerWorkspaceId ||
          '',
        params: {
          sellerWorkspaceId:
            selectedPrincipal?.principalWorkspaceId ||
            currentChannel?.sellerWorkspaceId ||
            '',
          customerId:
            selectedPrincipal?.inviteId || currentChannel?.customerId || '',
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  }, [updatePriceOrDiscountRes]);

  React.useEffect(() => {
    if (productList?.length) {
      setCheckouSkuCount(productList.length);
    }
  }, [productList?.length]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CART))}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onCartClick={navigateToCart}
        onSearchClick={handleSearch}
      />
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
      {!!productList?.length && (
        <ViewCart
          totalSkuCounts={productList.length || 0}
          totalOrderValue={totalOrderValue.toFixed(2)}
          schemeSavings={getFormattedAmount(cartSchemeSavings || 0)}
          onPress={onCheckoutPress}
          buttonText={Strings.CHECK_OUT}
          disabled={!productList.length}
          gradientColors={Object.values(
            colors['lightTheme'].shadowGreenGradient
          )}
          topGradientStyles={{ position: 'relative' }}
          gradientStyles={[{ bottom: 4 + bottomInsets }]}
        />
      )}
      <CartScreenModalGroup
        isFromCampaign={true}
        navigation={navigation}
        enableOrderDetailsCheckOutModal={false}
        ref={cartScreenModalGroupRef}
        checkoutSkuCount={checkoutSkuCount}
      />
    </View>
  );
};
