import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { OrderDetailsAccordion } from './order-details-accordion';
import {
  PoFile,
  PoSummary,
  clearSelectedPos,
  dispatch,
  getBottomTabBarHeight,
  getSelectedPos,
  getTabsCurrentIndex,
  updateSelectedPos,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { StyleSheet } from 'react-native';
import { colors } from '../styles';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';

interface OrderDetailsCheckoutModalProps {
  onPress?: () => void;
  orderSummary?: PoSummary;
  cartData: PoFile[];
}

export const OrderDetailsCheckoutModal = forwardRef(
  (props: OrderDetailsCheckoutModalProps, ref: Ref<BottomSheet>) => {
    const { onPress, orderSummary, cartData } = props;
    const selectedTab = useAppSelector(getTabsCurrentIndex);
    const selectedPos = useAppSelector(getSelectedPos);

    const isManualOrdersEmpty = React.useMemo(() => {
      return _.isEmpty(
        cartData
          ?.filter((x) => x.importSource === ImportSourceEnum.MANUAL)
          ?.flatMap((x) => x.lines)
      );
    }, [cartData]);

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
    const bottomInsets = React.useMemo(
      () => bottomTabBarHeight,
      [bottomTabBarHeight]
    );

    React.useEffect(() => {
      if (selectedTab !== 0) {
        dispatch(clearSelectedPos());
      } else {
        const manualPos = cartData
          ?.filter((file) => file.importSource === ImportSourceEnum.MANUAL)
          ?.map((x) => x.id);
        dispatch(updateSelectedPos(manualPos));
      }
    }, [selectedTab]);

    return (
      <BottomSheet
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        style={styles.shadowEffect}
        bottomInset={bottomInsets}
      >
        <BottomSheetView onLayout={handleContentLayout}>
          <OrderDetailsAccordion
            legderData={{
              grossOrderValue:
                orderSummary?.totalOrderValue - orderSummary?.totalDiscount,
              netOrderValue:
                orderSummary?.totalOrderValue +
                orderSummary?.totalTax -
                orderSummary?.totalDiscount,
              schemeSavings: orderSummary?.totalDiscount,
              tax: orderSummary?.totalTax,
              totalOrderValue: orderSummary?.totalOrderValue,
            }}
            onPress={onPress}
            disableCheckout={
              selectedTab === 0 ? isManualOrdersEmpty : _.isEmpty(selectedPos)
            }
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
