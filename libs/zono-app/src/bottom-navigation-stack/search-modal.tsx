import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { Strings } from '../locales';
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
import { CartSearchModalType } from '../types';

interface SearchBottomSheetModalProps {
  remapLine?: POLineData;
  onUpdatePoLine: (line?: POLineData) => void;
  searchType?: CartSearchModalType;
  customerId?: string;
}

export const SearchBottomSheetModal = forwardRef(
  (props: SearchBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
    const { remapLine, onUpdatePoLine, searchType, customerId } = props;

    const closeSearchModal = React.useCallback(() => {
      ref?.current?.close();
    }, []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['100%']}
        enablePanDownToClose={false}
        handleComponent={null}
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
  },
);
