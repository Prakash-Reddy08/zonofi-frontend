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
import { isIos } from '@zonofi/common';

interface SearchBottomSheetModalProps {
  remapLine?: POLineData;
  onUpdatePoLine: (line?: POLineData) => void;
  searchType?: CartSearchModalType;
  customerId?: string;
}

export const SearchBottomSheetModal = forwardRef(
  (props: SearchBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
    const { remapLine, onUpdatePoLine, searchType, customerId } = props;
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const closeSearchModal = React.useCallback(() => {
      ref?.current?.close();
    }, []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={isIos() ? ['100%'] : ['97%']}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={[-300, 300]}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].header },
            globalStyles.borderRdTop12,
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
            placeHolderStyle={[
              globalStyles.height50,
              globalStyles.pV0,
              globalStyles.ttHovesMedium15,
            ]}
          />
        </View>
        <ProductsScreenSearchView
          fromCart={true}
          remapLine={remapLine}
          remapProductType={searchType}
          closeSearch={closeSearchModal}
          onCloseRemapModal={() => {
            onUpdatePoLine(undefined);
            closeSearchModal();
          }}
          customerId={customerId}
        />
      </BottomSheetModalWrapper>
    );
  }
);
