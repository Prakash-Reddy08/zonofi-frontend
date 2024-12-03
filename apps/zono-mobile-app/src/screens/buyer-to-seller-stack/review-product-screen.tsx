import { useEffect, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getBuyerSelectedIds,
  updatedBuyerSelectedIds,
  ProductVariantStateData,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  EmptyStateView,
  GradientButton,
  HeaderWithSteps,
  ProductListItem,
  BuyerToSellerStackNavProps,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const ReviewProductScreen: React.FC<
  BuyerToSellerStackNavProps<'ReviewProductScreen'>
> = ({ navigation, route }) => {
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const { data } = route?.params || [];

  const allSelectedProductIds = useAppSelector(getBuyerSelectedIds);

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariantStateData[]
  >([]);

  useEffect(() => {
    if (!isEmpty(data)) {
      setProductVariantsData(data);
    }
  }, [data]);

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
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

  const onReviewProductPress = () => {};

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
      />
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={180}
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
                isSelected={isSelected}
                onPriceChange={handlePriceChange}
              />
            );
          }}
          keyExtractor={(item) => item.id?.toString()}
          contentContainerStyle={[globalStyles.pB80, globalStyles.mT14]}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_PRODUCT}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAwareScrollView>
      {allSelectedProductIds?.length > 0 && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft16,
            globalStyles.posRight16,
            globalStyles.posBottom12,
          ]}
        >
          <GradientButton
            onPress={onReviewProductPress}
            text={'Review Campiagn'}
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={false}
            isLoading={false}
          />
        </View>
      )}
    </View>
  );
};
