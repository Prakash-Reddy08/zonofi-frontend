import { View } from 'react-native';
import {
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  HeaderWithSteps,
  NextActionButton,
  SelectProductListComponent,
  BuyerToSellerStackNavProps,
} from '@zonofi/zono-app';
import {
  useAppSelector,
  getBuyerSelectedIds,
  getHasFetchedEmptyProducts,
  ProductVariantStateData,
} from '@zonofi/seller-rtk-store';
import { useState } from 'react';

export const SelectProductScreen: React.FC<
  BuyerToSellerStackNavProps<'SelectProductScreen'>
> = ({ navigation }) => {
  const allSelectedProductIds = useAppSelector(getBuyerSelectedIds);
  const hasFetchedEmptyProducts = useAppSelector(getHasFetchedEmptyProducts);

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariantStateData[]
  >([]);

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
    </View>
  );
};
