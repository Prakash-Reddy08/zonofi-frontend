import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { hasAppliedFilters, SmartFilter } from '../../smart-filter';
import {
  FilterSelectionItemOptions,
  ScreenHeaderModalGroupRefObject,
  SmartFilterRef,
} from '../../types';
import { DownloadLedgerModal } from './download-ledger-modal';
import { LedgerSearchModal } from './ledger-search-modal';

interface LedgerScreenModalGroupProps {}

export const LedgerScreenModalGroup = forwardRef(
  (
    props: LedgerScreenModalGroupProps,
    ref: Ref<ScreenHeaderModalGroupRefObject>
  ) => {
    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);
    const downloadRef = React.useRef<BottomSheetModal>(null);
    const appliedFilters = useAppSelector(
      getMobileAppliedFilterByScreen(MobileSiftScreen.LEDGER)
    );

    const isFiltersApplied = hasAppliedFilters(
      MobileSiftScreen.LEDGER,
      appliedFilters,
      [ListFilterKeys.LedgerTransaction]
    );

    const showFilterModal = React.useCallback(() => {
      filterRef.current?.openFilterModal();
    }, []);

    const showSearchModal = React.useCallback(() => {
      searchRef.current?.present();
    }, []);

    const showDownloadModal = React.useCallback(() => {
      downloadRef.current?.present();
    }, []);

    const showAppliedFilterModal = React.useCallback(
      (filter: FilterSelectionItemOptions) => {
        filterRef?.current?.setFilterPage(filter);
        filterRef?.current?.openFilterModal();
      },
      []
    );

    React.useImperativeHandle(ref, () => ({
      showFilterModal,
      showSearchModal,
      showDownloadModal,
      showAppliedFilterModal,
    }));

    return (
      <React.Fragment>
        <LedgerSearchModal ref={searchRef} />
        <SmartFilter
          ref={filterRef}
          screen={MobileSiftScreen.LEDGER}
          listFilterFields={[ListFilterKeys.LedgerTransaction]}
          hideFilters={
            isFiltersApplied ? [] : [ListFilterKeys.LedgerTransaction]
          }
        />
        <DownloadLedgerModal ref={downloadRef} />
      </React.Fragment>
    );
  }
);
