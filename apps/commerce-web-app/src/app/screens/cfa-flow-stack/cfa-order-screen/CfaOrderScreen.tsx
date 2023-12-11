import {
  CreateOrderDropdown,
  OrderSearchCard,
  OrdersList,
  SummaryCardHeader,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  CFA_COMMERCE_ROUTES_VARIABLES,
  ThemeContext,
  highlight,
  useComponentDidUpdate,
  getSelectedFilterIds,
  CUSTOMER_COMMERCE_APP_ROUTES,
  TableSkeleton,
} from '@zonofi/shared';
import React, { useContext, useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
  dispatch,
  updateColumnToggleState,
  ListInputItemOptions,
  getSearchKey,
  updateSearchKey,
  updateSearchActive,
  OrderData,
  getSearchActive,
  ListOrderRequest,
  useOrdersFiltersMutation,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
  UseTableConfigSelector,
} from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import _ from 'lodash';

export const CfaOrderScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();
  const searchTerm = useAppSelector(getSearchKey);
  const searchActive = useAppSelector(getSearchActive);
  const loggedInUserType = useGetLoggedInUserType();

  const [fetch, response] = useListOrdersMutation();
  const [fetchSearch, responseSearch] = useListOrdersMutation();

  const [filteredData, setFilteredData] = useState<OrderData[]>([]);
  const [fetchOrderFilters] = useOrdersFiltersMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const columnConfig = UseTableConfigSelector('Orders');
  const selectedOrderTab = location.state && location.state.selectedTab;
  const [selectedTab, setSelectedTab] = useState(selectedOrderTab ?? 0);
  const [pageNo, setPageNo] = useState(location?.state?.pageNo ?? 1);
  const [pageSize, setPageSize] = useState(location?.state?.pageSize ?? 20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate:
      loggedInUserType?.toLowerCase() === 'distributor'
        ? new Date(moment().subtract(30, 'days').format('YYYY-MM-DD'))
        : new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [openCalender, setOpenCalender] = useState(false);
  const [sortBy, setSortBy] = useState('orderPlacedAt');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [wfcCount, setWFCCount] = useState(0);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [filterEmpty, setFilterEmpty] = useState(false);

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const startDate =
    loggedInUserType?.toLowerCase() === 'distributor'
      ? moment(
          new Date(
            moment().subtract(30, 'days').format('YYYY-MM-DD')
          ).toString()
        ).format('YYYY-MM-DD')
      : moment(
          new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')).toString()
        ).format('YYYY-MM-DD');
  const endDate = moment(
    new Date(moment().format('YYYY-MM-DD')).toString()
  ).format('YYYY-MM-DD');

  const handleNavigate = (
    id: number,
    customerId?: string,
    importSource?: string
  ) => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    navigate(
      `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
        id
      )}?customerId=${customerId}`,
      {
        state: { selectedTab, pageNo, pageSize, importSource },
      }
    );
  };

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  const fetchCfaOrdersList = (type?: string) => {
    const commonOptions: ListOrderRequest = {
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        pageNo,
        pageSize,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        searchKeyword: searchTerm,
        startDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            )
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.endDate?.toString()).format('YYYY-MM-DD')
          : endDate,
        filterModel: {
          headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: getSelectedIds(ListInputItemOptions.orderStatus),
          customerIds: getSelectedIds(ListInputItemOptions.cfaCustomers),
        },
        skip: pageNo,
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0,
    };

    if (type === 'search') {
      if (searchTerm?.length > 5) {
        fetchSearch(commonOptions);
      }
    } else {
      fetch(commonOptions);
    }
  };

  const getWFCOrders = (type?: string) => {
    const commonOptions: ListOrderRequest = {
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        pageNo,
        pageSize,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        searchKeyword: searchTerm,
        startDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            )
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.endDate?.toString()).format('YYYY-MM-DD')
          : endDate,
        filterModel: {
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: ['SubmittedByCustomer'],
          customerIds: getSelectedIds(ListInputItemOptions.cfaCustomers),
        },
        skip: pageNo,
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0,
    };

    if (type === 'search') {
      if (searchTerm?.length > 5) {
        fetchSearch(commonOptions);
      }
    } else {
      return fetch(commonOptions);
    }
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <OrderSearchCard
        id={highlight(
          item?.orderMetaData?.refOrderNumber?.toString() ?? '',
          searchKey
        )}
        date={moment(item?.documentDate).format('DD/MM/YYYY')}
        poNo={!_.isEmpty(item?.poFile?.poNumber) ? item?.poFile?.poNumber : '-'}
        refOrderNumber={item?.orderMetaData?.refOrderNumber}
        status={item?.status}
        coNo={item?.erpOrderNumber ?? '-'}
        skuCount={item?.skucount}
        orderedAmt={item?.subTotalWithTaxAmount ?? '0'}
        invoiceNo={item?.invoice?.invoiceLines?.[0]?.invoiceNumber ?? '-'}
        invoiceAmt={item?.invoice?.totalAmount}
        enableDivider={true}
        handleNavigate={() =>
          handleNavigate(
            item?.id?.toString(),
            item?.customerId,
            item?.poFile?.importSource
          )
        }
        orderId={item?.id}
        customerId={item?.customerId}
      />
    );
  };

  // on tab switching page no. & page size should have default value
  useComponentDidUpdate(() => {
    setPageNo(1);
    setPageSize(20);
  }, [selectedTab]);

  const tabs = ['All', `Waiting For Approval (${wfcCount})`];
  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);

  useEffect(() => {
    getWFCOrders()
      .unwrap()
      .then((result) => {
        setWFCCount(result.totalRecords);
      });
  }, []);

  useEffect(() => {
    dispatch(updateSearchActive(false));
    if (!_.isEmpty(response?.data?.order)) {
      setFilteredData(response?.data?.order);
      setFilterEmpty(true);
    } else {
      setFilterEmpty(true);
    }
  }, [response, Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    if (
      selectedDateFilters?.length > 0 &&
      selectedDateFilters[0]?.length === 0
    ) {
      setDateSelectionRange({
        startDate:
          loggedInUserType?.toLocaleLowerCase() === 'distributor'
            ? new Date(moment().subtract(30, 'days').format('YYYY-MM-DD'))
            : new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  useEffect(() => {
    dispatch(updateSearchActive(false));
    if (selectedTab === 0) {
      fetchCfaOrdersList();
    } else {
      getWFCOrders();
    }
  }, [
    selectedTab,
    Object.keys(appliedFilters)?.length && appliedFilters,
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
    selectedPrincipal.sellerId,
  ]);

  const getFilters = () => {
    const body = {
      workspaceId: selectedPrincipal.sellerId,
      customerId: selectedPrincipal.inviteId,
      startDate: !_.isEmpty(selectedDateFilters)
        ? moment(dateSelectionRange?.startDate?.toString()).format('YYYY-MM-DD')
        : startDate,
      endDate: !_.isEmpty(selectedDateFilters)
        ? moment(dateSelectionRange?.endDate?.toString()).format('YYYY-MM-DD')
        : endDate,
      filterModel: {
        divisionIds: getSelectedIds(ListInputItemOptions.divisions),
        headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
        cfaIds: getSelectedIds(ListInputItemOptions.cfa),
        status: getSelectedIds(ListInputItemOptions.orderStatus),
        customerIds: getSelectedIds(ListInputItemOptions.customers),
      },
    };
    fetchOrderFilters(body);
  };

  useEffect(() => {
    getFilters();
  }, [
    selectedTab,
    selectedPrincipal.sellerId,
    appliedFilters.calendarInputItem,
  ]);

  useEffect(() => {
    if (selectedTab === 0 && searchTerm?.length > 1) {
      fetchCfaOrdersList('search');
    } else if (searchTerm?.length > 1) {
      getWFCOrders('search');
    }
  }, [searchTerm]);

  useEffect(() => {
    setFilteredData(responseSearch?.data?.order);
  }, [responseSearch]);

  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
    };
  }, [selectedTab]);

  const summaryData = {
    totalOrders: response?.data?.totalRecords?.toString() ?? 0,

    totalOrderValue: response?.data?.totalOrderValue
      ? response?.data?.totalOrderValue
      : 0,
    totalAmountSaved: response?.data?.totalAmountSaved
      ? response?.data?.totalAmountSaved
      : 0,
    totalInvoicedValue: response?.data?.invoicedTotalAmount ?? 0,
    totalInvoicedQty: response?.data?.invoicedTotalQuantity ?? 0,
  };

  const cards = [
    {
      heading: 'Total Order Value',
      value: summaryData?.totalOrderValue,
      color: theme.text.primary,
    },
    {
      heading: 'Total Amount Saved',
      value: summaryData?.totalAmountSaved,
      color: '#4F9E52',
    },
    {
      heading: 'Total Orders',
      value: summaryData?.totalOrders,
      color: theme.text.primary,
    },
    {
      heading: 'Total Invoiced Value',
      value: summaryData?.totalInvoicedValue,
      color: theme.text.primary,
    },
    {
      heading: 'Total Invoiced Qty',
      value: summaryData?.totalInvoicedQty,
      color: theme.text.primary,
    },
  ];

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <SummaryCardHeader heading={'Orders'} cards={cards} />

      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          flex: 1,
        }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <CustomHeader
            heading={{ text: 'Orders' }}
            left={['tabs']}
            right={[
              'search',
              'filter',
              'columns',
              'calendar',
              'other',
              'break',
              'pagination',
            ]}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.cfa,
                ListInputItemOptions.headDivision,
                ListInputItemOptions.orderStatus,
                ListInputItemOptions.cfaCustomers,
              ],
              stringInputItemOptions: [],
            }}
            pagination={{
              startRecord: response?.data?.startRecord ?? 0,
              endRecord: response?.data?.endRecord ?? 0,
              totalRecords: response?.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(response?.data?.totalRecords / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
            }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            search={{
              showSearchCard: searchTerm?.length > 5 && searchActive,
              renderSearchCard: renderSearchCard,
              searchData: filteredData,
              handleKeyEnter: () =>
                searchTerm?.length > 5
                  ? selectedTab === 0
                    ? fetchCfaOrdersList()
                    : getWFCOrders()
                  : () => {},
              isLoading: responseSearch?.isLoading,
              onCancelSearch: () => {
                dispatch(updateSearchKey(''));
                selectedTab === 0 ? fetchCfaOrdersList() : getWFCOrders();
              },
              placeholderText:
                'Search by Order Number, PO Number and Company Order Number',
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: 'cfaOrders',
                    toggleColumn: val.key,
                  })
                );
              },
            }}
            extraJSXElements={
              isUserPermittedToCreateOrder ? [<CreateOrderDropdown />] : null
            }
          />
          <AppliedSmartFilterView />
        </View>

        <View style={{ zIndex: -1, flex: 1 }}>
          {response?.isLoading ? (
            <TableSkeleton
              // columnCount={Object?.keys(columnConfig)?.length}
              columnCount={5}
            />
          ) : !_.isEmpty(response?.data?.order) ? (
            <OrdersList
              data={response?.data?.order}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              handleNavigate={handleNavigate}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              header={
                isSearchShow
                  ? 'No matching orders for the applied filter.'
                  : filterEmpty
                  ? 'Sorry, we couldn’t find any orders.'
                  : 'No matching orders for the applied filter.'
              }
              subHeader={''}
            />
          )}
        </View>
      </LinearGradientCard>
    </View>
  );
};
