import React from 'react';
import {
  Invoice,
  RecentSearchTypes,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import { DateRange } from '../types';
import { InvoiceInfoCard } from './invoice-info-card';

interface InvoiceSearchViewProps {
  dateRange: DateRange;
}

export const InvoiceSearchView: React.FC<InvoiceSearchViewProps> = ({
  dateRange,
}) => {
  const [fetchInvoice, fetchInvoiceInvoiceResponse] =
    useLazyGetInvoiceListQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const searchKey = useAppSelector(getSearchKey);
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    if (searchKey?.length > 2) {
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        searchKey: searchKey,
      });
    }
  }, [dateRange, searchKey]);

  return (
    <SearchView<Invoice>
      recentSearchType={RecentSearchTypes.Invoice}
      searchedResponseItems={fetchInvoiceInvoiceResponse?.data?.invoices}
      isLoading={
        fetchInvoiceInvoiceResponse?.isLoading ||
        fetchInvoiceInvoiceResponse.isFetching
      }
      recordsFound={fetchInvoiceInvoiceResponse?.data?.invoices?.length}
      searchListElement={(item: Invoice) => <InvoiceInfoCard item={item} />}
    />
  );
};
