import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper } from '../common';
import { colors, globalStyles } from '../styles';
import {
  dispatch,
  updateReOrderProductList,
  updateReOrderProductsSelectedList,
} from '@zonofi/seller-rtk-store';
import { ReorderDetails } from './reorder-selection-details';

interface ReorderModalProps {}

export const ReorderModal = React.forwardRef(
  (props: ReorderModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);

    const handleCloseModalPress = React.useCallback(() => {
      ref?.current?.close();
      dispatch(updateReOrderProductList([]));
      dispatch(updateReOrderProductsSelectedList([]));
    }, []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={1}
        onDismiss={() => {
          dispatch(updateReOrderProductList([]));
          dispatch(updateReOrderProductsSelectedList([]));
        }}
        snapPoints={snapPoints}
        activeOffsetY={[-250, 250]}
        style={[
          { backgroundColor: colors['lightTheme'].background },
          globalStyles.borderRd20,
        ]}
      >
        <ReorderDetails handleCloseModalPress={() => handleCloseModalPress()} />
      </BottomSheetModalWrapper>
    );
  },
);
