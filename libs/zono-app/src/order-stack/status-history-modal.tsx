import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { BottomSheetModalWrapper } from '../common';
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
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);

  return (
    <BottomSheetModalWrapper
      ref={bottomSheetModalRef}
      index={1}
      snapPoints={snapPoints}
      activeOffsetY={[-250, 250]}
    >
      <StatusHistoryModalView
        onPress={handleCloseModalPress}
        status={status}
        type={type}
      />
    </BottomSheetModalWrapper>
  );
};
