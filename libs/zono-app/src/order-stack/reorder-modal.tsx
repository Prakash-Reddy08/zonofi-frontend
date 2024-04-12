import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { BottomSheetModalWrapper, ReorderHeader } from '../common';

interface ReorderModalProps {
  bottomSheetModalRef: React.MutableRefObject<BottomSheetModal>;
  status?: string;
  type?: 'order' | 'returns';
}

export const ReorderModal: React.FC<ReorderModalProps> = ({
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
      <ReorderHeader handleCloseModalPress={() => null} />
    </BottomSheetModalWrapper>
  );
};
