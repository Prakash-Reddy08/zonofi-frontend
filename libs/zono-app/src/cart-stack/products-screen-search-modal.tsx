import { forwardRef, Ref, useMemo } from 'react';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import { View } from 'react-native';
import { colors } from '../styles';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  dispatch,
  getTabsCurrentIndex,
  updateImageSearchKey,
  updateSearchKey,
  useAppSelector,
  RecentSearchTypes,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../constants';
import { ProductsScreenSearchView } from './products-screen-search-view';
import { SchemesScreenSearchView } from './schemes-screen-search-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Strings } from '../locales';

interface Props {
  isShowInitialData?: boolean;
  customerId?: string;
}

export const ProductsScreenSearchFilterModal = forwardRef(
  (props: ProductsScreenSearchFilterModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const { isShowInitialData = true, customerId } = props;
    const currentTabConfig = useAppSelector(getTabsCurrentIndex);
    const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PRODUCTS_SCREEN];
    const navigation = useNavigation();
    const route = useRoute();
    const snapPoints = useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY: [number, number] = [-300, 300];

    const handleClose = () => {
      ref?.current?.close();
    };

    const handleSearchPress = () => {
      dispatch(updateSearchKey(''));
      dispatch(updateImageSearchKey({ path: '', type: '' }));
      handleClose();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
      >
        <View style={{ backgroundColor: colors.lightTheme.white }}>
          <AnimatedSearchBar
            onPress={handleSearchPress}
            recentSearchType={
              currentTabIndex === 1
                ? RecentSearchTypes.SCHEMES
                : RecentSearchTypes.PRODUCTS
            }
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
            hideCancel={true}
            showBackIcon={true}
            showImageSearch={true}
          />
        </View>
        {currentTabIndex === 1 ? (
          <SchemesScreenSearchView
            navigation={navigation}
            closeSearch={handleClose}
          />
        ) : (
          <ProductsScreenSearchView
            navigation={navigation}
            route={route}
            closeSearch={handleClose}
            isShowInitialData={isShowInitialData}
            customerId={customerId}
          />
        )}
      </BottomSheetModalWrapper>
    );
  }
);
