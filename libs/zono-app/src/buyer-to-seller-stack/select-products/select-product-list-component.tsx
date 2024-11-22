import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import {
  dispatch,
  getWorkspace,
  useAppSelector,
  getBuyerSelectedIds,
  updatedBuyerSelectedIds,
  ProductVariantStateData,
  useLazyGetProductsByBuyerQuery,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import { usePagination } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { EmptyStateView, Text } from '../../common';
import { isEmpty, isUndefined, upperCase } from 'lodash';
import { ProductListItem } from './product-list-item-component';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { transformNewProductVariants } from './transform-new-product-variants';

interface SelectProductListComponentProps {}

export const SelectProductListComponent: React.FC<
  SelectProductListComponentProps
> = () => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariantStateData[]
  >([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);
  const [isFetchingPage, setIsFetchingPage] = useState<boolean>(false);

  const allSelectedProductIds = useAppSelector(getBuyerSelectedIds);
  const workspace = useAppSelector(getWorkspace) ?? {};
  const { principal } = workspace ?? [];

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [getProductsByBuyerApi, getProductsByBuyerApiResponse] =
    useLazyGetProductsByBuyerQuery();

  useEffect(() => {
    resetPageNo();
    return () => {
      dispatch(updatedBuyerSelectedIds(null));
    };
  }, []);

  useEffect(() => {
    if (pageNo !== lastPageNo && !isFetchingPage) {
      setIsFetchingPage(true);
      getProductsByBuyerApi({
        sellerWorkspaceId: principal[0]?.principalWorkspaceId,
        customerId: principal[0]?.inviteId,
        pageNo: pageNo,
        pageSize: 20,
      }).then(() => setIsFetchingPage(false));
    }
  }, [pageNo]);

  useEffect(() => {
    paginate(
      getProductsByBuyerApiResponse,
      getProductsByBuyerApiResponse?.data?.productVariants,
      () => {}
    );
  }, [getProductsByBuyerApiResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !getProductsByBuyerApiResponse.isFetching &&
      getProductsByBuyerApiResponse?.data?.productVariants
    ) {
      const currentPageNo = getProductsByBuyerApiResponse?.originalArgs?.pageNo;

      setProductVariantsData((prevData) => {
        const newVariants = transformNewProductVariants(
          getProductsByBuyerApiResponse?.data?.productVariants || []
        );

        if (currentPageNo === 1) {
          return newVariants;
        } else if (currentPageNo !== lastPageNo) {
          return [...prevData, ...newVariants];
        } else {
          return prevData;
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [getProductsByBuyerApiResponse, config]);

  const handleEndReached = () => {
    if (
      !isEmpty(getProductsByBuyerApiResponse?.data?.productVariants) &&
      !isFetchingPage
    ) {
      nextPage();
    }
  };

  const onProductSelectedPress = (id: number) => {
    dispatch(updatedBuyerSelectedIds(id));
  };

  const handlePriceChange = (productVariantId: number, newPrice: number) => {
    setProductVariantsData((prevData) => {
      return prevData.map((variant) => {
        if (variant.productVariantId === productVariantId) {
          return {
            ...variant,
            productVariantPrice: newPrice,
          };
        }
        return variant;
      });
    });
  };

  const selectedProductsLength =
    allSelectedProductIds?.length < 9
      ? `0${allSelectedProductIds?.length}`
      : allSelectedProductIds?.length;

  return (
    <>
      {!isUndefined(getProductsByBuyerApiResponse.data?.totalCount) && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOne,
            globalStyles.mH16,
            globalStyles.mT16,
            globalStyles.mB8,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >{`${selectedProductsLength}/${
          getProductsByBuyerApiResponse.data?.totalCount > 9
            ? getProductsByBuyerApiResponse.data?.totalCount
            : `0${getProductsByBuyerApiResponse.data?.totalCount}`
        } ${upperCase(Strings.PRODUCT_SELECTED)}`}</Text>
      )}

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
                needGrayscale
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
            config.paginatedLoading ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].secondaryBlack}
              />
            ) : null
          }
        />
      )}
    </>
  );
};
