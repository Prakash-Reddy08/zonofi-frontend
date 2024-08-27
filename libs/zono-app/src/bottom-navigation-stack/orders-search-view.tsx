import React from 'react';
import { SearchView } from '../common';
import {
  OrderData,
  RecentSearchTypes,
  SortDirection,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetLoggedInUserType,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { LatestOrderCard } from './latest-order-card';
import moment from 'moment';
import { ZONOAPPROUTES } from '../constants';
import { InviteUserType } from '../types';

interface OrdersSearchViewProps {
  navigateToOrderDetails: (
    orderId: number,
    poFileId?: string,
    importSource?: string,
    customerId?: string
  ) => void;
  parentScreenType?: string;
}

export const OrdersSearchView: React.FC<OrdersSearchViewProps> = ({
  navigateToOrderDetails,
  parentScreenType,
}) => {
  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const isNotDistributor = useGetLoggedInUserType() !== InviteUserType.DISTRIBUTOR;
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const sortField = {
    field: 'orderDate',
    direction: SortDirection.DESCENDING,
  };
  const dateSelectionRange = {
    startDate: moment().subtract(30, 'days').format().toString(),
    endDate: moment().endOf('day').format().toString(),
  };

  React.useEffect(() => {
    if (searchTerm.length > 2) {
      fetchOrders({
        params: {
          customerWorkspaceId: selectedPrincipal?.workspaceId,
          workspaceId: isNotDistributor
            ? workspaceId
            : selectedPrincipal?.principalWorkspaceId,
        },
        body: {
          workspaceId: isNotDistributor
            ? workspaceId
            : selectedPrincipal?.principalWorkspaceId,
          customerId: selectedPrincipal?.inviteId,
          pageNo: 1,
          pageSize: 20,
          skip: 1,
          sortBy: sortField.field,
          sortDirection: sortField.direction,
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
          includeStatus: true,
          startDate: moment(dateSelectionRange?.startDate?.toString())
            .format()
            .toString(),
          endDate: moment(dateSelectionRange?.endDate?.toString())
            .format()
            .toString(),
          searchKeyword: searchTerm,
        },
        dispatchFilters: false,
      });
    }
  }, [searchTerm]);

  return (
    <SearchView<OrderData>
      recentSearchType={RecentSearchTypes.ORDERS}
      searchedResponseItems={ordersResponse?.data?.order}
      isLoading={ordersResponse?.isLoading}
      recordsFound={ordersResponse?.data?.order?.length}
      searchListElement={(item: OrderData, index) => (
        <LatestOrderCard
          orderItem={item}
          onPress={navigateToOrderDetails}
          isLatest={false}
          isShowCustomerName={parentScreenType === ZONOAPPROUTES.DAYBOOK_SCREEN}
        />
      )}
    />
  );
};
