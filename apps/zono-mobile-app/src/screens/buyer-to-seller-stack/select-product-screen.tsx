import { View } from 'react-native';
import {
  Strings,
  colors,
  globalStyles,
  SelectProductListComponent,
  ZONOAPPROUTES,
  HeaderWithSteps,
} from '@zonofi/zono-app';
import { BuyerToSellerStackNavProps } from '../../navigation';

export const SelectProductScreen: React.FC<
  BuyerToSellerStackNavProps<'SelectProductScreen'>
> = ({ navigation }) => {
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
        onAddAndReviewProductPress={onAddAndReviewProductPress}
      />
    </View>
  );
};
