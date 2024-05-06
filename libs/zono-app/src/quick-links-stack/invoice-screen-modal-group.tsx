import React, { Ref, forwardRef } from 'react';
import { RNSmartFilter } from '../smart-filter';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { DateRange, ScreenHeaderModalGroupRefObject } from '../types';
import { InvoiceSearchModal } from './invoice-search-modal';

interface InvoiceScreenModalGroupProps {
  dateRange: DateRange;
}

export const InvoiceScreenModalGroup = forwardRef(
  (
    props: InvoiceScreenModalGroupProps,
    ref: Ref<ScreenHeaderModalGroupRefObject>
  ) => {
    const { dateRange } = props;

    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);

    const showFilterModal = React.useCallback(() => {
      filterRef.current?.present();
    }, []);

    const showSearchModal = React.useCallback(() => {
      searchRef.current?.present();
    }, []);

    React.useImperativeHandle(ref, () => ({
      showFilterModal,
      showSearchModal,
    }));

    return (
      <React.Fragment>
        <InvoiceSearchModal ref={searchRef} dateRange={dateRange} />
        <RNSmartFilter
          ref={filterRef}
          listInputItemOptions={[ListInputItemOptions.invoiceStatus]}
        />
      </React.Fragment>
    );
  }
);
