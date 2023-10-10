import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  getTabsCurrentIndex,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, BlurBackground } from '../common';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SchemesView } from './schemes-view';
import { ProductsView } from './products-view';
interface ProductsScreenSearchFilterModalProps {
  navigation: any;
  sortField: any;
}

export const ProductsScreenSearchFilterModal = forwardRef(
  (props: ProductsScreenSearchFilterModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const { navigation, sortField } = props;
    const currentIndex = useAppSelector(getTabsCurrentIndex);
    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].midnightBlue },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              ref?.current?.close();
            }}
            recentSearchType={
              currentIndex === 1
                ? RecentSearchTypes.SCHEMES
                : RecentSearchTypes.PRODUCTS
            }
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
          />
        </View>

        {currentIndex === 1 ? (
          <SchemesView
            navigation={navigation}
            sortField={sortField}
            searchView={true}
          />
        ) : (
          <ProductsView
            navigation={navigation}
            sortField={sortField}
            searchView={true}
          />
        )}
      </BottomSheetModal>
    );
  }
);
