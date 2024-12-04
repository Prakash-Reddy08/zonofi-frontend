import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import {
  dispatch,
  showToast,
  getWorkspace,
  ErrorVariants,
  useAppSelector,
  getBuyerSelectedIds,
  updatedBuyerSelectedIds,
  ProductVariantStateData,
  updateProductForCampiagn,
  getHasFetchedEmptyProducts,
  updateHasFetchedEmptyProducts,
  useLazyGetProductsByBuyerQuery,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import { isEmpty, upperCase } from 'lodash';
import { usePagination } from '../../helpers';
import { useGetProductsList } from '../../hooks';
import { colors, globalStyles } from '../../styles';
import { EmptyStateView, Text } from '../../common';
import LinearGradient from 'react-native-linear-gradient';
import { ProductListItem } from './product-list-item-component';
import { transformProducts } from './transform-product-response';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { transformNewProductVariants } from './transform-new-product-variants';
import { useFocusEffect } from '@react-navigation/native';

interface SelectProductListComponentProps {
  productVariantsData: ProductVariantStateData[];
  setProductVariantsData: React.Dispatch<
    React.SetStateAction<ProductVariantStateData[]>
  >;
}

export const SelectProductListComponent: React.FC<
  SelectProductListComponentProps
> = ({ productVariantsData, setProductVariantsData }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);

  const [getProductsByBuyerApi, getProductsByBuyerApiResponse] =
    useLazyGetProductsByBuyerQuery();
  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const { getProducts, productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

  const allSelectedProductIds = useAppSelector(getBuyerSelectedIds);
  const workspace = useAppSelector(getWorkspace) ?? {};
  const hasFetchedEmptyProducts = useAppSelector(getHasFetchedEmptyProducts);
  const { principal } = workspace ?? [];

  // Reset pagination and selected IDs on mount/unmount
  useFocusEffect(
    React.useCallback(() => {
      resetPageNo();

      return () => {
        dispatch(updatedBuyerSelectedIds(null));
        dispatch(updateHasFetchedEmptyProducts(false));
        dispatch(updateProductForCampiagn([]));
      };
    }, [])
  );

  // Fetch products when page number changes
  useFocusEffect(
    React.useCallback(() => {
      if (!hasFetchedEmptyProducts) {
        getProducts();
      }
    }, [pageNo])
  );

  // Fetch order products history if initial API returns empty data
  useFocusEffect(
    React.useCallback(() => {
      if (
        productsResponse.isSuccess &&
        isEmpty(productsResponse.data?.products) &&
        pageNo === 1
      ) {
        dispatch(updateHasFetchedEmptyProducts(true));
        getProductsByBuyerApi({
          sellerWorkspaceId: principal[0]?.principalWorkspaceId,
          customerId: principal[0]?.inviteId,
          pageNo: pageNo,
          pageSize: 20,
        });
      } else if (productsResponse.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.UNABLE_TO_FETCH,
            responseStatus: 'Error',
            type: ErrorVariants.DANGER,
          })
        );
      }
    }, [pageNo, productsResponse])
  );

  // Helper to update product variants
  const updateProductVariants = (
    transformFunction: (data: any) => ProductVariantStateData[],
    responseData: any,
    currentPageNo: number,
    enforceUniquePage: boolean = true
  ) => {
    setProductVariantsData((prevData) => {
      const newVariants = transformFunction(responseData || []);

      if (currentPageNo === 1) {
        return newVariants;
      } else if (!enforceUniquePage || currentPageNo !== lastPageNo) {
        return [...prevData, ...newVariants];
      } else {
        return prevData;
      }
    });
    setLastPageNo(currentPageNo);
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !getProductsByBuyerApiResponse.isFetching &&
      getProductsByBuyerApiResponse?.data?.productVariants
    ) {
      const currentPageNo =
        getProductsByBuyerApiResponse?.originalArgs?.pageNo || 0;
      updateProductVariants(
        transformNewProductVariants,
        getProductsByBuyerApiResponse?.data?.productVariants,
        currentPageNo,
        true
      );
    }
  }, [getProductsByBuyerApiResponse, config]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      productsResponse?.data?.products
    ) {
      updateProductVariants(
        transformProducts,
        productsResponse?.data?.products,
        pageNo,
        false
      );
    }
  }, [productsResponse, config]);

  useEffect(() => {
    paginate(
      getProductsByBuyerApiResponse,
      getProductsByBuyerApiResponse?.data?.productVariants,
      () => {}
    );
  }, [getProductsByBuyerApiResponse]);

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  const handleEndReached = () => {
    const hasMoreData = !isEmpty(
      productsResponse?.data?.products ||
        getProductsByBuyerApiResponse?.data?.productVariants
    );
    if (hasMoreData && !config.paginatedLoading) {
      nextPage();
    }
  };

  const onProductSelectedPress = (id: number) => {
    dispatch(updatedBuyerSelectedIds(id));
  };

  const handlePriceChange = (productVariantId: number, newPrice: number) => {
    setProductVariantsData((prevData) =>
      prevData.map((variant) =>
        variant.productVariantId === productVariantId
          ? { ...variant, productVariantPrice: newPrice }
          : variant
      )
    );
  };

  const selectedProductsLength =
    allSelectedProductIds?.length < 9
      ? `0${allSelectedProductIds?.length}`
      : allSelectedProductIds?.length;

  return (
    <>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOne,
          globalStyles.mH16,
          globalStyles.mT16,
          globalStyles.mB8,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {`${selectedProductsLength}/${
          isEmpty(productsResponse.data?.products)
            ? (getProductsByBuyerApiResponse.data?.totalCount ?? 0) > 9
              ? getProductsByBuyerApiResponse.data?.totalCount ?? 0
              : `0${getProductsByBuyerApiResponse.data?.totalCount ?? 0}`
            : (productsResponse.data?.total ?? 0) > 9
            ? productsResponse.data?.total ?? 0
            : `0${productsResponse.data?.total ?? 0}`
        } ${upperCase(Strings.PRODUCT_SELECTED)}`}
      </Text>

      {pageNo == 1 && config.loading ? (
        Array.from({ length: 6 }).map((_, index) => (
          <ShimmerView
            key={index}
            height={ACTUAL_HEIGHT * 0.14}
            width={ACTUAL_WIDTH * 0.92}
            visible={false}
            shimmerStyle={[
              globalStyles.mT10,
              globalStyles.mL16,
              globalStyles.borderRd12,
            ]}
          />
        ))
      ) : (
        <FlatList
          data={productVariantsData}
          renderItem={({ item, index }) => {
            const isSelected = allSelectedProductIds?.includes(
              Number(item?.productVariantId)
            );
            return (
              <ProductListItem
                item={item}
                index={index}
                onProductSelectedPress={onProductSelectedPress}
                needSelection
                isSelected={isSelected}
                onPriceChange={handlePriceChange}
              />
            );
          }}
          keyExtractor={(item) => item.id?.toString()}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          contentContainerStyle={[globalStyles.pB100]}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_PRODUCT}
            />
          )}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            !isEmpty(productVariantsData) && config.paginatedLoading ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].secondaryBlack}
              />
            ) : null
          }
          initialNumToRender={20}
          maxToRenderPerBatch={10}
          windowSize={5}
        />
      )}
    </>
  );
};
