import { useCallback, useEffect, useRef, useState } from 'react';
import { usePagination, useGetProductsList } from '@zonofi/zono-app';
import {
  Cfa,
  clearProductId,
  dispatch,
  getAppliedFilters,
  getCategoriesList,
  getCurrentChannel,
  getPriceListSearchData,
  getSavedProductIds,
  getSearchKey,
  updateCategoriesChipList,
  updateProductId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isUndefined } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';

export interface PriceProductListItem {
  productId: number;
  productVariantId: number;
  name: string;
  ptr: number;
  pts: number;
  cfas: Cfa[];
  sku: string;
}

export const usePriceListSearch = () => {
  const navigation = useNavigation();
  const channel = useAppSelector(getCurrentChannel);
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const searchKey = useAppSelector(getSearchKey) ?? '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const CategoryList = useAppSelector(getCategoriesList);
  const savedProductIds = useAppSelector(getSavedProductIds);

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

  const handleEndReached = () => {
    if (!isEmpty(productsResponse.data?.products)) {
      nextPage();
    }
  };

  const handlePresentModalPress = useCallback(() => {
    productsFilterModalRef.current?.present();
  }, []);

  const onItemPress = (item: PriceProductListItem) => {
    dispatch(updateProductId(item?.productId));
  };

  const onBack = () => {
    dispatch(clearProductId());
    navigation.canGoBack() && navigation.goBack();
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
    onBack,
  };
};
