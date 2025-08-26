import {
  dispatch,
  updateSearchKey,
  VisitResponse,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { BottomSheetModalWrapper } from '../../common';
import { CheckinSearchView } from './checkin-search-view';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface Props {
  filtertype?: string; // 'customer' | 'sales'
  data: VisitResponse[];
}

export const CheckinSearchModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['100%'], []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        activeOffsetY={[-300, 300]}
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
  },
);
