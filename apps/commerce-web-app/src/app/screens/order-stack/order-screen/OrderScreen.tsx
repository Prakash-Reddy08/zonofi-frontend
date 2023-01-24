import React, { useState } from 'react';
import { OrderList } from '@zonofi/commerce-order-stack';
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
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import {
  isFetchBaseQueryError,
  LinearGradientCard,
  LoadingSpinner,
  Strings,
} from '@zonofi/shared';
import { View } from 'react-native';
import { Header } from '@zonofi/commerce-design-system';

const Filters = [
  { name: 'Cancelled', value: ['Cancelled'] },
  { name: 'Confirmed', value: ['Confirmed'] },
  {
    name: 'Active',
    value: ['Modifying', 'PaymentAuthorized'],
  },
  {
    name: 'Waiting for Confirmation',
    value: ['WaitingForCNF'],
  },
];

export const OrderScreen: React.FC = () => {
  const [fetchUser, userResponse] = useLazyGetUserQuery();
  const [searchParams] = useSearchParams();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  // const token = searchParams.get('token');
  // const customerWorkspaceId = searchParams.get('cwid');
  // const inviteId = searchParams.get('cid');
  // const principalId = searchParams.get('pid');
  // const sellerWorkspaceId = searchParams.get('swid');
  // const transactionType = searchParams.get('type') || 'P';
  // const tokenValue = useAppSelector(getToken);
  const [isDateRange, setIsDateRange] = useState(false);

  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  const [isFilterSelected, setIsFilterSelected] = useState(false);
  const [fetch, response] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState<string[]>([]);
  const [selectedFilters, setSelectedFilters] = React.useState<
    Map<string, string[]>
  >(new Map());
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
      (response?.isError &&
        isFetchBaseQueryError(response.error) &&
        response.error.status === 401) ||
      (userResponse.isError &&
        isFetchBaseQueryError(userResponse.error) &&
        userResponse.error.status === 401)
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

  // React.useEffect(() => {
  //   if (token) {
  //     dispatch(addToken(token));
  //   }
  // }, [token]);

  // React.useEffect(() => {
  //   if (tokenValue) fetchUser();
  // }, [tokenValue]);

  const onFilterSelection = (item: { name: string; value: string[] }) => {
    let oldSelectedFilter = new Map(selectedFilters);
    if (oldSelectedFilter.get(`${item.name}`)) {
      oldSelectedFilter.delete(`${item.name}`);
    } else {
      oldSelectedFilter.set(`${item.name}`, item.value);
    }
    setSelectedFilters(oldSelectedFilter);
  };

  React.useEffect(() => {
    let temp: string[] = [];
    if (selectedFilters.size > 0) {
      Array.from(selectedFilters.values()).map(
        (item) => (temp = [...temp, ...item])
      );
    }
    setFilters(temp);
  }, [selectedFilters]);

  // React.useEffect(() => {
  //   if (sellerWorkspaceId && customerWorkspaceId)
  //     dispatch(
  //       updatePrincipalWorkspaceDetails({
  //         sellerId: sellerWorkspaceId,
  //         customerId: customerWorkspaceId,
  //         type: transactionType,
  //         inviteId: inviteId,
  //         id: principalId,
  //       })
  //     );
  // }, [sellerWorkspaceId, customerWorkspaceId]);

  React.useEffect(() => {
    if (selectedPrincipal.sellerId && selectedPrincipal.customerId) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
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
          <Header
            title={Strings.ORDER_VIEW}
            totalRecords={response?.data?.totalRecords ?? 0}
            searchActive={isSearchActive}
            setSearchActive={setIsSearchActive}
            searchText={searchText}
            setSearchText={setSearchText}
            searchPlaceholder={Strings.SEARCH_ORDER}
            filterActive={isFilterSelected}
            setFilterActive={setIsFilterSelected}
            filterList={Filters}
            onFilterSelection={onFilterSelection}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            isDateRange={isDateRange}
            setIsDateRange={setIsDateRange}
            pageNo={pageNo}
            setPageNo={setPageNo}
            startRecord={response?.data?.startRecord ?? 0}
            endRecord={response?.data?.endRecord ?? 0}
            lastPage={Math.ceil(response?.data?.totalRecords / pageSize)}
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
