import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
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
  updateProductId,
  useAppSelector,
  useGetLoggedInUserType,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import { useGetProductsList } from '../get-products-list';
import { usePagination } from '../../helpers';
import { ZONOAPPROUTES } from '../../constants';
import { useGetIsUserPermitted } from '../get-is-user-permitted';

export const usePriceListSearch = () => {
  const navigation = useNavigation();
  const channel = getCurrentChannel(store.getState());
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const searchKey = useAppSelector(getSearchKey) ?? '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const categoryList = useAppSelector(getCategoriesList);
  const savedProductIds = useAppSelector(getSavedProductIds);
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUser = useGetLoggedInUserType();
  const isProductEditable =
    useGetIsUserPermitted(['product_write']) && loggedInUser !== 'distributor';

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
          productVariantId: Number(productVariantId),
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
      addProductsToPriceListAPIResponse.data?.products
    ) {
      navigation.canGoBack() && navigation.goBack();
    }
  }, [addProductsToPriceListAPIResponse]);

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
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
      return true;
    } else {
      navigation.canGoBack() && navigation.goBack();
      return true;
    }
  };

  // Handle back navigation
  const onBack = () => {
    dispatch(clearProductId());
    if (isEmpty(priceListSearchData.products)) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    } else {
      navigation.canGoBack() && navigation.goBack();
    }
  };

  return {
    channel,
    customerProductsList,
    productsFilterModalRef,
    config,
    pageNo,
    refreshing,
    searchKey,
    savedProductIds,
    onRefresh,
    handleEndReached,
    handlePresentModalPress,
    onItemPress,
    onButtonPress,
    addProductsToPriceListAPIResponse,
    onBackPress: onBack,
    isProductEditable,
  };
};
