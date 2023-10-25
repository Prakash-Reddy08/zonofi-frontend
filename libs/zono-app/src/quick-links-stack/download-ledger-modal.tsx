import React, { Ref, forwardRef } from 'react';
import { BlurBackground } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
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

    const snapPoints = React.useMemo(() => ['25%'], []);

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={{ height: 0 }}
        backdropComponent={() => <BlurBackground />}
      >
        <DownloadLedgerView
          onClose={() => ref?.current?.close()}
          dateRange={dateRange}
        />
      </BottomSheetModal>
    );
  }
);
