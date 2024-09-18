import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
import { usePagination, useGetProductsList } from '@zonofi/zono-app';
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
  updateCategoriesChipList,
  updatePriceListSearchData,
  updateProductId,
  useAppSelector,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isUndefined } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';

export const usePriceListSearch = () => {
  const navigation = useNavigation();
  const channel = useAppSelector(getCurrentChannel);
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const searchKey = useAppSelector(getSearchKey) ?? '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const CategoryList = useAppSelector(getCategoriesList);
  const savedProductIds = useAppSelector(getSavedProductIds);
  const workspaceId = useAppSelector(getWorkspaceId);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const cfaIds =
    priceListSearchData?.priceList?.cfas?.map((item: { id: any }) => item.id) ||
    [];

  const { getProducts, productsResponse } = useGetProductsList({
    searchKey: searchKey,
    pageNo: pageNo,
    resetPageNo: resetPageNo,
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
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [getProducts]);

  useEffect(() => {
    if (productsResponse.isSuccess && productsResponse.data?.products) {
      const newProducts = productsResponse.data?.products?.map((product) => {
        const { name, productVariantId, PTR, price, cfas, sku, productId } =
          product;
        return {
          productId: productId,
          name: name,
          productVariantId: productVariantId,
          ptr: Number((PTR ?? 0) / 100),
          pts: Number((price ?? 0) / 100),
          cfas: cfas || [],
          sku: sku,
        };
      });

      if (searchKey?.length > 2) {
        setCustomerProductsList(newProducts);
      } else if (!config.loading && !config.paginatedLoading) {
        setCustomerProductsList((prevData) => {
          return pageNo === 1 ? newProducts : [...prevData, ...newProducts];
        });
      }
    }
  }, [productsResponse, config, searchKey]);

  useEffect(() => {
    resetPageNo();
  }, [searchKey, appliedFilters]);

  useEffect(() => {
    paginate(productsResponse, productsResponse.data?.products, () => {});
  }, [productsResponse]);

  useEffect(() => {
    if (CategoryList?.length === 0) {
      const tree =
        !isUndefined(productsResponse?.data?.categoryTree) &&
        productsResponse?.data?.categoryTree?.length > 0
          ? productsResponse?.data?.categoryTree
          : [];
      let allCategories = [
        { id: '', name: 'All', categoryCode: '', children: [] },
      ];

      tree?.map((i) => {
        if (i?.children?.length > 0) {
          i?.children?.map((i) => allCategories.push(i));
        }
      });

      if (allCategories?.length === 1) {
        allCategories = [];
      }

      dispatch(updateCategoriesChipList(allCategories));
    }
  }, [productsResponse]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );
    return () => {
      backHandler.remove();
    };
  }, []);

  const onBackPress = () => {
    dispatch(clearProductId());

    if (navigation.canGoBack()) {
      navigation.goBack();
      return true;
    }
    return false;
  };

  const handleEndReached = () => {
    if (!isEmpty(productsResponse.data?.products)) {
      nextPage();
    }
  };

  const handlePresentModalPress = useCallback(() => {
    productsFilterModalRef.current?.present();
  }, []);

  const onItemPress = (item: PriceProductListItem) => {
    dispatch(updateProductId(item?.productVariantId));
  };

  const onBack = () => {
    dispatch(clearProductId());
    navigation.canGoBack() && navigation.goBack();
  };

  const onButtonPress = () => {
    const productVariantIds = savedProductIds.map((id) => id.toString());
    addProductsToPriceListAPI({
      customerId: channel?.customerId || '',
      sellerWorkspaceId: channel?.sellerWorkspaceId || workspaceId,
      productVariantIds: productVariantIds,
    });
  };

  useEffect(() => {
    if (
      addProductsToPriceListAPIResponse.isSuccess &&
      !isEmpty(addProductsToPriceListAPIResponse.data?.products)
    ) {
      dispatch(
        updatePriceListSearchData(addProductsToPriceListAPIResponse.data)
      );
      navigation.goBack();
    }
  }, [addProductsToPriceListAPIResponse]);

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
    onBack,
    onButtonPress,
    addProductsToPriceListAPIResponse,
  };
};
