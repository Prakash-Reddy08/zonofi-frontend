import React from 'react';
import { Text, View } from '../../common';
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
  OrderSearchParameter,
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
  searchParameter: OrderSearchParameter;
  searchResult: Invoice[];
  dataToRender: Invoice[];
  onInvoiceItemPress: (invoice: Invoice) => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  pageNo: number;
  isPageLoading: boolean;
  setSelectInvoice?: React.Dispatch<React.SetStateAction<boolean>>;
  handleSendBulkInvoice: () => void;
  showSelection?: boolean;
  selectionModeEnabled?: boolean;
}

export const InvoiceList: React.FC<InvoiceScreenProps> = ({
  isLoading,
  invoiceData,
  chips,
  searchParameter,
  searchResult,
  dataToRender,
  onInvoiceItemPress,
  lastItemRef,
  pageNo,
  isPageLoading,
  setSelectInvoice,
  showSelection,
  selectionModeEnabled = false,
}) => {
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);

  return isLoading ? (
    <ListSkeleton />
  ) : (
    <>
      <ChipFilters sections={chips} />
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
          <>
            {['invoiceId', 'customerId'].includes(
              searchParameter?.parameterId,
            ) &&
              searchParameter?.value.length > 0 &&
              searchResult && (
                <Text className="invoice-list-content-search-result font-regular">
                  {searchResult?.length} result
                  {searchResult?.length > 1 ? 's' : ''} found for "
                  <Text className="font-semibold">
                    {searchParameter?.value}
                  </Text>
                  "
                </Text>
              )}

            {(dataToRender as Invoice[])?.map((invoiceItem: Invoice) => (
              <InvoiceCard
                key={invoiceItem.id}
                invoiceItem={invoiceItem}
                onInvoiceItemPress={onInvoiceItemPress}
                showSelection={showSelection}
                setSelectInvoice={setSelectInvoice}
                selectionModeEnabled={selectionModeEnabled}
              />
            ))}
          </>
        )}

        <View ref={lastItemRef} />
        {pageNo > 1 && isPageLoading && <SpinnerLoader />}
      </View>
    </>
  );
};
