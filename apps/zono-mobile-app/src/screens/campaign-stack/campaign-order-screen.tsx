import { FlashList } from '@shopify/flash-list/src';
import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ProductVariant,
  ProductVariants,
  useAppSelector,
  useGetCampaignProductsMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CampaignStackNavProps,
  colors,
  EmptyStateView,
  globalStyles,
  ListShimmerLoader,
  ProductsInfoCard,
  SelectionTabs,
  Strings,
  SVGS,
  Text,
  TopHeader,
  useGetProductsList,
  usePagination,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { camelCase, isEmpty, startCase } from 'lodash';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';

export const CampaignOrderScreen: React.FC<
  CampaignStackNavProps<'CampaignOrderScreen'>
> = ({ navigation, route }) => {
  // Destructuring route params
  const { id: campaignId = '12480f81-6cde-43bc-bd6c-f4bd2834d7ab' } =
    route?.params || {};

  const [headerSelectionTab, setHeaderOptions] = React.useState([
    {
      id: 0,
      title: Strings.RECOMMEND,
      isSelected: true,
    },
    { id: 1, title: Strings.ALL_PRODUCTS, isSelected: false },
  ]);
  const [selectedHeaderOptionId, setSelectedHeaderOptionId] = React.useState(0);

  // Header Selection Tab Handler
  const onHeaderSelectionTabPress = (item: { id: number }) => {
    setSelectedHeaderOptionId(item.id);
    const updatedOptions = headerSelectionTab.map((option) =>
      option.id === item.id
        ? { ...option, isSelected: true }
        : { ...option, isSelected: false }
    );
    setHeaderOptions(updatedOptions);
  };

  // Navigation Handlers
  const handleGoBack = () => navigation.canGoBack() && navigation.goBack();

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const currentChannel = useAppSelector(getCurrentChannel);
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [productList, setProductList] = React.useState<ProductVariants[]>([]);

  const subHeaderText = React.useMemo(
    () =>
      `for ${
        currentChannel?.customerName ||
        currentChannel?.customerInfo?.name ||
        '....'
      }`,
    [currentChannel]
  );
  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

  const isLoading = React.useMemo(() => {
    const response = selectedHeaderOptionId
      ? productsResponse
      : campaignProductsResponse;

    return response.isUninitialized || response.isLoading || response.isSuccess;
  }, [selectedHeaderOptionId, campaignProductsResponse, productsResponse]);
  // console.log('productList => ', productList);
  const handleEndReached = () => {
    console.log('handleEndReached ', selectedHeaderOptionId);
    if (
      selectedHeaderOptionId
        ? !isEmpty(productsResponse.data?.products)
        : !isEmpty(campaignProductsResponse?.data?.data?.products)
    )
      nextPage();
  };

  React.useEffect(() => {
    paginate(
      selectedHeaderOptionId ? productsResponse : campaignProductsResponse,
      selectedHeaderOptionId
        ? productsResponse.data?.products
        : campaignProductsResponse?.data?.data?.products,
      () => {}
    );
  }, [selectedHeaderOptionId, productsResponse, campaignProductsResponse]);

  React.useEffect(() => {
    resetPageNo();
  }, [selectedHeaderOptionId]);

  React.useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      (productsResponse?.data?.products ||
        campaignProductsResponse?.data?.data?.products)
    ) {
      const products = selectedHeaderOptionId
        ? productsResponse?.data?.products || []
        : campaignProductsResponse?.data?.data?.products.map(
            (item) => item.productVariants?.[0]
          ) || [];
      console.log('modified => ', products.length);
      console.log('pageNo => ', pageNo);
      console.log('unModified  =>', productsResponse?.data?.products?.length);
      if (pageNo === 1) {
        setProductList(products ?? []);
      } else {
        setProductList((prevData) => [...prevData, ...(products ?? [])]);
      }
    }
  }, [
    selectedHeaderOptionId,
    campaignProductsResponse,
    productsResponse,
    config,
  ]);

  React.useEffect(() => {
    // console.log('campaignId => ', campaignId);
    if (campaignId && selectedHeaderOptionId === 0) {
      fetchCampaignProduct({
        campaignId,
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        sellerWorkspaceId:
          '09650635-c7d6-4a3c-af9b-4187449fb16e' ||
          selectedPrincipal?.principalWorkspaceId ||
          workspaceId,
      });
    }
  }, [campaignId, selectedHeaderOptionId]);

  const navigateToCart = React.useCallback(() => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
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
      />
      <SelectionTabs
        selectionTabs={headerSelectionTab}
        onSelectedTabPress={onHeaderSelectionTabPress}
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
            >{`${productList.length} ${Strings.PRODUCTS.toUpperCase()}`}</Text>
          )}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            config.paginatedLoading ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].secondaryBlack}
              />
            ) : null
          }
        />
      )}
    </View>
  );
};
