import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper } from '../common';
import { colors, globalStyles } from '../styles';
import {
  dispatch,
  updateReOrderProductList,
  updateReOrderProductsSelectedList,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ReorderDetails } from './reorder-selection-details';
import React from 'react';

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
    dispatch(updateReOrderProductList([]));
    dispatch(updateReOrderProductsSelectedList([]));
  }, []);

  return (
    <BottomSheetModalWrapper
      ref={bottomSheetModalRef}
      index={1}
      onDismiss={() => {
        dispatch(updateReOrderProductList([]));
        dispatch(updateReOrderProductsSelectedList([]));
      }}
      snapPoints={snapPoints}
      activeOffsetY={[-250, 250]}
      style={[
        {
          backgroundColor: colors['lightTheme'].background,
        },
        globalStyles.borderRd20,
      ]}
    >
      <ReorderDetails handleCloseModalPress={() => handleCloseModalPress()} />
    </BottomSheetModalWrapper>
  );
};
