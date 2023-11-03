import React from 'react';
import { LedgerInfoCard } from './ledger-info-card';
import {
  PartyAccountBook,
  RecentSearchTypes,
  getSearchKey,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetCustomerLedgerMutation,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import moment from 'moment';

interface LedgerSearchViewProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export const LedgerSearchView: React.FC<LedgerSearchViewProps> = ({
  dateRange,
}) => {
  const [fetch, response] = useGetCustomerLedgerMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const searchKey = useAppSelector(getSearchKey);

  React.useEffect(() => {
    if (searchKey?.length > 2) {
      fetch({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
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
    <SearchView<PartyAccountBook>
      recentSearchType={RecentSearchTypes.LEDGER}
      searchedResponseItems={response?.data?.partyAccountBook}
      isLoading={response?.isLoading}
      searchListElement={(item: PartyAccountBook) => (
        <LedgerInfoCard item={item} />
      )}
    />
  );
};
