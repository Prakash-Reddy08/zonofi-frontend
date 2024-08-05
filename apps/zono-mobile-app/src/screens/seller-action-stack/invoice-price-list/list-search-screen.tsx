import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import {
  AnimatedSearchBar,
  InvoiceSearchView,
  ProductsScreenSearchView,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';

export const ListSearchScreen: React.FC<
  SellerActionStackNavProps<'ListSearchScreen'>
> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { type } = route.params;

  const onCancel = () => {
    navigation.canGoBack && navigation.goBack();
  };

  const recentSearchType =
    type === Strings.INVOICE
      ? RecentSearchTypes.Invoice
      : RecentSearchTypes.PRODUCTS;

  const placeholder =
    type === Strings.INVOICE
      ? Strings.SEARCH_BY_DOC_NUMBER
      : Strings.SEARCH_BY_SKU_OR_PRODUCT;

  const renderSearchView = () => {
    if (type === Strings.INVOICE) {
      return (
        <InvoiceSearchView screen="payment" requiredThirdSection={<></>} />
      );
    }
    return (
      <ProductsScreenSearchView
        navigation={navigation}
        route={route}
        screen="product"
      />
    );
  };

  return (
    <>
      <Animated.View
        entering={SlideInRight.duration(300)}
        exiting={SlideOutLeft.duration(300)}
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].background,
            marginTop: insets.top,
          },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
          globalStyles.pB20,
        ]}
      >
        <AnimatedSearchBar
          onPress={() => {
            dispatch(updateSearchKey(''));
            onCancel();
          }}
          recentSearchType={recentSearchType}
          placeholder={placeholder}
          searchBarBackGroundColor={colors['lightTheme'].white}
        />
        {renderSearchView()}
      </Animated.View>
    </>
  );
};
