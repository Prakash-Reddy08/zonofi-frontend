import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { Ref, forwardRef } from 'react';
import { BottomSheetModalWrapper } from '../common';
import {
  LineData,
  POLines,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { OrderDetailsSearchView } from './order-details-search-view';

interface OrderDetailsSearchModalProps {
  variant: 'order' | 'po';
  data: LineData[] | POLines[];
  renderSearchItem: (item: LineData | POLines, index?: number) => JSX.Element;
}

export const OrderDetailsSearchModal = forwardRef(
  (props: OrderDetailsSearchModalProps, ref: Ref<BottomSheetModal>) => {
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
