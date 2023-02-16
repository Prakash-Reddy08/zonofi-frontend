import React, { useContext, useState } from 'react';
import { OrderList, OrderSummary } from '@zonofi/commerce-order-stack';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';

import {
  useAppSelector,
  useLazyListOrdersQuery,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import {
  isFetchBaseQueryError,
  LinearGradientCard,
  LoadingSpinner,
  SharedDataContext,
} from '@zonofi/shared';
import { View } from 'react-native';

export const OrderScreen: React.FC = () => {
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isDateRange, setIsDateRange] = useState(false);

  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  const [fetch, response] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState<string[]>([]);
  const [selectedFilters, setSelectedFilters] = React.useState<
    Map<string, string[]>
  >(new Map());
  const [searchText, setSearchText] = useState('');
  const [sortParams, setSortParams] = useState({
    sortBy: 'orderPlacedAt',
    sortOrder: 'DESC',
  });
  const [sortByOrderDate, setSortByOrderDate] = useState('DESC');
  const [sortByOrderValue, setSortByOrderValue] = useState('DESC');

  const handleSortBy = (value: string, type: string) => {
    setSortParams({ sortBy: type, sortOrder: value });
  };
  const { setSharedContext, sharedContext } = useContext(SharedDataContext);

  const navigate = useNavigate();

  React.useEffect(() => {
    if (
      response?.isError &&
      isFetchBaseQueryError(response.error) &&
      response.error.status === 401
    ) {
      setSharedContext &&
        setSharedContext({
          ...sharedContext,
          tokenExpired: true,
        });
    }
    if (!response?.isFetching) {
      setSharedContext &&
        setSharedContext({
          ...sharedContext,
          route: ROUTES.PRINCIPAL_ORDER_LIST,
          orderUpdated: false,
        });
    }
  }, [response]);

  React.useEffect(() => {
    let temp: string[] = [];
    if (selectedFilters.size > 0) {
      Array.from(selectedFilters.values()).map(
        (item) => (temp = [...temp, ...item])
      );
    }
    setFilters(temp);
  }, [selectedFilters]);

  React.useEffect(() => {
    //Incase of principal login customerWorkspaceId will be empty
    if (selectedPrincipal.sellerId) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageSize,
        sortBy: sortParams.sortBy,
        sortDirection: sortParams.sortOrder,
        includeSummary: true,
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
        searchKeyword: searchText,
        filter:
          filters.length > 0
            ? JSON.stringify({
              status: filters,
            })
            : '',
      });
    }
  }, [
    selectedPrincipal,
    dateSelectionRange?.startDate,
    dateSelectionRange?.endDate,
    pageNo,
    filters,
    searchText,
    sortParams,
  ]);

  return (
    <LinearGradientCard cardStyle={{ flex: 1 }}>
      {response?.isFetching ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <OrderSummary
            totalRecords={response?.data?.totalRecords ?? 0}
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            isDateRange={isDateRange}
            setIsDateRange={setIsDateRange}
            pageNo={pageNo}
            setPageNo={setPageNo}
            startRecord={response?.data?.startRecord ?? 0}
            endRecord={response?.data?.endRecord ?? 0}
            lastPage={Math.ceil(response?.data?.totalRecords / pageSize)}
            totalOrders={response?.data?.totalOrders ?? '0'}
            totalOrderValue={response?.data?.totalOrderValue ?? '0'}
            totalAmountSaved={response?.data?.totalAmountSaved ?? '0'}
          />
          <OrderList
            orderList={response?.data?.order}
            handleSortBy={handleSortBy}
            sortByOrderValue={sortByOrderValue}
            setSortByOrderValue={setSortByOrderValue}
            sortByOrderDate={sortByOrderDate}
            setSortByOrderDate={setSortByOrderDate}
            navigate={navigate}
            inviteId={selectedPrincipal.inviteId}
          />
        </>
      )}
    </LinearGradientCard>
  );
};
