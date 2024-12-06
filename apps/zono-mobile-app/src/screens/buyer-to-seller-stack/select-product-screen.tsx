import { useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  HeaderWithSteps,
  NextActionButton,
  useBulkProductData,
  SelectProductListComponent,
  BuyerToSellerStackNavProps,
} from '@zonofi/zono-app';
import {
  getWorkspace,
  useAppSelector,
  getBuyerSelectedIds,
  useBulkUploadMutation,
  ProductVariantStateData,
  getHasFetchedEmptyProducts,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

export const SelectProductScreen: React.FC<
  BuyerToSellerStackNavProps<'SelectProductScreen'>
> = ({ navigation, route }) => {
  const { isFirstTime } = route?.params;
  const workspaceDetails = useAppSelector(getWorkspace);
  const allSelectedProductIds = useAppSelector(getBuyerSelectedIds);
  const hasFetchedEmptyProducts = useAppSelector(getHasFetchedEmptyProducts);
  const [postBulkProducts, bulkProductsResponse] = useBulkUploadMutation();

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariantStateData[]
  >([]);

  const { processProducts } = useBulkProductData();

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const onPlusIconPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
      screen: ZONOAPPROUTES.UPLOAD_PRODUCT_SCREEN,
    });
  };

  const onAddAndReviewProductPress = () => {
    const records = productVariantsData.filter((product) =>
      allSelectedProductIds.includes(Number(product.productVariantId))
    );

    if (hasFetchedEmptyProducts) {
      const bulkRecords = processProducts(productVariantsData);

      postBulkProducts({
        entity: 'PRODUCT_MASTER',
        records: bulkRecords,
        companyCode: workspaceDetails?.code,
        fileName: `${workspaceDetails?.code?.slice(0, 4)}`,
        workspaceId: workspaceDetails?.id,
      });
    } else {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
        screen: ZONOAPPROUTES.REVIEW_PRODUCT_SCREEN,
        params: {
          data: records,
        },
      });
    }
  };

  useEffect(() => {
    if (
      bulkProductsResponse.isSuccess &&
      !isEmpty(bulkProductsResponse.data?.records)
    ) {
      const records = productVariantsData.filter((product) =>
        allSelectedProductIds.includes(Number(product.productVariantId))
      );
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
        screen: ZONOAPPROUTES.REVIEW_PRODUCT_SCREEN,
        params: {
          data: records,
        },
      });
    }
  }, [bulkProductsResponse]);

  const selectedProductsLength =
    allSelectedProductIds?.length < 9
      ? `0${allSelectedProductIds?.length}`
      : allSelectedProductIds?.length;

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.SELECT_PRODUCTS}
        subHeaderText={`${Strings.CAMPAIGN} / ${Strings.CREATE_CAMPAIGN}`}
        onGoBack={handleGoBack}
        currentStep={4}
        onPlusIconPress={onPlusIconPress}
        searchPlaceHolder={Strings.SEARCH_PRODUCTS}
        showSearchBar
      />
      <SelectProductListComponent
        productVariantsData={productVariantsData}
        setProductVariantsData={setProductVariantsData}
        isFirstTime={isFirstTime}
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
            showLoader={
              hasFetchedEmptyProducts ? bulkProductsResponse?.isLoading : false
            }
          />
        </View>
      )}
    </View>
  );
};
