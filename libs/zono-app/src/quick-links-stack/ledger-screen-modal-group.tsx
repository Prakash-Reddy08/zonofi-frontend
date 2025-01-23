import React, { Ref, forwardRef } from 'react';
import { LedgerSearchModal } from './ledger-search-modal';
import { SmartFilter } from '../smart-filter';
import { DownloadLedgerModal } from './download-ledger-modal';
import { ListFilterKeys, MobileSiftScreen } from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  DateRangeInString,
  ScreenHeaderModalGroupRefObject,
  SmartFilterRef,
} from '../types';

interface LedgerScreenModalGroupProps {
  dateRange: DateRangeInString;
}

export const LedgerScreenModalGroup = forwardRef(
  (
    props: LedgerScreenModalGroupProps,
    ref: Ref<ScreenHeaderModalGroupRefObject>
  ) => {
    const { dateRange } = props;

    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);
    const downloadRef = React.useRef<BottomSheetModal>(null);

    const showFilterModal = React.useCallback(() => {
      filterRef.current?.openFilterModal();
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
        <SmartFilter
          ref={filterRef}
          screen={MobileSiftScreen.LEDGER}
          listFilterFields={[ListFilterKeys.LedgerTransaction]}
          hideFilters={[ListFilterKeys.LedgerTransaction]}
        />
        <DownloadLedgerModal ref={downloadRef} dateRange={dateRange} />
      </React.Fragment>
    );
  }
);
