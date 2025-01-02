import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  getTabsCurrentIndex,
  updateImageSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import { colors, globalStyles } from '../styles';
import { Strings, ZONOAPPROUTES } from '../constants';
import { ProductsScreenSearchView } from './products-screen-search-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SchemesScreenSearchView } from './schemes-screen-search-view';

interface ProductsScreenSearchFilterModalProps {
  navigation: any;
  route?: any;
  screen?: string;
  isShowInitialData?: boolean;
  onImageSearch?: () => void;
}

export const ProductsScreenSearchFilterModal = forwardRef(
  (props: ProductsScreenSearchFilterModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const {
      navigation,
      route,
      screen,
      isShowInitialData = true,
      onImageSearch,
    } = props;
    const currentTabConfig = useAppSelector(getTabsCurrentIndex);

    const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PRODUCTS_SCREEN];

    const onClose = () => {
      ref?.current?.close();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={[-300, 300]}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              dispatch(updateImageSearchKey({ path: '', type: '' }));
              onClose();
            }}
            recentSearchType={
              currentTabIndex === 1
                ? RecentSearchTypes.SCHEMES
                : RecentSearchTypes.PRODUCTS
            }
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
            onImageSearch={onImageSearch}
            hideCancel={true}
            showBackIcon={true}
            showImageSearch={true}
          />
        </View>

        {currentTabIndex === 1 ? (
          <SchemesScreenSearchView
            navigation={navigation}
            closeSearch={onClose}
          />
        ) : (
          <ProductsScreenSearchView
            navigation={navigation}
            route={route}
            closeSearch={onClose}
            screen={screen}
            isShowInitialData={isShowInitialData}
          />
        )}
      </BottomSheetModalWrapper>
    );
  }
);
