import React, { useState } from 'react';
import {
  OrderHeader,
  OrderList,
  RenderActionRow,
} from '@zonofi/commerce-order-stack';
import moment from 'moment';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getToken,
  useAppSelector,
  useLazyGetUserQuery,
  dispatch,
  addToken,
  useLazyListOrdersQuery,
  updatePrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { colors, isFetchBaseQueryError, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import { View } from 'react-native';

interface OrderScreenProps { }

const Filters = [
  { name: 'Cancelled', selected: false, value: ['Cancelled'] },
  { name: 'Confirmed', selected: false, value: ['Confirmed'] },
  {
    name: 'Active',
    selected: false,
    value: ['Modifying', 'PaymentAuthorized'],
  },
  {
    name: 'Waiting for Confirmation',
    selected: false,
    value: ['WaitingForCNF'],
  },
];

export const OrderScreen: React.FC<OrderScreenProps> = () => {
  const [fetchUser, userResponse] = useLazyGetUserQuery();
  const [searchParams] = useSearchParams();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const token = searchParams.get('token');
  const customerWorkspaceId = searchParams.get('cwid');
  const inviteId = searchParams.get('cid');
  const principalId = searchParams.get('pid');
  const sellerWorkspaceId = searchParams.get('swid');
  const transactionType = searchParams.get('type') || 'P';
  const tokenValue = useAppSelector(getToken);
  const [isDateRange, setIsDateRange] = useState(false);

  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  const [isFilterSelected, setIsFilterSelected] = useState(false);

  const [fetch, response] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState(Filters);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [isSearchActive, setIsSearchActive] = useState(false);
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

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  const navigate = useNavigate();

  React.useEffect(() => {
    if (
      (response?.isError && isFetchBaseQueryError(response.error) && response.error.status === 401) ||
      (userResponse.isError && isFetchBaseQueryError(userResponse.error) && userResponse.error.status === 401)
    ) {
      sendMessageToMainApp({
        tokenExpired: true,
      });
    }
    if (!response?.isFetching) {
      sendMessageToMainApp({
        orderListScreen: true,
      });
    }
  }, [response, userResponse]);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    if (tokenValue) fetchUser();
  }, [tokenValue]);

  React.useEffect(() => {
    let temp: string[] = [];
    filters.map((x) => {
      return x.selected ? (temp = [...temp, ...x.value]) : temp;
    });
    setSelectedFilters(temp);
  }, [filters]);

  React.useEffect(() => {
    if (sellerWorkspaceId && customerWorkspaceId)
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: sellerWorkspaceId,
          customerId: customerWorkspaceId,
          type: transactionType,
          inviteId: inviteId,
          id: principalId,
        })
      );
  }, [sellerWorkspaceId, customerWorkspaceId]);

  React.useEffect(() => {
    if (sellerWorkspaceId && customerWorkspaceId) {
      fetch({
        customerWorksapceId: customerWorkspaceId,
        sellerWorkspaceId: sellerWorkspaceId,
        transactionType: transactionType,
        pageNo: pageNo,
        pageSize: pageSize,
        sortBy: sortParams.sortBy,
        sortDirection: sortParams.sortOrder,
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
        searchKeyword: searchText,
        filter: { status: selectedFilters },
      });
    }
  }, [
    customerWorkspaceId,
    sellerWorkspaceId,
    dateSelectionRange?.startDate,
    dateSelectionRange?.endDate,
    pageNo,
    selectedFilters,
    searchText,
    sortParams,
  ]);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
      cardStyle={{ flex: 1 }}
    >
      {response?.isFetching ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <OrderHeader
            totalRecords={response?.data?.totalRecords ?? 0}
            isFilterSelected={isFilterSelected}
            setIsFilterSelected={setIsFilterSelected}
            filters={filters}
            setFilters={setFilters}
            isSearchActive={isSearchActive}
            setIsSearchActive={setIsSearchActive}
            searchText={searchText}
            setSearchText={setSearchText}
          />
          <RenderActionRow
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            setIsDateRange={setIsDateRange}
            isDateRange={isDateRange}
            pageNo={pageNo}
            setPageNo={setPageNo}
            startRecord={response?.data?.startRecord ?? 0}
            endRecord={response?.data?.endRecord ?? 0}
            totalRecords={response?.data?.totalRecords ?? 0}
            lastPage={Math.ceil(response?.data?.totalRecords / pageSize)}
            isSearchActive={isSearchActive}
            searchString={searchText}
          />
          <OrderList
            orderList={response?.data?.order}
            handleSortBy={handleSortBy}
            sortByOrderValue={sortByOrderValue}
            setSortByOrderValue={setSortByOrderValue}
            sortByOrderDate={sortByOrderDate}
            setSortByOrderDate={setSortByOrderDate}
            navigate={navigate}
            inviteId={inviteId}
          />
        </>
      )}
    </LinearGradientCard>
  );
};
