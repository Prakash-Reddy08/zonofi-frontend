import { Ref, forwardRef } from 'react';
import { OrderDetailsModalGroupRefObject } from '../types';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { RNSmartFilter } from '../smart-filter';
import { OrderDetailsSearchModal } from './order-details-search-modal';
import {
  LineData,
  OrderInvoice,
  POLines,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { StatusHistoryModal } from './status-history-modal';
import { InvoiceDownloadModal } from './invoice-download-modal';
import { ReorderModal } from './reorder-modal';

interface OrderDetailsModalGroupProps {
  variant: 'order' | 'po';
  data: LineData[] | POLines[];
  renderSearchItem: (item: LineData | POLines, index?: number) => JSX.Element;
  status?: string;
  id: string;
  invoices: OrderInvoice[];
  orderNumber: string;
  orderFileName: string;
}

export const OrderDetailsModalGroup = forwardRef(
  (
    props: OrderDetailsModalGroupProps,
    ref: Ref<OrderDetailsModalGroupRefObject>
  ) => {
    const {
      variant,
      data,
      renderSearchItem,
      status,
      id,
      invoices,
      orderNumber,
      orderFileName,
    } = props;

    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);
    const downloadRef = React.useRef<BottomSheetModal>(null);
    const statusHistoryRef = React.useRef<BottomSheetModal>(null);
    const reorderRef = React.useRef<BottomSheetModal>(null);

    const showSearchModal = () => searchRef?.current?.present();
    const showFilterModal = () => filterRef?.current?.present();
    const showDownloadModal = () => downloadRef?.current?.present();
    const showStatusHistory = () => statusHistoryRef?.current?.present();
    const showReorderHistory = () => reorderRef?.current?.present();

    React.useImperativeHandle(ref, () => ({
      showDownloadModal,
      showFilterModal,
      showSearchModal,
      showStatusHistory,
      showReorderHistory,
    }));

    return (
      <React.Fragment>
        <InvoiceDownloadModal
          ref={downloadRef}
          invoices={invoices}
          orderNo={orderNumber}
          summaryFileName={orderFileName}
          variant={variant}
          selectedId={id}
        />
        <StatusHistoryModal
          bottomSheetModalRef={statusHistoryRef}
          status={status}
        />
        <ReorderModal bottomSheetModalRef={reorderRef} />
        <OrderDetailsSearchModal
          ref={searchRef}
          data={data}
          variant={variant}
          renderSearchItem={renderSearchItem}
        />
        <RNSmartFilter
          ref={filterRef}
          listInputItemOptions={[
            ListInputItemOptions.divisions,
            ListInputItemOptions.invoice,
            ListInputItemOptions.scheme,
          ]}
        />
      </React.Fragment>
    );
  }
);
