import React from 'react';
import { TrackPOCard } from './track-po-card';
import {
  PoFile,
  RecentSearchTypes,
  getSearchKey,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useListPoOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import moment from 'moment';
import { SortDirection } from '../constants';

interface TrackPOSearchView {
  navigateToPODetails: (id: string) => void;
}

export const TrackPOSearchView: React.FC<TrackPOSearchView> = ({
  navigateToPODetails,
}) => {
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const sortField = {
    field: 'orderDate',
    direction: SortDirection.DESCENDING,
  };
  const dateSelectionRange = {
    startDate: moment().subtract(30, 'days').format('YYYY-MM-DD'),
    endDate: moment().format('YYYY-MM-DD'),
  };
  const [fetchPo, poResponse] = useListPoOrdersMutation();

  React.useEffect(() => {
    if (searchTerm.length > 2) {
      fetchPo({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          pageNo: 1,
          pageSize: 20,
          sortDirection: sortField.direction,
          sortBy: sortField.field,
          includeSummary: true,
          startDate: dateSelectionRange?.startDate,
          endDate: dateSelectionRange?.endDate,
          searchKey: searchTerm,
        },
      });
    }
  }, [searchTerm]);

  return (
    <SearchView<PoFile>
      recentSearchType={RecentSearchTypes.ORDERS}
      searchedResponseItems={poResponse?.data?.files}
      isLoading={poResponse?.isLoading}
      recordsFound={poResponse?.data?.files?.length}
      searchListElement={(item: PoFile) => (
        <TrackPOCard
          onPress={navigateToPODetails}
          item={item}
          showDownloadButton={false}
        />
      )}
    />
  );
};
