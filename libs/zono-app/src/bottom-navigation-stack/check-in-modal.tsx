import {
  BottomSheetModal,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { MutableRefObject, Ref, forwardRef } from 'react';
import { StyleSheet } from 'react-native';
import { colors } from '../styles';
import { CheckInModalView } from './check-in-modal-view';
import { BottomSheetModalWrapper } from '../common';
import { CheckinModalType } from '../types';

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
  }
);

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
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
