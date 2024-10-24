import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  dispatch,
  updateSearchKey,
  VisitResponse,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { BottomSheetModalWrapper } from '../../common';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckinSearchView } from './checkin-search-view';

interface Props {
  filtertype?: string; // 'customer' | 'sales'
  data: VisitResponse[];
}

export const CheckinSearchModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
      >
        <CheckinSearchView
          {...props}
          onClose={() => {
            dispatch(updateSearchKey(''));
            ref?.current?.close();
          }}
        />
      </BottomSheetModalWrapper>
    );
  }
);
