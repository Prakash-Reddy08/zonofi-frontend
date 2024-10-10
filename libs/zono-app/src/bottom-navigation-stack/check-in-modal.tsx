import {
  BottomSheetModal,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { MutableRefObject, forwardRef } from 'react';
import { BottomSheetModalWrapper } from '../common';
import { CheckinModalType } from '../types';
import { CheckInModalView } from './check-in-modal-view';

interface CheckInModalProps {
  type: CheckinModalType;
}

export const CheckInModal = forwardRef(
  (props: CheckInModalProps, ref: MutableRefObject<BottomSheetModal>) => {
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
          ref.current.close();
        }}
        enableContentPanningGesture={false}
        enableOverDrag={false}
      >
        <CheckInModalView
          type={props.type}
          close={() => {
            ref.current.close();
          }}
          handleContentLayout={handleContentLayout}
        />
      </BottomSheetModalWrapper>
    );
});
