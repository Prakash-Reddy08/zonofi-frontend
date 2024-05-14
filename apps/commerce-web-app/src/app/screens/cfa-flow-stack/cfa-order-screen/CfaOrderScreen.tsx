import {
  CreateOrderDropdown,
  OrderSearchCard,
  OrdersList,
  PoorderSearchCard,
} from '@zonofi/commerce-orders-stack';
import {
  LinearGradientCard,
  CFA_COMMERCE_ROUTES_VARIABLES,
  ThemeContext,
  highlight,
  useComponentDidUpdate,
  getSelectedFilterIds,
  TableSkeleton,
  getConfigValue,
  Environment,
  ListInputItemOptions,
  OrderStatusEnum,
} from '@zonofi/shared';
import React, { useContext, useState, useEffect } from 'react';
import { View } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
  dispatch,
  updateColumnToggleState,
  getSearchKey,
  updateSearchKey,
  updateSearchActive,
  OrderData,
  getSearchActive,
  ListOrderRequest,
  useOrdersFiltersMutation,
  clearAppliedFilter,
  getConfigByTableKey,
  useListPoOrdersMutation,
  PoFile,
  updateHeaderVisible,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  useGetIsUserPermitted,
  UseTableConfigSelector,
} from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { SummaryCardHeader } from '@zonofi/commerce-common';

export const CfaOrderScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();
  const currentDate = new Date(moment().format());

  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };

  const defaultInitialDates = {
    startDate:
      loggedInUserType?.toLowerCase() === 'distributor'
        ? new Date(moment().subtract(30, 'days').format())
        : new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(addDays(currentDate)),
  };
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const navigate = useNavigate();
  const location = useLocation();
  const searchTerm = useAppSelector(getSearchKey);
  const searchActive = useAppSelector(getSearchActive);

  const [fetch, response] = useListOrdersMutation();
  const [fetchSearch, responseSearch] = useListOrdersMutation();

  const [fetchPo, responsePo] = useListPoOrdersMutation();
  const [fetchPoEnter, poOrderEnterResponse] = useListPoOrdersMutation();
  const [fetchPoSearch, poOrderSearchResponse] = useListPoOrdersMutation();

  const [filteredData, setFilteredData] = useState<PoFile[] | OrderData[]>([]);
  const [fetchOrderFilters] = useOrdersFiltersMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const trackPoColumnConfig = useAppSelector(getConfigByTableKey('cfaTrackPO'));
  const ordersColumnConfig = UseTableConfigSelector('Orders');
  const [filterEmptyPO, setFilterEmptyPO] = useState(false);

  const isDev = getConfigValue('APP_ENV') === 'DEV';

  const selectedOrderTab = location.state && location.state.selectedTab;
  const [selectedTab, setSelectedTab] = useState(selectedOrderTab ?? 0);
  const [pageNo, setPageNo] = useState(location?.state?.pageNo ?? 1);
  const [pageSize, setPageSize] = useState(location?.state?.pageSize ?? 20);
  const [poPageNo, setPoPageNo] = useState(location?.state?.poPageNo ?? 1);
  const [poPageSize, setPoPageSize] = useState(
    location?.state?.poPageSize ?? 20
  );

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [openCalender, setOpenCalender] = useState(false);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [wfcCount, setWFCCount] = useState(0);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  // const columnConfig =
  //   selectedTab === 2 ? trackPoColumnConfig : ordersColumnConfig;

  const columnConfig = ordersColumnConfig;

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const startDate = moment(defaultInitialDates.startDate).format().toString();
  const endDate = moment(defaultInitialDates.endDate).format().toString();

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

  const renderPoSearchCard = (item: any, searchKey: string) => {
    return (
      <PoorderSearchCard
        poNo={highlight(item?.number?.toString() ?? '', searchKey)}
        orderNo={item?.number}
        date={moment(item?.uploadedDate).format('DD/MM/YYYY')}
        id={item?.id}
        status={item?.orderState ?? ''}
        skuCount={item?.skuCount}
        orderedAmt={item?.total}
        invoiceNo={item?.invoice?.invoices?.[0]?.invoiceNumber ?? '-'}
        invoiceAmt={item.invoice?.totalAmount ?? 0}
        enableDivider={true}
        handleNavigate={() => handleNavigatePo(item?.id, item?.customerId)}
      />
    );
  };

  const handleNavigatePo = (id: string, customerId: string) => {
    navigate(CFA_COMMERCE_ROUTES_VARIABLES.TRACK_PO_VIEW_DETAILS(id), {
      state: {
        selectedTab,
        pageNo,
        pageSize,
        appliedFilters,
        customerId: customerId,
      },
    });
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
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
        sortBy: !_.isEmpty(sortBy) ? sortBy : 'orderPlacedAt',
        sortDirection: sortDirection,
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        searchKeyword: searchTerm,
        startDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.startDate).format().toString()
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
          : endDate,
        filterModel: {
          headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: getSelectedIds(ListInputItemOptions.orderStatus),
          customerIds: getSelectedIds(ListInputItemOptions.customers),
          importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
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
          ? moment(dateSelectionRange?.startDate).format().toString()
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
          : endDate,
        filterModel: {
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: ['SubmittedByCustomer'],
          customerIds: getSelectedIds(ListInputItemOptions.customers),
          importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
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

  const getDraftOrders = (type?: string) => {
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
          ? moment(dateSelectionRange?.startDate).format().toString()
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
          : endDate,
        filterModel: {
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: [OrderStatusEnum.ADDING_ITEMS],
          customerIds: getSelectedIds(ListInputItemOptions.customers),
          importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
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

  const fetchPoList = (type?: string) => {
    const params: any = {
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        pageNo: poPageNo,
        pageSize: poPageSize,
        sortDirection: sortDirection,
        sortBy: !_.isEmpty(sortBy) ? sortBy : 'orderDate',
        includeSummary: true,
        searchKey: type === 'enter' || type === 'search' ? searchTerm : '',
        startDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            )
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.endDate?.toString()).format('YYYY-MM-DD')
          : endDate,
        importSource: getSelectedIds(ListInputItemOptions.poImportSource)[0],
        orderState: getSelectedIds(ListInputItemOptions.orderStatus),
        filterParams: {
          ...(!_.isEmpty(getSelectedIds(ListInputItemOptions.distributors))
            ? { customerIds: getSelectedIds(ListInputItemOptions.distributors) }
            : {}),
        },
      },
      //customerId
      dispatchFilters: Object.keys(appliedFilters)?.length === 0 ? true : false,
    };
    if (type === 'search') {
      fetchPoSearch(params);
    } else if (type === 'enter') {
      setIsSearchShow(true);
      fetchPoEnter(params);
    } else {
      fetchPo(params);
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
    setPoPageNo(1);
    setPoPageSize(20);
  }, [selectedTab]);

  const tabs = ['All', `Waiting For Approval (${wfcCount})`, 'Drafts'];

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const onSelectPage = (pageSize: number) => {
    // if (selectedTab === 2) {
    //   setPoPageSize(pageSize);
    //   setPoPageNo(1);
    // } else {
    setPageSize(pageSize);
    setPageNo(1);
    // }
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
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange(defaultInitialDates);
    }
  }, [appliedFilters?.calendarInputItem]);

  useEffect(() => {
    dispatch(updateSearchActive(false));
    if (selectedTab === 0) {
      fetchCfaOrdersList();
    } else if (selectedTab === 1) {
      getWFCOrders();
    } else if (selectedTab === 2) {
      getDraftOrders();
      // fetchPoList();
    }
  }, [
    selectedTab,
    Object.keys(appliedFilters)?.length && appliedFilters,
    pageNo,
    pageSize,
    poPageNo,
    poPageSize,
    sortBy,
    sortDirection,
    selectedPrincipal.sellerId,
  ]);

  const getFilters = () => {
    const body = {
      workspaceId: selectedPrincipal.sellerId,
      customerId: selectedPrincipal.inviteId,
      startDate: !_.isEmpty(selectedDateFilters)
        ? moment(dateSelectionRange?.startDate).format().toString()
        : startDate,
      endDate: !_.isEmpty(selectedDateFilters)
        ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
        : endDate,
      filterModel: {
        divisionIds: getSelectedIds(ListInputItemOptions.divisions),
        headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
        cfaIds: getSelectedIds(ListInputItemOptions.cfa),
        status: getSelectedIds(ListInputItemOptions.orderStatus),
        customerIds: getSelectedIds(ListInputItemOptions.customers),
        importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
      },
    };
    fetchOrderFilters(body);
  };

  useEffect(() => {
    getFilters();
  }, [
    selectedTab,
    selectedPrincipal.sellerId,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  useEffect(() => {
    if (selectedTab === 0 && searchTerm?.length > 1) {
      fetchCfaOrdersList('search');
    } else if (searchTerm?.length > 1 && selectedTab === 1) {
      getWFCOrders('search');
    } else if (searchTerm?.length > 2 && selectedTab === 2) {
      getDraftOrders('search');
      // fetchPoList('search');
    }
  }, [searchTerm]);

  useEffect(() => {
    if (poOrderSearchResponse?.data?.files) {
      setFilteredData(poOrderSearchResponse?.data?.files);
    }
  }, [poOrderSearchResponse]);

  useEffect(() => {
    setFilteredData(responseSearch?.data?.order);
  }, [responseSearch]);

  useEffect(() => {
    dispatch(clearAppliedFilter());
    setDateSelectionRange(defaultInitialDates);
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
                ListInputItemOptions.customers,
                ListInputItemOptions.importSource,
              ],
              stringInputItemOptions: [],
            }}
            pagination={{
              startRecord: response?.data?.startRecord ?? 0,
              // selectedTab === 2
              //   ? responsePo?.data?.startRecord ?? 0
              //   : response?.data?.startRecord ?? 0,
              endRecord: response?.data?.endRecord ?? 0,
              // selectedTab === 2
              //   ? responsePo?.data?.endRecord ?? 0
              //   : response?.data?.endRecord ?? 0,
              totalRecords: response?.data?.totalRecords ?? 0,
              // selectedTab === 2
              //   ? responsePo?.data?.totalRecords ?? 0
              //   : response?.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              // setPageNo: selectedTab === 2 ? setPoPageNo : setPageNo,
              // pageNo: selectedTab === 2 ? poPageNo : pageNo,
              lastPage: Math.ceil(response?.data?.totalRecords / pageSize),
              // Math.ceil(
              //   (selectedTab === 2
              //     ? responsePo?.data?.totalRecords
              //     : response?.data?.totalRecords) / pageSize
              // ),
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
              // selectedTab === 2 ? renderPoSearchCard : renderSearchCard,
              searchData: filteredData,
              handleKeyEnter: () =>
                searchTerm?.length > 5
                  ? selectedTab === 0
                    ? fetchCfaOrdersList()
                    : selectedTab === 1
                    ? getWFCOrders()
                    : getDraftOrders('enter')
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
                    // key: selectedTab === 2 ? 'cfaTrackPO' : 'cfaOrders',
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

        {
          // selectedTab === 2 ? (
          //   <View style={{ zIndex: -1, flex: 1 }}>
          //     {responsePo?.isLoading || poOrderEnterResponse?.isLoading ? (
          //       <View style={{ height: '72vh' }}>
          //         <TableSkeleton columnCount={5} />
          //       </View>
          //     ) : !_.isEmpty(responsePo.data?.files) ||
          //       !_.isEmpty(poOrderEnterResponse?.data?.files) ? (
          //       <PoOrdersList
          //         navigate={navigate}
          //         data={
          //           isSearchShow
          //             ? poOrderEnterResponse?.data?.files ?? []
          //             : responsePo.data?.files ?? []
          //         }
          //         setSortBy={setSortBy}
          //         sortDirection={sortDirection}
          //         setSortDirection={setSortDirection}
          //         columnConfig={trackPoColumnConfig}
          //         handleNavigate={handleNavigatePo}
          //       />
          //     ) : (
          //       <EmptyView
          //         image={SVGS.NoProducts}
          //         minHeight={'75vh'}
          //         header={
          //           filterEmptyPO
          //             ? 'Sorry, we couldn’t find any Track PO’s.'
          //             : 'No matching track PO’s for the applied filter'
          //         }
          //         subHeader={''}
          //       />
          //     )}
          //   </View>
          // ) :
          <View style={{ zIndex: -1, flex: 1 }}>
            {response?.isLoading ? (
              <View
                // @ts-ignore
                style={{ height: '83vh' }}
              >
                <TableSkeleton
                  // columnCount={Object?.keys(columnConfig)?.length}
                  columnCount={5}
                />
              </View>
            ) : !_.isEmpty(response?.data?.order) ? (
              <OrdersList
                data={response?.data?.order}
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={columnConfig}
                // handleNavigate={handleNavigate}
                handleNavigate={(id, customerId, importSource, poFileId) => {
                  handleNavigatePo(poFileId, customerId);
                }}
              />
            ) : (
              <EmptyView
                image={SVGS.NoProducts}
                minHeight={'75vh'}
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
        }
      </LinearGradientCard>
    </View>
  );
};
