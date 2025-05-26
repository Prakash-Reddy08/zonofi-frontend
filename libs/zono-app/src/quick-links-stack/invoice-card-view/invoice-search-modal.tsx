import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { InvoiceSearchView } from './invoice-search-view';

interface InvoiceSearchModalProps {}

export const InvoiceSearchModal = forwardRef(
  (props: InvoiceSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const activeOffsetY = [-250, 250];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        activeOffsetY={activeOffsetY}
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
              //@ts-ignore
              ref?.current?.close();
            }}
            recentSearchType={RecentSearchTypes.Invoice}
            placeholder={Strings.SEARCH_BY_DOC_NUMBER}
          />
        </View>
        <InvoiceSearchView searchRef={ref} />
      </BottomSheetModalWrapper>
    );
  }
);
