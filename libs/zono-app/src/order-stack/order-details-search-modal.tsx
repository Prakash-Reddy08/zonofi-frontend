import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ComOrderDataLine,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { BottomSheetModalWrapper } from '../common';
import { OrderDetailsSearchView } from './order-details-search-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface OrderDetailsSearchModalProps {
  data: ComOrderDataLine[];
}

export const OrderDetailsSearchModal = forwardRef(
  (props: OrderDetailsSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
    const activeOffsetY = [-250, 250];
    const topInset = useSafeAreaInsets().top;
    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        activeOffsetY={activeOffsetY}
        topInset={topInset}
      >
        <OrderDetailsSearchView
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
