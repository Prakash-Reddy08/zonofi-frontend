import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { AnimatedSearchBar, BlurBackground } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { DateRange } from '../types';
import { InvoiceSearchView } from './invoice-search-view';

interface InvoiceSearchModalProps {
  dateRange: DateRange;
}

export const InvoiceSearchModal = forwardRef(
  (props: InvoiceSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const activeOffsetY = [-250, 250];

    const { dateRange } = props;

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
        activeOffsetY={activeOffsetY}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].primary },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              ref?.current?.close();
            }}
            recentSearchType={RecentSearchTypes.Invoice}
            placeholder={Strings.SEARCH_BY_DOC_NUMBER}
          />
        </View>
        <InvoiceSearchView dateRange={dateRange} />
      </BottomSheetModal>
    );
  }
);
