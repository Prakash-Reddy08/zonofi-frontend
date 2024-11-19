import { useRef } from 'react';
import { View } from 'react-native';
import {
  Strings,
  colors,
  globalStyles,
  SelectProductListComponent,
  ZONOAPPROUTES,
  HeaderWithSteps,
  NextActionButton,
} from '@zonofi/zono-app';
import { BuyerToSellerStackNavProps } from '../../navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { getBuyerSelectedIds, useAppSelector } from '@zonofi/seller-rtk-store';

export const SelectProductScreen: React.FC<
  BuyerToSellerStackNavProps<'SelectProductScreen'>
> = ({ navigation }) => {
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const allSelectedProductIds = useAppSelector(getBuyerSelectedIds);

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

  const onAddAndReviewProductPress = () => {};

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
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={150}
        enableAutomaticScroll={true}
      >
        <SelectProductListComponent />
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
    </View>
  );
};
