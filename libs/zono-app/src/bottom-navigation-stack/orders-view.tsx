import { useFocusEffect } from '@react-navigation/native';
import {
  ListInputItemOptions,
  OrderData,
  RecentSearchTypes,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  useAppSelector,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useCallback, useEffect } from 'react';
import { getSelectedFilterIds } from '../helpers';
import { ActivityIndicator, FlatList } from 'react-native';
import { colors, globalStyles } from '../styles';
import { LatestOrderCard } from './latest-order-card';
import { SortField, ZONOAPPROUTES } from '../constants';
import _ from 'lodash';
import { SearchView } from '../common';

interface OrdersViewProps {
  sortField: SortField;
  searchView?: boolean;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  sortField,
  searchView = false,
}) => {
  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [pageNo, setPageNo] = React.useState(1);
  const searchTerm = useAppSelector(getSearchKey);
  const pageSize = 20;
  const dateSelectionRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const handleEndReached = () => {
    if (
      !_.isEmpty(ordersResponse?.data) &&
      searchTerm === '' &&
      Object.keys(appliedFilters)?.length === 0
    ) {
      setPageNo(pageNo + 1);
    }
  };

  useEffect(() => {
    fetchOrders({
      params: {
        customerWorkspaceId: selectedPrincipal.workspaceId,
        workspaceId: selectedPrincipal.principalWorkspaceId,
      },
      body: {
        workspaceId: selectedPrincipal.principalWorkspaceId,
        customerId: selectedPrincipal.inviteId,
        pageNo: pageNo,
        pageSize: pageSize,
        sortBy: sortField.field,
        sortDirection: sortField.direction,
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(dateSelectionRange?.startDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        filterModel: {
          divisionIds: getSelectedFilterIds(
            appliedFilters,
            ListInputItemOptions.divisions
          ),
          cfaIds: getSelectedFilterIds(
            appliedFilters,
            ListInputItemOptions.cfa
          ),
          status: getSelectedFilterIds(
            appliedFilters,
            ListInputItemOptions.orderStatus
          ),
        },
        searchKeyword: searchTerm,
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0 ? true : false,
    });
  }, [appliedFilters, selectedPrincipal, pageNo, searchTerm, sortField]);

  //   useFocusEffect(
  //     useCallback(() => {
  //       fetchOrders({
  //         params: {
  //           customerWorkspaceId: selectedPrincipal.workspaceId,
  //           workspaceId: selectedPrincipal.principalWorkspaceId,
  //         },
  //         body: {
  //           workspaceId: selectedPrincipal.principalWorkspaceId,
  //           customerId: selectedPrincipal.inviteId,
  //           pageNo: pageNo,
  //           pageSize: pageSize,
  //           sortBy: sortField.field,
  //           sortDirection: sortField.direction,
  //           includeSummary: true,
  //           includeInvoice: true,
  //           includeProductInfo: true,
  //           includeCFA: true,
  //           includeDivision: true,
  //           includeStatus: true,
  //           startDate: moment(dateSelectionRange?.startDate?.toString()).format(
  //             'YYYY-MM-DD'
  //           ),
  //           endDate: moment(dateSelectionRange?.endDate?.toString()).format(
  //             'YYYY-MM-DD'
  //           ),
  //           filterModel: {
  //             divisionIds: getSelectedFilterIds(
  //               appliedFilters,
  //               ListInputItemOptions.divisions
  //             ),
  //             cfaIds: getSelectedFilterIds(
  //               appliedFilters,
  //               ListInputItemOptions.cfa
  //             ),
  //             status: getSelectedFilterIds(
  //               appliedFilters,
  //               ListInputItemOptions.orderStatus
  //             ),
  //           },
  //           searchKeyword: searchTerm,
  //         },
  //         dispatchFilters:
  //           Object.keys(appliedFilters)?.length === 0 ? true : false,
  //       });
  //     }, [appliedFilters, selectedPrincipal, pageNo, searchTerm, sortField])
  //   );

  if (searchView) {
    <SearchView<OrderData>
      recentSearchType={RecentSearchTypes.ORDERS}
      searchedResponseItems={ordersResponse?.data?.order}
      isLoading={ordersResponse?.isLoading}
      searchListElement={(item: OrderData) => (
        <LatestOrderCard
          orderItem={item}
          onPress={(id) => {
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
              screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
              params: { id: id },
            });
          }}
          isLatest={false}
        />
      )}
    />;
  }

  return pageNo === 1 && ordersResponse?.isLoading ? (
    <ActivityIndicator
      color={colors['lightTheme'].grey75Opacity}
      size={'large'}
      style={[globalStyles.height100]}
    />
  ) : (
    <FlatList
      data={ordersResponse?.data?.order ?? []}
      style={[globalStyles.mH12]}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <LatestOrderCard
          orderItem={item}
          onPress={(id) => {
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
              screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
              params: { id: id },
            });
          }}
          isLatest={false}
        />
      )}
      onEndReached={() => handleEndReached()}
      onEndReachedThreshold={0.0001}
    />
  );
};
