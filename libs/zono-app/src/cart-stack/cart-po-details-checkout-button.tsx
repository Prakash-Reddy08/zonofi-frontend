import React, { useRef } from 'react';
import { getCurrentPOFile, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors } from '../styles';
import { StyleSheet } from 'react-native';
import _ from 'lodash';
import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { OrderDetailsAccordion } from './order-details-accordion';
import { ImportSourceEnum } from '../types';

interface CartPoDetailsCheckoutButtonProps {
  onPress: () => void;
  total?: number | string;
}

export const CartPoDetailsCheckoutButton: React.FC<
  CartPoDetailsCheckoutButtonProps
> = ({ onPress, total = 0 }) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);
  const poFile = useAppSelector(getCurrentPOFile);

  let legderData = {
    grossOrderValue: Number(poFile?.total),
    netOrderValue: Number(poFile?.totalWithTax),
    schemeSavings: Number(poFile?.discount),
    tax: Number(poFile?.tax),
    totalOrderValue: Number(poFile?.total) + Number(poFile?.discount),
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={animatedSnapPoints}
      handleHeight={animatedHandleHeight}
      contentHeight={animatedContentHeight}
      handleIndicatorStyle={{ height: 0 }}
      style={styles.shadowEffect}
      bottomInset={0}
    >
      <BottomSheetView onLayout={handleContentLayout}>
        <OrderDetailsAccordion
          legderData={legderData}
          onPress={onPress}
        />
      </BottomSheetView>
    </BottomSheet>
  );
};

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
