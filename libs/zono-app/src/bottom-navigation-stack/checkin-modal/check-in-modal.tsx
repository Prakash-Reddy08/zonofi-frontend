import {
  BottomSheetModal,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import { BottomSheetModalWrapper } from '../../common';
import { CheckInModalView } from './check-in-modal-view';

interface CheckInModalProps {}

export const CheckInModal = forwardRef<BottomSheetModal, CheckInModalProps>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={() => {
          ref?.current?.close();
        }}
        enableContentPanningGesture={false}
        enableOverDrag={false}
      >
        <CheckInModalView
          close={() => {
            ref?.current?.close();
          }}
          handleContentLayout={handleContentLayout}
        />
      </BottomSheetModalWrapper>
    );
  }
);
