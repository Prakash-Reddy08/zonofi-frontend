import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import {
  AnimatedSearchBar,
  InvoiceSearchView,
  ScreenWrapper,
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
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { isAndroid } from '@zonofi/common';

export const ListSearchScreen: React.FC<
  SellerActionStackNavProps<'ListSearchScreen'>
> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();

  const onCancel = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const renderSearchView = () => {
    return <InvoiceSearchView screen="payment" />;
  };

  return (
    <ScreenWrapper statusColor={colors['lightTheme'].background}>
      <Animated.View
        entering={SlideInRight.duration(300)}
        exiting={SlideOutLeft.duration(300)}
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].background,
            marginTop: isAndroid() ? insets.top : 0,
          },
          globalStyles.pT10,
          globalStyles.pB20,
        ]}
      >
        <AnimatedSearchBar
          onPress={() => {
            dispatch(updateSearchKey(''));
            onCancel();
          }}
          recentSearchType={RecentSearchTypes.Invoice}
          placeholder={Strings.SEARCH_BY_DOC_NUMBER}
          searchBarBackGroundColor={colors['lightTheme'].white}
        />
        {renderSearchView()}
      </Animated.View>
    </ScreenWrapper>
  );
};
