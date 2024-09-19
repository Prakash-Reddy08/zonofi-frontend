import {
  ActivityIndicator,
  BackHandler,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  Divider,
  TopHeader,
  colors,
  globalStyles,
  EmptyStateView,
  SVGS,
  ListShimmerLoader,
  ACTUAL_HEIGHT,
  ProductsScreenFilterModal,
  AppliedFilters,
  CategoriesComponent,
  CustomerProductList,
  Strings,
  usePriceListSearch,
  CustomButton,
  usePagination,
  useGetProductsList,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { isEmpty, startCase } from 'lodash';
import { SellerActionStackNavProps } from '../../../navigation';
import {
  PriceProductListItem,
  clearProductId,
  dispatch,
  getAppliedFilters,
  getCategoriesList,
  getCurrentChannel,
  getPriceListSearchData,
  getSavedProductIds,
  getSearchKey,
  getWorkspaceId,
  store,
  updateCategoriesChipList,
  updatePriceListSearchData,
  updateProductId,
  useAppSelector,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const PriceListSearchScreen: React.FC<
  SellerActionStackNavProps<'PriceListSearchScreen'>
> = ({ navigation }) => {
  // const {
  //   channel,
  //   customerProductsList,
  //   productsFilterModalRef,
  //   config,
  //   pageNo,
  //   refreshing,
  //   searchKey,
  //   savedProductIds,
  //   onRefresh,
  //   handleEndReached,
  //   handlePresentModalPress,
  //   onItemPress,
  //   onBack,
  //   onButtonPress,
  //   addProductsToPriceListAPIResponse,
  // } = usePriceListSearch();

  const channel = getCurrentChannel(store.getState());
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const searchKey = useAppSelector(getSearchKey) ?? '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const categoryList = useAppSelector(getCategoriesList);
  const savedProductIds = useAppSelector(getSavedProductIds);
  const workspaceId = useAppSelector(getWorkspaceId);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const cfaIds =
    priceListSearchData?.priceList?.cfas?.map((item) => item.id) || [];

  const { getProducts, productsResponse } = useGetProductsList({
    searchKey,
    pageNo,
    resetPageNo,
    screen: 'product',
    orderCfaId: cfaIds,
  });

  const [addProductsToPriceListAPI, addProductsToPriceListAPIResponse] =
    usePriceListSearchMutation();
  const productsFilterModalRef = useRef<BottomSheetModal>(null);

  const [refreshing, setRefreshing] = useState(false);
  const [customerProductsList, setCustomerProductsList] = useState<
    PriceProductListItem[]
  >([]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getProducts();
    setTimeout(() => setRefreshing(false), 2000);
  }, [getProducts]);

  // Product List Updates
  useEffect(() => {
    if (productsResponse.isSuccess && productsResponse.data?.products) {
      const newProducts = productsResponse.data?.products?.map((product) => {
        const { name, productVariantId, PTR, price, cfas, sku, productId } =
          product;
        return {
          productId,
          name,
          productVariantId,
          ptr: Number((PTR ?? 0) / 100),
          pts: Number((price ?? 0) / 100),
          cfas: cfas || [],
          sku,
        };
      });

      if (searchKey.length > 2) {
        setCustomerProductsList(newProducts);
      } else if (!config.loading && !config.paginatedLoading) {
        setCustomerProductsList((prevData) =>
          pageNo === 1 ? newProducts : [...prevData, ...newProducts]
        );
      }
    }
  }, [productsResponse, config, searchKey]);

  // Reset page number when searchKey or filters change
  useEffect(() => resetPageNo(), [searchKey, appliedFilters]);

  // Paginate products on response
  useEffect(
    () => paginate(productsResponse, productsResponse.data?.products, () => {}),
    [productsResponse]
  );

  // Update categories list
  useEffect(() => {
    if (categoryList?.length === 0) {
      const tree = productsResponse?.data?.categoryTree || [];
      let allCategories = [
        { id: '', name: 'All', categoryCode: '', children: [] },
      ];

      tree.forEach((item) => {
        item.children?.forEach((child) => allCategories.push(child));
      });

      if (allCategories.length === 1) allCategories = [];
      dispatch(updateCategoriesChipList(allCategories));
    }
  }, [productsResponse]);

  // Handle back button press
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );
    return () => backHandler.remove();
  }, []);

  const onBackPress = () => {
    dispatch(clearProductId());
    if (isEmpty(priceListSearchData.products)) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
      return true;
    } else {
      navigation.canGoBack() && navigation.goBack();
      return true;
    }
  };

  // End reached handler for pagination
  const handleEndReached = () => {
    if (!isEmpty(productsResponse.data?.products)) nextPage();
  };

  // Handle modal press
  const handlePresentModalPress = useCallback(
    () => productsFilterModalRef.current?.present(),
    []
  );

  // Handle item press
  const onItemPress = (item: PriceProductListItem) =>
    dispatch(updateProductId(item?.productVariantId));

  // Handle back navigation
  const onBack = () => {
    dispatch(clearProductId());
    if (isEmpty(priceListSearchData.products)) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    } else {
      navigation.canGoBack() && navigation.goBack();
    }
  };

  // Handle button press for adding products to price list
  const onButtonPress = () => {
    const productVariantIds = savedProductIds.map((id) => id.toString());
    addProductsToPriceListAPI({
      customerId: channel?.customerId || '',
      sellerWorkspaceId: channel?.sellerWorkspaceId || workspaceId,
      productVariantIds,
    });
  };

  // Handle success response of adding products
  useEffect(() => {
    if (
      addProductsToPriceListAPIResponse.isSuccess &&
      !isEmpty(addProductsToPriceListAPIResponse.data?.products)
    ) {
      dispatch(
        updatePriceListSearchData(addProductsToPriceListAPIResponse.data)
      );
      navigation.canGoBack() && navigation.goBack();
    }
  }, [addProductsToPriceListAPIResponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.PRODUCT_CATALOGUE}
        onGoBack={onBack}
        subHeaderText={`Send Prices List/… /${channel.channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
        onFilterClick={handlePresentModalPress}
      />
      <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
        <AnimatedSearchBar
          placeholder={Strings.SEARCH}
          hideCancel
          showSearchIcon
          iconColor={colors['lightTheme'].secondaryBlack}
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[
            globalStyles.ttHovesMedium16,
            globalStyles.pH10,
            globalStyles.height40,
            globalStyles.pV0,
          ]}
          ICON_SIZE={16}
          autoFocus={false}
        />
      </View>
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
      <AppliedFilters
        openFilters={() => {
          handlePresentModalPress();
        }}
      />
      {config.loading && pageNo === 1 ? (
        <ListShimmerLoader
          paddingTop={10}
          height={ACTUAL_HEIGHT * 0.1}
          width={ACTUAL_WIDTH * 0.9}
        />
      ) : (
        <>
          <CategoriesComponent />
          <FlatList
            data={customerProductsList}
            keyExtractor={(item) => item.productVariantId.toString()}
            renderItem={({ item, index }) => (
              <CustomerProductList
                item={item}
                index={index}
                onItemPress={onItemPress}
              />
            )}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              config.paginatedLoading && searchKey === '' ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors['lightTheme'].secondaryBlack}
                  style={[globalStyles.mT5]}
                />
              ) : null
            }
            contentContainerStyle={[globalStyles.pB50]}
            ListEmptyComponent={() => (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.NO_PRODUCT}
              />
            )}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            onEndReachedThreshold={0.2}
            onEndReached={handleEndReached}
          />
        </>
      )}
      {savedProductIds.length > 0 && (
        <CustomButton
          countText={`${
            savedProductIds.length > 9
              ? savedProductIds.length
              : `0${savedProductIds.length}`
          } ${startCase(Strings.SELELCTED)}`}
          titleText={Strings.ADD_TO_PRICE}
          onButtonPress={onButtonPress}
          showLoader={addProductsToPriceListAPIResponse.isLoading}
        />
      )}
      <ProductsScreenFilterModal ref={productsFilterModalRef} />
    </View>
  );
};
