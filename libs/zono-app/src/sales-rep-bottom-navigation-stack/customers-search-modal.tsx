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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface CustomerSearchModalProps {
  onCheckInModalPress: () => void;
}

export const CustomerSearchModal = forwardRef(
  (props: CustomerSearchModalProps, ref: Ref<BottomSheetModal>) => {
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
