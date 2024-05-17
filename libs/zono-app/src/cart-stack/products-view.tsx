import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  Animated as RNAnimated,
} from 'react-native';
import { EmptyStateView } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { Strings, ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  Categories,
  CategoryItem,
  CategoryObj,
  ProductVariants,
  clearAppliedFilter,
  dispatch,
  getActivePoOrderFiles,
  getSelectedChipCategory,
  getSelectedPrincipalAccount,
  getSubCategoryChipList,
  getUserData,
  store,
  updateCategoriesChipList,
  updateSelectedChipCategory,
  updateSubCategoriesChipList,
  useAppSelector,
  useGetCategoriesMutation,
  useGetCfaProductsListMutation,
  useGetProductsList,
  useGetProductsListMutation,
  useLazyCollectionListQuery,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { colors, fonts, globalStyles } from '../styles';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { StatusBar } from 'react-native';
import { ImportSourceEnum, InviteUserType } from '../types';
import { ViewCart } from '../common/bottom-view-cart-card';

interface ProductsViewProps {
  navigation: any;
  headerTransparentOnScroll?: RNAnimated.Value;
  absoluteHeaderHeight?: number;
}

const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);
export const ProductsView: React.FC<ProductsViewProps> = ({
  navigation,
  headerTransparentOnScroll,
  absoluteHeaderHeight,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getCartList();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchProductsByTeamMember, productsByTeamMemberResponse] =
    useGetCfaProductsListMutation();

  const [fetchCart] = useLazyListCartQuery();
  const [collectionList] = useLazyCollectionListQuery();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const isSalesRoleEnabled =
    getUserData(store.getState()).inviteUserType === InviteUserType.SALES;
  const cartData = useAppSelector(getActivePoOrderFiles)?.filter(
    (file) => file.importSource === ImportSourceEnum.MANUAL
  );
  const [getCategories, categoriesResponse] = useGetCategoriesMutation();

  const selectedCategory = useAppSelector(getSelectedChipCategory);

  const subCategoriesList = useAppSelector(getSubCategoryChipList);

  const userDetails = useAppSelector(getUserData);

  const [getCategoryByCode, getCategoryByCodeResponse] =
    useGetCategoriesMutation();

  const totalManualSkuCounts = cartData?.reduce(
    (totalSKU, currentPO) => totalSKU + (currentPO?.totalItemsCount ?? 0),
    0
  );

  const totalManualOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );
  const FetchProducts = isSalesRoleEnabled
    ? fetchProductsByTeamMember
    : fetchProducts;
  const FetchProductsResponse = isSalesRoleEnabled
    ? productsByTeamMemberResponse
    : fetchProductsResponse;

  const { productsData } = useGetProductsList({
    fetchProducts: FetchProducts,
    fetchProductsResponse: FetchProductsResponse,
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

  const navigateToCart = () => {
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const returnChildernData = (categoriesList: Categories[]) => {
    let categoriesObjData: CategoryItem = {};
    categoriesResponse?.data?.categories.forEach((item) => {
      categoriesObjData = {
        ...categoriesObjData,
        [item?.id]: {
          id: item?.id,
          categoryName: item?.translations[0]?.name,
          categoryCode: item?.translations[0]?.categoryCode,
        },
      };
    });
    const children = categoriesList?.[0]?.children?.map((item) => {
      const selected = categoriesResponse?.data?.categories?.find(
        (x) => x?.id === item?.id
      );
      return {
        id: item?.id,
        categoryName: categoriesObjData[item?.id]?.categoryName,
        categoryCode: categoriesObjData[item?.id]?.categoryCode,
        childrenData: selected?.children?.map((x) => categoriesObjData[x?.id]),
        parentData: null,
      };
    });

    dispatch(
      updateSubCategoriesChipList(
        selectedCategory?.categoryName === 'All'
          ? []
          : [
              ...subCategoriesList,
              {
                ...selectedCategory,
                childrenData: children,
              },
            ]
      )
    );
  };

  React.useEffect(() => {
    getCategories({
      workspaceId: isSalesRoleEnabled
        ? userDetails?.workspaceId
        : selectedPrincipal?.principalWorkspaceId ?? '',
      sellerWorkspaceId: isSalesRoleEnabled
        ? userDetails?.workspaceId
        : selectedPrincipal?.principalWorkspaceId ?? '',
      toplevelOnly: false,
      includeProductCount: true,
    });
  }, []);

  React.useEffect(() => {
    if (
      selectedCategory?.childrenData &&
      selectedCategory?.childrenData?.length > 0 &&
      subCategoriesList?.[subCategoriesList?.length - 1]?.id !==
        selectedCategory?.id
    ) {
      getCategoryByCode({
        workspaceId: isSalesRoleEnabled
          ? userDetails?.workspaceId
          : selectedPrincipal?.principalWorkspaceId ?? '',
        sellerWorkspaceId: isSalesRoleEnabled
          ? userDetails?.workspaceId
          : selectedPrincipal?.principalWorkspaceId ?? '',
        toplevelOnly: false,
        includeProductCount: true,
        categoryCode: selectedCategory?.categoryCode,
      });
    }
  }, [selectedCategory]);

  React.useEffect(() => {
    if (
      getCategoryByCodeResponse?.data &&
      getCategoryByCodeResponse?.isSuccess &&
      !_.isEmpty(getCategoryByCodeResponse?.data?.categories)
    ) {
      returnChildernData(getCategoryByCodeResponse?.data?.categories);
    }
  }, [getCategoryByCodeResponse]);

  React.useEffect(() => {
    if (
      categoriesResponse?.data &&
      categoriesResponse?.isSuccess &&
      !_.isEmpty(categoriesResponse?.data?.categories)
    ) {
      let categoriesObjData: CategoryItem = {};
      categoriesResponse?.data?.categories.forEach((item) => {
        categoriesObjData = {
          ...categoriesObjData,
          [item?.id]: {
            id: item?.id,
            categoryName: item?.translations[0]?.name,
            categoryCode: item?.translations[0]?.categoryCode,
          },
        };
      });
      const categoriesRoots = categoriesResponse?.data?.categories.map(
        (item) => ({
          id: item?.id,
          categoryName: item?.translations[0]?.name,
          categoryCode: item?.translations[0]?.categoryCode,
          childrenData: item?.children?.map((x) => categoriesObjData[x?.id]),
          parentData: categoriesObjData[item?.parent?.id] ?? null,
        })
      );
      const rootCategories: CategoryObj[] = categoriesRoots?.filter(
        (x) => x?.parentData === null
      );
      dispatch(
        updateCategoriesChipList([
          {
            id: 0,
            categoryName: 'All',
            categoryCode: '',
            childrenData: [],
            parentData: null,
          },
          ...rootCategories,
        ])
      );
    }
  }, [categoriesResponse]);

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipal?.inviteId) &&
      !_.isEmpty(selectedPrincipal?.inviteId)
    ) {
      fetchCart({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  useEffect(() => {
    collectionList({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
    });
  }, []);

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (!_.isEmpty(FetchProductsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      FetchProductsResponse?.data
    ) {
      if (pageNo === 1) {
        setProductsList(productsData);
      } else {
        setProductsList((prevData) => [...prevData, ...productsData]);
      }
    }
  }, [productsData]);

  useEffect(() => {
    paginate(
      FetchProductsResponse,
      FetchProductsResponse?.data?.products,
      () => {}
    );
  }, [FetchProductsResponse]);

  const renderItem = React.useCallback(
    ({ item, index }) => (
      <ProductsInfoCard
        onPress={(id) => {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
            params: { id: id },
          });
        }}
        item={item}
        index={index}
      />
    ),
    []
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateCategoriesChipList([]));
        dispatch(updateSubCategoriesChipList([]));
        dispatch(
          updateSelectedChipCategory({
            id: 0,
            categoryName: 'All',
            categoryCode: '',
            childrenData: [],
            parentData: null,
          })
        );
      };
    }, [])
  );

  return config.loading ? (
    <ActivityIndicator size={'large'} style={{ flex: 1 }} />
  ) : (
    <>
      <StatusBar translucent backgroundColor={'transparent'} />

      <AnimatedFlashList
        data={productsList}
        onScroll={RNAnimated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: headerTransparentOnScroll,
                },
              },
            },
          ],
          {
            useNativeDriver: true,
          }
        )}
        estimatedItemSize={180}
        contentContainerStyle={{
          paddingHorizontal: 14,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 0,
          paddingBottom: globalStyles.pB100.paddingBottom,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.0001}
        ListFooterComponent={
          config.paginatedLoading && <ActivityIndicator size={'large'} />
        }
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={"Sorry! We coundn't find any product"}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      {totalManualSkuCounts > 0 && (
        <ViewCart
          totalSkuCounts={totalManualSkuCounts}
          totalOrderValue={totalManualOrderValue}
          onPress={navigateToCart}
          disabled={totalManualSkuCounts === 0}
          buttonText={Strings.ADD_TO_CART}
          gradientColors={Object.values(
            colors['lightTheme'].shadowGreenGradient
          )}
        />
      )}
    </>
  );
};
