import React, { Ref, forwardRef } from 'react';
import { LedgerSearchModal } from './ledger-search-modal';
import { RNSmartFilter } from '../smart-filter';
import { DownloadLedgerModal } from './download-ledger-modal';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { LedgerScreenModalGroupRefObject } from '../types';

interface LedgerScreenModalGroupProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export const LedgerScreenModalGroup = forwardRef(
  (
    props: LedgerScreenModalGroupProps,
    ref: Ref<LedgerScreenModalGroupRefObject>
  ) => {
    const { dateRange } = props;

    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);
    const downloadRef = React.useRef<BottomSheetModal>(null);

    const showFilterModal = React.useCallback(() => {
      filterRef.current?.present();
    }, []);

    const showSearchModal = React.useCallback(() => {
      searchRef.current?.present();
    }, []);

    const showDownloadModal = React.useCallback(() => {
      downloadRef.current?.present();
    }, []);

    React.useImperativeHandle(ref, () => ({
      showFilterModal,
      showSearchModal,
      showDownloadModal,
    }));

    return (
      <React.Fragment>
        <LedgerSearchModal ref={searchRef} dateRange={dateRange} />
        <RNSmartFilter
          ref={filterRef}
          listInputItemOptions={[ListInputItemOptions.ledgerTransactionType]}
        />
        <DownloadLedgerModal ref={downloadRef} dateRange={dateRange} />
      </React.Fragment>
    );
  }
);
