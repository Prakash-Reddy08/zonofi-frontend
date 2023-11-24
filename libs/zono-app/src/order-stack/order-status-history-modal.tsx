import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { BlurBackground } from '../common';
import _ from 'lodash';
import { OrderStatusHistoryModalView } from './order-status-history-modal-view';

interface OrderStatusHistoryModalProps {
  bottomSheetModalRef: React.MutableRefObject<BottomSheetModal>;
  status: string;
}

export const OrderStatusHistoryModal: React.FC<
  OrderStatusHistoryModalProps
> = ({ bottomSheetModalRef, status }) => {
  const backdropComponent = React.useCallback(() => <BlurBackground />, []);
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={1}
      snapPoints={snapPoints}
      backdropComponent={backdropComponent}
    >
      <OrderStatusHistoryModalView
        onPress={handleCloseModalPress}
        status={status}
      />
    </BottomSheetModal>
  );
};
