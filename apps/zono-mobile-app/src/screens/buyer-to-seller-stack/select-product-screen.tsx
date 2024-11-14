import { View } from 'react-native';
import {
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  SelectProductListComponent,
  ZONOAPPROUTES,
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

  const onMenuOptionClick = () => {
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
      <TopHeader
        headerText={Strings.SELECT_PRODUCTS}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.CAMPAIGN} / ${Strings.CREATE_CAMPAIGN}`}
        onMenuOptionClick={onMenuOptionClick}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
      {/* <SelectProductListComponent
        onAddAndReviewProductPress={onAddAndReviewProductPress}
      /> */}
    </View>
  );
};
