import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { Ref, forwardRef } from 'react';
import { BottomSheetModalWrapper } from '../common';
import {
  CustomerAssignedDetail,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { CustomersSearchView } from './customers-search-view';

interface CustomerSearchModalProps {
  data: CustomerAssignedDetail[];
  onCheckInModalPress: () => void;
}

export const CustomerSearchModal = forwardRef(
  (props: CustomerSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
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
        <CustomersSearchView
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
