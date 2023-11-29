import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { OrderDetailsAccordion } from './order-details-accordion';
import {
  PoFile,
  clearSelectedPos,
  dispatch,
  getActivePoOrderFiles,
  getBottomTabBarHeight,
  getCartSummary,
  getTabsCurrentIndex,
  updateSelectedPos,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { StyleSheet } from 'react-native';
import { colors } from '../styles';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { ZONOAPPROUTES } from '../constants';

interface OrderDetailsCheckoutModalProps {
  onPress?: () => void;
}

export const OrderDetailsCheckoutModal = forwardRef(
  (props: OrderDetailsCheckoutModalProps, ref: Ref<BottomSheet>) => {
    const { onPress } = props;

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
        <OrderDetailsCheckoutModalView
          handleContentLayout={handleContentLayout}
          onPress={onPress}
        />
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

interface OrderDetailsCheckoutModalView {
  handleContentLayout: ({
    nativeEvent: {
      layout: { height },
    },
  }: {
    nativeEvent: {
      layout: {
        height: number;
      };
    };
  }) => void;
  onPress?: () => void;
}

const OrderDetailsCheckoutModalView: React.FC<
  OrderDetailsCheckoutModalView
> = ({ handleContentLayout, onPress }) => {
  const cartData = useAppSelector(getActivePoOrderFiles);
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];
  const orderSummary = useAppSelector(getCartSummary);
  React.useEffect(() => {
    if (currentTabIndex !== 0) {
      dispatch(clearSelectedPos());
    } else {
      const manualPos = cartData
        ?.filter((file) => file.importSource === ImportSourceEnum.MANUAL)
        ?.map((x) => x.id);
      dispatch(updateSelectedPos(manualPos));
    }
  }, [currentTabIndex]);
  return (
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
      />
    </BottomSheetView>
  );
};
