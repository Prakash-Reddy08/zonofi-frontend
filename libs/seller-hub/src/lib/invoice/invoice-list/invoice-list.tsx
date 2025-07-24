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
import { Invoice, OrderSearchParameter } from '@zonofi/zono-money-store';

interface InvoiceScreenProps {
  isLoading: boolean;
  invoiceData: Invoice[];
  chips: {
    items: {
      id: string;
      value: string;
      selected: boolean;
    }[];
    onItemPress: () => void;
  }[];
  emptyStateMap: Record<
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
}

export const InvoiceList: React.FC<InvoiceScreenProps> = ({
  isLoading,
  invoiceData,
  chips,
  emptyStateMap,
  lastPath,
  searchParameter,
  searchResult,
  dataToRender,
  onInvoiceItemPress,
  lastItemRef,
  pageNo,
  isPageLoading,
}) => {
  return isLoading ? (
    <ListSkeleton />
  ) : (
    <>
      <ChipFilters sections={chips} />
      <View className="invoice-list-content">
        {isEmpty(invoiceData) && (
          <EmptyStateView
            imageSrc={emptyStateMap[lastPath as string]?.image}
            message={emptyStateMap[lastPath as string]?.message}
          />
        )}
        {['invoiceId', 'customerId'].includes(searchParameter?.parameterId) &&
          searchParameter?.value.length > 0 &&
          searchResult && (
            <Text className="invoice-list-content-search-result font-regular">
              {searchResult?.length} result
              {searchResult?.length > 1 ? 's' : ''} found for "
              <Text className="font-semibold">{searchParameter?.value}</Text>"
            </Text>
          )}

        {(dataToRender as Invoice[])?.map((invoiceItem: Invoice) => (
          <InvoiceCard
            key={invoiceItem.id}
            invoiceItem={invoiceItem}
            onInvoiceItemPress={onInvoiceItemPress}
          />
        ))}

        <View ref={lastItemRef} />
        {pageNo > 1 && isPageLoading && <SpinnerLoader />}
      </View>
    </>
  );
};
