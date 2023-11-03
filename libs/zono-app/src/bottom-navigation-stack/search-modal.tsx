import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { Strings } from '../constants';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { AnimatedSearchBar, BlurBackground } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ProductsScreenSearchView } from '../cart-stack/products-screen-search-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SearchBottomSheetModalProps {}

export const SearchBottomSheetModal = forwardRef(
  (props: SearchBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const closeSearchModal = () => {
      ref?.current?.close();
    };

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={[-300, 300]}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].midnightBlue },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            recentSearchType={RecentSearchTypes.CART}
            onPress={() => {
              dispatch(updateSearchKey(''));
              closeSearchModal();
            }}
            placeholder={Strings.SEARCH_BY_PO_SKU_PRODUCT}
          />
        </View>
        <ProductsScreenSearchView
          fromCart={true}
          closeSearch={closeSearchModal}
        />
      </BottomSheetModal>
    );
  }
);
