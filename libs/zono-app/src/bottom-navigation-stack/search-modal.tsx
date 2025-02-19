import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { Strings } from '../constants';
import {
  POLineData,
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ProductsScreenSearchView } from '../cart-stack/products-screen-search-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CartSearchModalType } from '../types';

interface SearchBottomSheetModalProps {
  selectedLine?: POLineData;
  onUpdatePoLine: (line?: POLineData) => void;
  searchType?: CartSearchModalType;
}

export const SearchBottomSheetModal = forwardRef(
  (props: SearchBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
    const { selectedLine, onUpdatePoLine, searchType } = props;
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const closeSearchModal = () => {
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
            {
              backgroundColor: colors['lightTheme'].header,
            },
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
            placeholder={Strings.SEARCH_BY_SKU_PRODUCT}
          />
        </View>
        <ProductsScreenSearchView
          fromCart={true}
          selectedLine={selectedLine}
          remapProductType={searchType}
          closeSearch={closeSearchModal}
          onCloseRemapModal={() => {
            onUpdatePoLine(undefined);
            closeSearchModal();
          }}
        />
      </BottomSheetModalWrapper>
    );
  }
);
