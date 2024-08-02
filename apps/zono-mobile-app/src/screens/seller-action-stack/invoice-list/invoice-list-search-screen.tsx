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

export const InvoiceListSearchScreen: React.FC<
  SellerActionStackNavProps<'InvoiceListSearchScreen'>
> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { type } = route.params;

  const onCancel = () => {
    navigation.canGoBack && navigation.goBack();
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
          recentSearchType={
            type === Strings.INVOICE
              ? RecentSearchTypes.Invoice
              : RecentSearchTypes.PRODUCTS
          }
          placeholder={
            type === Strings.INVOICE
              ? Strings.SEARCH_BY_DOC_NUMBER
              : Strings.SEARCH_BY_SKU_OR_PRODUCT
          }
          searchBarBackGroundColor={colors['lightTheme'].white}
        />
        {type === Strings.INVOICE ? (
          <InvoiceSearchView screen={'payment'} requiredThirdSection={<></>} />
        ) : (
          <ProductsScreenSearchView
            navigation={navigation}
            route={route}
            closeSearch={() => {}}
            screen={'product'}
          />
        )}
      </Animated.View>
    </>
  );
};
