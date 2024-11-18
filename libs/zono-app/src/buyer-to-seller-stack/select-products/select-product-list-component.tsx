import { useEffect, useRef, useState } from 'react';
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
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface SelectProductListComponentProps {
  onAddAndReviewProductPress: () => void;
}

export const SelectProductListComponent: React.FC<
  SelectProductListComponentProps
> = ({ onAddAndReviewProductPress = () => {} }) => {
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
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
              productId: variant.productId || 0,
              taxCategoryCodes: variant.taxCategory?.code || '',
              packSize: variant.productVariantAttribute?.packSize || 1,
              productVariantId:
                variant.productVariantAttribute?.productVariantId ||
                variant.productId,
              minOrderQty: variant.productVariantAttribute?.minOrderQty || 0,
              maxOrderQty: variant.productVariantAttribute?.maxOrderQty || 0,
              quantity: variant.productVariantAttribute?.quantity || 0,
              MRP: Number(variant.productVariantAttribute?.MRP) / 100,
              PTR: Number(variant.productVariantAttribute?.PTR) / 100,
              manufacturingDate:
                variant.productVariantAttribute?.manufacturingDate || '',
              expiryDate: variant.productVariantAttribute?.expiryDate || '',
              productVariantPrice:
                Number(variant.productVariantPrices[0]?.price) / 100 || 0,
              price: Number(variant?.price) / 100 || 0,
              priceWithTax: variant.priceWithTax || 0,
              expiryBeforeAfter:
                variant.productVariantAttribute?.bestBeforeOrAfter || '',
              expiryPeriod: variant.productVariantAttribute?.bestAfter || '',
              baseUnitOfMeasurement:
                variant.productVariantAttribute?.baseUom || '',
              quantityMultiplier:
                variant.productVariantAttribute?.qtyMultiplier || 1,
              sortOrder: variant.sortOrder.toString() || '',
              shelfLife: variant.productVariantAttribute?.bestAfter || '',
              warrantyInformation:
                variant.productVariantAttribute?.warrentyInformation || '',
              grossWeight: variant.productVariantAttribute?.grossWeight || 0,
              netWeight: variant.productVariantAttribute?.netWeight || 0,
              volume: variant.productVariantAttribute?.volume || 0,
              upcCode: variant.productVariantAttribute?.upcCode || '',
              hsnCode: variant.productVariantAttribute?.hsnCode || '',
              headDivisionCode: '',
              divisionCode: '',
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

      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={100}
        enableAutomaticScroll={true}
      >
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
      </KeyboardAwareScrollView>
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
