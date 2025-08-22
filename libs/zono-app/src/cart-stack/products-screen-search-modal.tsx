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
import { ZONOAPPROUTES } from '../constants';
import { ProductsScreenSearchView } from './products-screen-search-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SchemesScreenSearchView } from './schemes-screen-search-view';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Strings } from '../locales';
interface ProductsScreenSearchFilterModalProps {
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
    const navigation = useNavigation();
    const route = useRoute();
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
            globalStyles.mT10,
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
            isShowInitialData={isShowInitialData}
            customerId={customerId}
          />
        )}
      </BottomSheetModalWrapper>
    );
  }
);
