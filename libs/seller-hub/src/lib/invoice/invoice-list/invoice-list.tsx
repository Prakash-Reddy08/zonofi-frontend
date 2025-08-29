import React from 'react';
import { View } from '../../common';
import {
  ChipFilters,
  EmptyStateView,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { isEmpty } from 'lodash';
import { InvoiceCard } from '../invoice-card';
import {
  getSelectedItemIds,
  Invoice,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { SVGS } from '../../assets';

interface InvoiceScreenProps {
  isLoading: boolean;
  invoiceData: Invoice[];
  chips: {
    items: {
      id: string;
      value: string;
      selected: boolean;
    }[];
    onItemPress: ({ id }: { id: string }) => void;
  }[];
  emptyStateMap?: Record<
    string,
    {
      image: string;
      message: string;
    }
  >;
  lastPath: string | undefined;
  onInvoiceItemPress: (invoice: Invoice) => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  pageNo: number;
  isPageLoading: boolean;
  setSelectInvoice?: React.Dispatch<React.SetStateAction<boolean>>;
  handleSendBulkInvoice: () => void;
  showSelection?: boolean;
  selectionModeEnabled?: boolean;
  searchKey: string;
  showSearch: boolean;
  onSearchCancel: () => void;
}

export const InvoiceList: React.FC<InvoiceScreenProps> = ({
  isLoading,
  invoiceData,
  chips,
  onInvoiceItemPress,
  lastItemRef,
  pageNo,
  isPageLoading,
  setSelectInvoice,
  showSelection,
  selectionModeEnabled = false,
  searchKey,
  showSearch,
  onSearchCancel,
}) => {
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);

  return isLoading ? (
    <ListSkeleton />
  ) : (
    <>
      <ChipFilters sections={chips} />
      {!showSearch && searchKey.length > 0 && (
        <div className="invoice-search-info font-regular">
          <div>
            RESULTS FOR{' '}
            <span className="font-semibold">{`"${searchKey}"`}</span>
          </div>
          <div className="clear-btn font-semibold" onClick={onSearchCancel}>
            CLEAR
          </div>
        </div>
      )}

      <View
        className={`invoice-list-content ${
          selectedInvoiceIds?.length > 0 ? 'invoice-list-content-selected' : ''
        }`}
      >
        {isEmpty(invoiceData) ? (
          <EmptyStateView
            imageSrc={SVGS.NoInvoicesFound}
            message={'No Invoices Found'}
          />
        ) : (
          invoiceData?.map((invoiceItem) => (
            <InvoiceCard
              key={invoiceItem.id}
              invoiceItem={invoiceItem}
              onInvoiceItemPress={onInvoiceItemPress}
              showSelection={showSelection}
              setSelectInvoice={setSelectInvoice}
              selectionModeEnabled={selectionModeEnabled}
            />
          ))
        )}

        <View ref={lastItemRef} />
        {pageNo > 1 && isPageLoading && <SpinnerLoader />}
      </View>
    </>
  );
};
