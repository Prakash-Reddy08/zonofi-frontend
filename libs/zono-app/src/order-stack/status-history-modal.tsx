import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { BlurBackground } from '../common';
import { StatusHistoryModalView } from './status-history-modal-view';

interface StatusHistoryModalProps {
  bottomSheetModalRef: React.MutableRefObject<BottomSheetModal>;
  status: string;
  type?: 'order' | 'returns';
}

export const StatusHistoryModal: React.FC<StatusHistoryModalProps> = ({
  bottomSheetModalRef,
  status,
  type = 'order',
}) => {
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
      <StatusHistoryModalView
        onPress={handleCloseModalPress}
        status={status}
        type={type}
      />
    </BottomSheetModal>
  );
};
