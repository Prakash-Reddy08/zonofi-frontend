import React, { useCallback, useEffect, useState } from 'react';
import {
  Invoice,
  RecentSearchTypes,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import { DateRange } from '../types';
import { InvoiceInfoCard } from './invoice-info-card';

interface InvoiceSearchViewProps {
  dateRange?: DateRange;
  screen?: string;
  requiredThirdSection?: React.ReactNode;
  allItems?: Invoice[];
  handleAllItemsUpdate?: (items: Invoice[]) => void;
}

export const InvoiceSearchView: React.FC<InvoiceSearchViewProps> = ({
  dateRange,
  screen = '',
  requiredThirdSection,
  allItems = [],
  handleAllItemsUpdate = () => {},
}) => {
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  const [selectedInvoices, setSelectedInvoices] = useState<Invoice[]>(allItems);

  React.useEffect(() => {
    if (searchKey?.length > 2) {
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        searchKey: searchKey,
      });
    }
  }, [dateRange, searchKey]);

  useEffect(() => {
    if (fetchInvoiceResponse.isSuccess && fetchInvoiceResponse.data) {
      if (screen === 'payment') {
        const newInvoices = fetchInvoiceResponse.data.invoices.map(
          (invoice) => ({
            ...invoice,
            isSelected: selectedInvoices.some(
              (existingItem) => existingItem.id === invoice.id
            ),
          })
        );
        setInvoiceList(newInvoices);
      } else {
        setInvoiceList(fetchInvoiceResponse.data.invoices);
      }
    }
  }, [fetchInvoiceResponse, selectedInvoices, dateRange]);

  const onPaymentInvoicePress = useCallback(
    (item: Invoice) => {
      setSelectedInvoices((prevSelected) => {
        const itemExists = prevSelected.some(
          (selectedItem) => selectedItem.id === item.id
        );
        const updatedSelected = itemExists
          ? prevSelected.filter((selectedItem) => selectedItem.id !== item.id)
          : [...prevSelected, item];

        setInvoiceList((prevList) =>
          prevList.map((invoice) => ({
            ...invoice,
            isSelected: updatedSelected.some(
              (selectedItem) => selectedItem.id === invoice.id
            ),
          }))
        );

        handleAllItemsUpdate(updatedSelected);
        return updatedSelected;
      });
    },
    [handleAllItemsUpdate]
  );

  const renderInvoiceInfoCard = useCallback(
    (item: Invoice) => (
      <InvoiceInfoCard
        key={item.id}
        item={item}
        screen={screen}
        onPaymentInvoicePress={
          screen === 'payment' ? () => onPaymentInvoicePress(item) : undefined
        }
        requiredThirdSection={requiredThirdSection}
      />
    ),
    [screen, onPaymentInvoicePress, requiredThirdSection]
  );

  return (
    <SearchView<Invoice>
      recentSearchType={RecentSearchTypes.Invoice}
      searchedResponseItems={invoiceList ?? []}
      isLoading={
        fetchInvoiceResponse?.isLoading || fetchInvoiceResponse.isFetching
      }
      recordsFound={fetchInvoiceResponse?.data?.invoices?.length}
      searchListElement={renderInvoiceInfoCard}
    />
  );
};
