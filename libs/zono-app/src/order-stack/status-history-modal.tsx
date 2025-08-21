import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper } from '../common';
import { StatusHistoryModalView } from './status-history-modal-view';

interface StatusHistoryModalProps {
  status: string;
  type?: 'order' | 'returns';
}

export const StatusHistoryModal = React.forwardRef(
  (
    { status, type = 'order' }: StatusHistoryModalProps,
    ref: Ref<BottomSheetModal>,
  ) => {
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);

    const handleCloseModalPress = React.useCallback(() => {
      ref?.current?.close();
    }, []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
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
  },
);
