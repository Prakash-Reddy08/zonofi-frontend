import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { OrderDetailsAccordion } from './order-details-accordion';
import { StyleSheet } from 'react-native';
import { colors } from '../styles';

interface OrderDetailsCheckoutModalProps {
  onPress?: () => void;
}

export const OrderDetailsCheckoutModal = forwardRef(
  (props: OrderDetailsCheckoutModalProps, ref: Ref<BottomSheet>) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheet
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        style={styles.shadowEffect}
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
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  shadowEffect: {
    shadowColor: colors['lightTheme'].black,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.57,
    shadowRadius: 15.19,

    elevation: 23,
  },
});
