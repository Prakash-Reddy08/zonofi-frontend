import React, { Ref, forwardRef } from 'react';
import { BlurBackground } from '../common';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { globalStyles } from '../styles';
import { DownloadLedgerView } from './download-ledger-view';

interface DownloadLedgerModalProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}
export const DownloadLedgerModal = forwardRef(
  (props: DownloadLedgerModalProps, ref: Ref<BottomSheetModal>) => {
    const { dateRange } = props;

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        backdropComponent={() => <BlurBackground />}
      >
        <BottomSheetView
          style={[globalStyles.flex1]}
          onLayout={handleContentLayout}
        >
          <DownloadLedgerView
            onClose={() => ref?.current?.close()}
            dateRange={dateRange}
          />
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);
