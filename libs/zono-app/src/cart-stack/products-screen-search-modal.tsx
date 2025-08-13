import { forwardRef, useEffect, useState } from 'react';
import {
  FullScreenModalWrapper,
  FullScreenModalWrapperHandle,
} from '../common/full-screen-modal-wrapper';
import { AnimatedSearchBar } from '../common';
import { View } from 'react-native';
import { globalStyles, colors } from '../styles';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  dispatch,
  getTabsCurrentIndex,
  updateImageSearchKey,
  updateSearchKey,
  useAppSelector,
  RecentSearchTypes,
} from '@zonofi/seller-rtk-store';
import { Strings, ZONOAPPROUTES } from '../constants';
import { ProductsScreenSearchView } from './products-screen-search-view';
import { SchemesScreenSearchView } from './schemes-screen-search-view';

interface Props {
  isShowInitialData?: boolean;
}

export const ProductsScreenSearchFilterModal = forwardRef<
  FullScreenModalWrapperHandle,
  Props
>(({ isShowInitialData = true }, ref) => {
  const [firstRender, setFirstRender] = useState(true);

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PRODUCTS_SCREEN];
  const navigation = useNavigation();
  const route = useRoute();

  const handleClose = () => {
    ref?.current?.close();
  };

  const handleSearchPress = () => {
    dispatch(updateSearchKey(''));
    dispatch(updateImageSearchKey({ path: '', type: '' }));
    handleClose();
  };

  useEffect(() => {
    const timeout = setTimeout(() => setFirstRender(false), 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <FullScreenModalWrapper ref={ref}>
      <View
        style={[
          { backgroundColor: colors.lightTheme.white },
          globalStyles.bottomBorderR12,
          currentTabIndex === 1 ? globalStyles.mT10 : globalStyles.mT36,
        ]}
      >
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
          isShowInitialData={firstRender}
        />
      ) : (
        <ProductsScreenSearchView
          navigation={navigation}
          route={route}
          closeSearch={handleClose}
          isShowInitialData={isShowInitialData}
        />
      )}
    </FullScreenModalWrapper>
  );
});
