import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { Ref, forwardRef } from 'react';
import { BottomSheetModalWrapper } from '../common';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import { CustomersSearchView } from './customers-search-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface CustomerSearchModalProps {
  navigationScreen?: string;
}

export const CustomerSearchModal = forwardRef(
  (props: CustomerSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={[-300, 300]}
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
  },
);
