import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { OrderDetailsAccordion } from './order-details-accordion';

interface OrderDetailsCheckoutModalProps {
  onPress?: () => void;
}

export const OrderDetailsCheckoutModal = forwardRef(
  (props: OrderDetailsCheckoutModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
      >
        <BottomSheetView onLayout={handleContentLayout}>
          <OrderDetailsAccordion
            legderData={{
              grossOrderValue: 100000,
              netOrderValue: 150000,
              schemeSavings: 50000,
              tax: 2500,
              totalOrderValue: 150000,
            }}
            onPress={props?.onPress}
          />
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);
