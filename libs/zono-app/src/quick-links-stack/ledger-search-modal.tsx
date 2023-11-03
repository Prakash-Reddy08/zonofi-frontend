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
import { LedgerSearchView } from './ledger-search-view';

interface LedgerSearchModalProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export const LedgerSearchModal = forwardRef(
  (props: LedgerSearchModalProps, ref: Ref<BottomSheetModal>) => {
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
            recentSearchType={RecentSearchTypes.LEDGER}
            placeholder={Strings.SEARCH_BY_DOC_NUMBER}
          />
        </View>
        <LedgerSearchView dateRange={dateRange} />
      </BottomSheetModal>
    );
  }
);
