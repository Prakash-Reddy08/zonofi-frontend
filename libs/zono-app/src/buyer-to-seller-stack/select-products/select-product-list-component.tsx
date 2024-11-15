import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  ProductVariantStateData,
  dispatch,
  getBuyerSelectedIds,
  getWorkspace,
  updatedBuyerSelectedIds,
  useAppSelector,
  useLazyGetProductsByBuyerQuery,
} from '@zonofi/seller-rtk-store';
import { EmptyStateView, NextActionButton, Text } from '../../common';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../constants';
import { usePagination } from '../../helpers';
import { ProductListItem } from './product-list-item-component';
import { isEmpty, isUndefined, upperCase } from 'lodash';

interface SelectProductListComponentProps {
  onAddAndReviewProductPress: () => void;
}

export const SelectProductListComponent: React.FC<
  SelectProductListComponentProps
> = ({ onAddAndReviewProductPress = () => {} }) => {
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
        const newVariants =
          getProductsByBuyerApiResponse?.data?.productVariants?.map(
            (variant) => ({
              name: variant.product.translations[0]?.name,
              shortName: variant.translations[0]?.shortName,
              shortDescription: variant.translations[0]?.shortDescription,
              sku: variant.sku,
              id: variant.id,
              productId: variant.productId,
              product: variant.product,
              taxCategory: variant.taxCategory,
              packSize: variant.productVariantAttribute.packSize,
              productVariantId:
                variant.productVariantAttribute.productVariantId,
              minOrderQty: variant.productVariantAttribute.minOrderQty,
              maxOrderQty: variant.productVariantAttribute.maxOrderQty,
              quantity: variant.productVariantAttribute.quantity,
              MRP: Number(variant.productVariantAttribute?.MRP) / 100,
              PTR: Number(variant.productVariantAttribute?.PTR) / 100,
              manufacturingDate:
                variant.productVariantAttribute.manufacturingDate,
              expiryDate: variant.productVariantAttribute.expiryDate,
              productVariantPrices: [
                {
                  price: Number(variant.productVariantPrices[0]?.price) / 100,
                  id: variant.productVariantPrices[0]?.id,
                },
              ],
              price: Number(variant?.price) / 100,
              priceWithTax: variant.priceWithTax,
            })
          ) || [];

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
      <FlatList
        data={productVariantsData}
        renderItem={({ item, index }) => {
          return (
            <ProductListItem
              item={item}
              index={index}
              onProductSelectedPress={onProductSelectedPress}
              needSelection
            />
          );
        }}
        keyExtractor={(item) => item.productVariantId?.toString()}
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

      {allSelectedProductIds?.length > 0 && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            globalStyles.posBottom12,
          ]}
        >
          <NextActionButton
            rightActionText={`${Strings.ADD} ${selectedProductsLength} ${Strings.PRODUCTS_AND_REVIEW}`}
            onNextActionPress={onAddAndReviewProductPress}
            showLoader={false}
          />
        </View>
      )}
    </>
  );
};
