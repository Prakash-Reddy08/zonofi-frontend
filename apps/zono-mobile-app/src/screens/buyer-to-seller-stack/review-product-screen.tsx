import { useEffect, useRef, useState } from 'react';
import { Keyboard, View } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getBuyerSelectedIds,
  updatedBuyerSelectedIds,
  ProductVariantStateData,
  updateProductForCampiagn,
} from '@zonofi/seller-rtk-store';
import {
  Text,
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  getMetricValue,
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
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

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
    dispatch(updatedBuyerSelectedIds({ id }));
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

  const onReviewProductPress = () => {
    const records = productVariantsData.filter((product) =>
      allSelectedProductIds.includes(Number(product.productVariantId))
    );
    dispatch(updateProductForCampiagn(records));
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
      screen: ZONOAPPROUTES.CREATE_CAMPAIGN_SCREEN,
      params: {
        isNewCampaign: false,
      },
    });
  };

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
      <Text
        style={[
          globalStyles.ttHovesDemiBold12,
          globalStyles.mL16,
          globalStyles.mT14,
          { color: colors['lightTheme'].black },
        ]}
      >
        {`${getMetricValue(allSelectedProductIds.length)} / ${getMetricValue(
          productVariantsData.length
        )} ${Strings.PRODUCTS_SELECTED}`}
      </Text>

      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={keyboardVisible ? 210 : 0}
        enableAutomaticScroll={true}
      >
        <View style={[globalStyles.mT16, globalStyles.pB80]}>
          {productVariantsData.map((item, index) => {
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
          })}
        </View>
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
            text={Strings.REVIEW_CAMPAIGN}
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={false}
            isLoading={false}
          />
        </View>
      )}
    </View>
  );
};
