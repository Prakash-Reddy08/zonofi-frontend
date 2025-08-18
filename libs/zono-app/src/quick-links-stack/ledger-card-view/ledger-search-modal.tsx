import { Ref, forwardRef, useMemo } from 'react';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../../common';
import { View } from 'react-native';
import { colors } from '../../styles';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LedgerSearchView } from './ledger-search-view';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface LedgerSearchModalProps {}

export const LedgerSearchModal = forwardRef(
  (props: LedgerSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY: [number, number] = [-300, 300];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
      >
        <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              ref?.current?.close();
            }}
            recentSearchType={RecentSearchTypes.LEDGER}
            placeholder={Strings.SEARCH_BY_DOC_NUMBER}
          />
        </View>
        <LedgerSearchView />
      </BottomSheetModalWrapper>
    );
  },
);
