import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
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
  usePagination,
  EmptyStateView,
  SVGS,
  ListShimmerLoader,
  ACTUAL_HEIGHT,
  ProductsScreenFilterModal,
  AppliedFilters,
  CategoriesComponent,
  CustomerProductList,
  Strings,
} from '@zonofi/zono-app';
import {
  Cfa,
  ListInputItemOptions,
  dispatch,
  getAppliedFilters,
  getCurrentChannel,
  getPriceListSearchData,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  updateProductId,
  useAppSelector,
  useGetCfaProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from '../../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export interface PriceListItem {
  productId: number;
  productVariantId: number;
  name: string;
  ptr: number;
  pts: number;
  cfas: Cfa[];
  sku: string;
}

export const PriceListSearchScreen: React.FC<
  SellerActionStackNavProps<'PriceListSearchScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const searchKey = useAppSelector(getSearchKey) ?? '';
  const appliedFilters = useAppSelector(getAppliedFilters);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const productsFilterModalRef = useRef<BottomSheetModal>(null);

  const [customerProductsAPI, customerProductsAPIResponse] =
    useGetCfaProductsListMutation();
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);

  const [refreshing, setRefreshing] = useState(false);
  const [customerProductsList, setCustomerProductsList] = useState<
    PriceListItem[]
  >([]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  useEffect(() => {
    if (searchKey?.length > 2) {
      productSearchApiCall();
    } else {
      productListApiCall();
    }
  }, [pageNo, searchKey, appliedFilters]);

  const productListApiCall = () => {
    customerProductsAPI({
      workspaceId: channel.sellerWorkspaceId || workspaceId,
      params: { pageNo: pageNo, pageSize: 20 },
      body: {
        customerId: channel?.customerId,
        sortDirection: 'DESC',
        cfaIds:
          priceListSearchData?.priceList?.cfas?.map(
            (item: { id: any }) => item.id
          ) || [],
        categoryCodes: getSelectedIds(ListInputItemOptions.categories),
        includeCfas: true,
        includeDivisions: true,
        includeFacets: true,
        includeCategoryCodesList: true,
      },
      dispatchFilter:
        getSelectedIds(ListInputItemOptions.categories).length === 0,
    });
  };

  const productSearchApiCall = () => {
    customerProductsAPI({
      workspaceId: channel.sellerWorkspaceId || workspaceId,
      body: { searchKey },
      params: {
        pageNo: 1,
      },
    });
  };

  useEffect(() => {
    if (
      customerProductsAPIResponse.isSuccess &&
      customerProductsAPIResponse.data
    ) {
      const newProducts = customerProductsAPIResponse.data.products.map(
        (product) => {
          const { name, productVariantId, PTR, price, cfas, sku, productId } =
            product.productVariants[0];
          return {
            productId: productId,
            name: name,
            productVariantId: productVariantId,
            ptr: Number((PTR ?? 0) / 100),
            pts: Number((price ?? 0) / 100),
            cfas: cfas || [],
            sku: sku,
          };
        }
      );

      if (searchKey?.length > 2) {
        setCustomerProductsList(newProducts);
      } else if (!config.loading && !config.paginatedLoading) {
        setCustomerProductsList((prevData) => {
          if (pageNo === 1) {
            return newProducts;
          } else {
            return [...prevData, ...newProducts];
          }
        });
      }
    }
  }, [customerProductsAPIResponse, config, searchKey, appliedFilters]);

  useEffect(() => {
    resetPageNo();
  }, [searchKey, appliedFilters]);

  useEffect(() => {
    paginate(
      customerProductsAPIResponse,
      customerProductsAPIResponse?.data?.products,
      () => {}
    );
  }, [customerProductsAPIResponse]);

  const handleEndReached = () => {
    if (!isEmpty(customerProductsAPIResponse?.data?.products)) {
      nextPage();
    }
  };

  const handlePresentModalPress = useCallback(() => {
    productsFilterModalRef.current?.present();
  }, []);

  const onItemPress = (item: PriceListItem) => {
    dispatch(updateProductId(item.productId));
  };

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
        onGoBack={navigation.canGoBack() && navigation.goBack}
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
            keyExtractor={(item) => item.productId.toString()}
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
      <ProductsScreenFilterModal ref={productsFilterModalRef} />
    </View>
  );
};
