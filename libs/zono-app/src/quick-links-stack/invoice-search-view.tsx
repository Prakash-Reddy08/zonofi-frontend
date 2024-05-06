import React from 'react';
import {
  Invoice,
  RecentSearchTypes,
  getSearchKey,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetInvoicesMutation,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import moment from 'moment';
import { DateRange } from '../types';
import { InvoiceInfoCard } from './invoice-info-card';

interface InvoiceSearchViewProps {
  dateRange: DateRange;
}

export const InvoiceSearchView: React.FC<InvoiceSearchViewProps> = ({
  dateRange,
}) => {
  const [fetch, response] = useGetInvoicesMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const searchKey = useAppSelector(getSearchKey);

  React.useEffect(() => {
    if (searchKey?.length > 2) {
      fetch({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        inviteId: selectedPrincipal?.inviteId,
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
        pageNo: 1,
        pageSize: 20,
        searchKey: searchKey,
      });
    }
  }, [dateRange, searchKey]);

  return (
    <SearchView<Invoice>
      recentSearchType={RecentSearchTypes.Invoice}
      searchedResponseItems={response?.data?.invoices}
      isLoading={response?.isLoading}
      recordsFound={response?.data?.invoices?.length}
      searchListElement={(item: Invoice) => <InvoiceInfoCard item={item} />}
    />
  );
};
