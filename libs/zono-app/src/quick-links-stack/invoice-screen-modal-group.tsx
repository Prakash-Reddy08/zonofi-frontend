import React, { Ref, forwardRef } from 'react';
import { SmartFilter } from '../smart-filter';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  DateRangeInString,
  ScreenHeaderModalGroupRefObject,
  SmartFilterRef,
} from '../types';
import { InvoiceSearchModal } from './invoice-search-modal';
import { ListFilterKeys, MobileSiftScreen } from '@zonofi/seller-rtk-store';

interface InvoiceScreenModalGroupProps {
  dateRange: DateRangeInString;
}

export const InvoiceScreenModalGroup = forwardRef(
  (
    props: InvoiceScreenModalGroupProps,
    ref: Ref<ScreenHeaderModalGroupRefObject>
  ) => {
    const { dateRange } = props;

    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);

    const showFilterModal = React.useCallback(() => {
      filterRef.current?.openFilterModal();
    }, []);

    const showSearchModal = React.useCallback(() => {
      searchRef.current?.present();
    }, []);

    React.useImperativeHandle(ref, () => ({
      showFilterModal,
      showSearchModal,
      showDownloadModal: () => {},
    }));

    return (
      <React.Fragment>
        <InvoiceSearchModal ref={searchRef} dateRange={dateRange} />
        <SmartFilter
          ref={filterRef}
          screen={MobileSiftScreen.INVOICES}
          listFilterFields={[ListFilterKeys.InvoiceStatus]}
          hideFilters={[ListFilterKeys.InvoiceStatus, ListFilterKeys.Customers]}
        />
      </React.Fragment>
    );
  }
);
