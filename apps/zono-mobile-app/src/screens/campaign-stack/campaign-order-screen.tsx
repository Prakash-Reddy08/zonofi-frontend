import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list/src';
import { getFormattedAmount } from '@zonofi/common';
import {
  getActivePoOrderFiles,
  getCurrentChannel,
  getWorkspaceId,
  ProductVariants,
  useAppSelector,
  useGetCampaignProductsMutation,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CampaignStackNavProps,
  colors,
  EmptyStateView,
  globalStyles,
  ListShimmerLoader,
  ProductSearchWithImageModal,
  ProductsInfoCard,
  ProductsScreenSearchFilterModal,
  SelectionTabs,
  Strings,
  SVGS,
  Text,
  TopHeader,
  useGetProductsList,
  usePagination,
  ViewCart,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { camelCase, isEmpty, startCase } from 'lodash';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CampaignOrderScreen: React.FC<
  CampaignStackNavProps<'CampaignOrderScreen'>
> = ({ navigation, route }) => {
  // Destructuring route params
  const { id: campaignId } = route?.params || {};
  // Ref
  const productSearchModalRef = React.useRef(null);
  const productSearchWithImageModalRef = React.useRef<BottomSheetModal>(null);

  // Rtk Query
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const [fetchCart] = useLazyGetCartQuery();
  // Redux state
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const cartData = useAppSelector(getActivePoOrderFiles);
  // Local State
  const [productList, setProductList] = React.useState<ProductVariants[]>([]);
  const [tabList, setTabList] = React.useState([
    {
      id: 0,
      title: Strings.RECOMMENDED,
      isSelected: true,
    },
    { id: 1, title: Strings.ALL_PRODUCTS, isSelected: false },
  ]);
  const [selectedTabId, setSelectedTabId] = React.useState(0);
  // hooks
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    customerId: currentChannel?.customerId,
  });
  const bottomInsets = useSafeAreaInsets().bottom;

  // data manipulation
  const totalSkuCounts = cartData?.reduce(
    (curSku, poFile) => curSku + (poFile.skuCount || 0),
    0
  );
  const totalOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );
  const cartSchemeSavings = React.useMemo(() => {
    let tempSchemeSavings = 0;
    cartData
      ?.flatMap((data) => data.lines)
      .map(
        (i) =>
          (tempSchemeSavings +=
            Number(i?.linePrice || 0) - Number(i?.discountedLinePrice || 0))
      );
    return tempSchemeSavings;
  }, [cartData]);

  const subHeaderText = React.useMemo(
    () =>
      `for ${
        currentChannel?.channelName ||
        currentChannel?.customerInfo?.name ||
        '....'
      }`,
    [currentChannel]
  );

  // Header Selection Tab Handler
  const onTabPress = (item: { id: number }) => {
    setSelectedTabId(item.id);
    const updatedOptions = tabList.map((option) =>
      option.id === item.id
        ? { ...option, isSelected: true }
        : { ...option, isSelected: false }
    );
    setTabList(updatedOptions);
  };

  // Navigation Handlers
  const handleGoBack = React.useCallback(
    () => navigation.canGoBack() && navigation.goBack(),
    [navigation]
  );
  const handleSearch = React.useCallback(
    () => productSearchModalRef.current?.present(),
    []
  );
  const navigateToCart = React.useCallback(() => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  }, []);

  // other handlers
  const handleEndReached = () => {
    if (
      selectedTabId
        ? !isEmpty(productsResponse.data?.products)
        : !isEmpty(campaignProductsResponse?.data?.data?.products)
    )
      nextPage();
  };
  const handleImageSearch = React.useCallback(() => {
    productSearchWithImageModalRef?.current?.present();
  }, []);

  // effects
  React.useEffect(() => {
    paginate(
      selectedTabId ? productsResponse : campaignProductsResponse,
      selectedTabId
        ? productsResponse.data?.products
        : campaignProductsResponse?.data?.data?.products,
      () => {}
    );
  }, [selectedTabId, productsResponse, campaignProductsResponse]);

  React.useEffect(() => {
    resetPageNo();
  }, [selectedTabId]);

  React.useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      (productsResponse?.data?.products ||
        campaignProductsResponse?.data?.data?.products)
    ) {
      const products = selectedTabId
        ? productsResponse?.data?.products || []
        : campaignProductsResponse?.data?.data?.products.map(
            (item) => item.productVariants?.[0]
          ) || [];
      if (pageNo === 1) {
        setProductList(products ?? []);
      } else {
        setProductList((prevData) => [...prevData, ...(products ?? [])]);
      }
    }
  }, [selectedTabId, campaignProductsResponse, productsResponse, config]);

  React.useEffect(() => {
    if (campaignId && selectedTabId === 0) {
      fetchCampaignProduct({
        campaignId,
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
      });
    }
  }, [pageNo, campaignId, selectedTabId]);
  // fetch cart info
  React.useEffect(() => {
    fetchCart({
      workspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
      params: {
        sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
        customerId: currentChannel?.customerId || '',
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
  }, []);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CREATE_ORDER))}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onCartClick={navigateToCart}
        onSearchClick={handleSearch}
        onImageSearchClick={handleImageSearch}
      />
      <SelectionTabs
        selectionTabs={tabList}
        onSelectedTabPress={onTabPress}
        tabStyle={globalStyles.flex1}
        textStyle={globalStyles.textAlignCenter}
      />
      {config.loading ? (
        <ListShimmerLoader />
      ) : (
        <FlashList
          data={productList}
          renderItem={({ item, index }) => {
            return <ProductsInfoCard item={item} key={index} />;
          }}
          keyExtractor={(item) => item.id?.toString()}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.3}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 16,
          }}
          estimatedItemSize={130}
          ListEmptyComponent={() => (
            <EmptyStateView
              headerText={Strings.NO_PRODUCT}
              icon={<SVGS.NoProduct />}
            />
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
              ?.toString()
              .padStart(2, '0')} ${Strings.PRODUCTS.toUpperCase()}`}</Text>
          )}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            config.paginatedLoading && pageNo !== 1 ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].secondaryBlack}
              />
            ) : null
          }
        />
      )}
      {!!totalSkuCounts && (
        <ViewCart
          totalSkuCounts={totalSkuCounts}
          totalOrderValue={totalOrderValue.toFixed(2)}
          schemeSavings={getFormattedAmount(cartSchemeSavings) ?? '0'}
          onPress={navigateToCart}
          disabled={totalSkuCounts === 0}
          buttonText={Strings.VIEW_CART}
          gradientColors={Object.values(
            colors['lightTheme'].shadowGreenGradient
          )}
          topGradientStyles={{ position: 'relative' }}
          gradientStyles={[{ bottom: 4 + bottomInsets }]}
        />
      )}
      <ProductsScreenSearchFilterModal
        ref={productSearchModalRef}
        navigation={navigation}
        isShowInitialData={true}
      />
      <ProductSearchWithImageModal
        ref={productSearchWithImageModalRef}
        onCloseHandler={handleSearch}
      />
    </View>
  );
};
