import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { hasAppliedFilters, SmartFilter } from '../smart-filter';
import {
  FilterSelectionItemOptions,
  ScreenHeaderModalGroupRefObject,
  SmartFilterRef,
} from '../types';
import { InvoiceSearchModal } from './invoice-search-modal';

interface InvoiceScreenModalGroupProps {}

export const InvoiceScreenModalGroup = forwardRef(
  (
    props: InvoiceScreenModalGroupProps,
    ref: Ref<ScreenHeaderModalGroupRefObject>
  ) => {
    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);
    const appliedFilters = useAppSelector(
      getMobileAppliedFilterByScreen(MobileSiftScreen.INVOICES)
    );

    const isFilterApplied = hasAppliedFilters(
      MobileSiftScreen.INVOICES,
      appliedFilters,
      [ListFilterKeys.InvoiceStatus, ListFilterKeys.Customers]
    );
    const showFilterModal = React.useCallback(() => {
      filterRef.current?.openFilterModal();
    }, []);

    const showAppliedFilterModal = React.useCallback(
      (filter: FilterSelectionItemOptions) => {
        filterRef.current?.setFilterPage(filter);
        filterRef.current?.openFilterModal();
      },
      []
    );
    const showSearchModal = React.useCallback(() => {
      searchRef.current?.present();
    }, []);

    React.useImperativeHandle(ref, () => ({
      showFilterModal,
      showAppliedFilterModal,
      showSearchModal,
      showDownloadModal: () => {},
    }));

    return (
      <React.Fragment>
        <InvoiceSearchModal ref={searchRef} />
        <SmartFilter
          ref={filterRef}
          screen={MobileSiftScreen.INVOICES}
          listFilterFields={[ListFilterKeys.InvoiceStatus]}
          hideFilters={
            isFilterApplied
              ? []
              : [ListFilterKeys.InvoiceStatus, ListFilterKeys.Customers]
          }
        />
      </React.Fragment>
    );
  }
);
