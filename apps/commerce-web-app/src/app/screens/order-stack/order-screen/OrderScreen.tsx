import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  useAppSelector,
  useListOrdersMutation,
  getPrincipalWorkspaceDetails,
  dispatch,
  useListPoOrdersMutation,
  getConfigByTableKey,
  updateHeaderVisible,
  getAppliedFilters,
  getSearchKey,
  updateColumnToggleState,
  getCartModalState,
  clearAppliedFilter,
  updateSearchKey,
  updateSearchActive,
  updateCalendarInputItem,
  updateAppliedFilters,
  PoFile,
  OrderData,
  getSearchActive,
  ListOrderRequest,
  useOrdersFiltersMutation,
  OrderFilterRequest,
  useGetLoggedInUserType,
  getSelectedFilterIds,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  highlight,
  LinearGradientCard,
  ThemeContext,
  useComponentDidUpdate,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  TableSkeleton,
  SHARED_PNGS,
  EmptyViewNew,
} from '@zonofi/shared';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Mode,
  OrderNoteDrawer,
} from '@zonofi/seller-design-system';
import {
  UseTableConfigSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-utilities';
import { View } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  OrderSearchCard,
  CreateOrderDropdown,
  OrdersList,
  PoOrdersList,
  PoorderSearchCard,
} from '@zonofi/commerce-orders-stack';
import { SummaryCardHeader } from '@zonofi/commerce-common';

export const OrderScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const loggedInUserType = useGetLoggedInUserType();

  const isUserPermittedToCreateOrder = useGetIsUserPermitted(
    CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions
  );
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

  const [filteredData, setFilteredData] = useState<PoFile[] | OrderData[]>([]);

  const searchActive = useAppSelector(getSearchActive);
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal.spaceName;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const cartModal = useAppSelector(getCartModalState);
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);
  const selectedOrderTab = location.state && location.state.selectedTab;
  const [selectedTab, setSelectedTab] = useState(selectedOrderTab ?? 0);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [pageNo, setPageNo] = useState(location?.state?.pageNo ?? 1);
  const [poPageNo, setPoPageNo] = useState(location?.state?.poPageNo ?? 1);
  const [pageSize, setPageSize] = useState(location?.state?.pageSize ?? 20);
  const [poPageSize, setPoPageSize] = useState(
    location?.state?.poPageSize ?? 20
  );
  const [fetch, response] = useListOrdersMutation();
  const [fetchOrderFilters] = useOrdersFiltersMutation();
  const [fetchSearch, orderSearchResponse] = useListOrdersMutation();
  const [fetchOrdersEnterlist, ordersEnterlistResponse] =
    useListOrdersMutation();

  const [showCheckboxes, setShowCheckboxes] = useState(false);

  const [fetchPo, responsePo] = useListPoOrdersMutation();
  const [fetchPoSearch, poOrderSearchResponse] = useListPoOrdersMutation();
  const [fetchPoEnter, poOrderEnterResponse] = useListPoOrdersMutation();
  const [selectedOrderIds, setSelectedOrderIds] = useState<
    { id: ''; refOrderNumber: '' }[]
  >([]);

  const [isSearchShow, setIsSearchShow] = useState(false);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [filterEmptyPO, setFilterEmptyPO] = useState(false);

  const [ordersList, setOrdersList] = useState<OrderData[]>([]);
  const [poList, setPOList] = useState<PoFile[]>([]);

  const orderColumnConfig = UseTableConfigSelector('Orders');
  const trackPoColumnConfig = useAppSelector(
    getConfigByTableKey('customerTrackPO')
  );

  const [open, setOpen] = useState<boolean>(false);
  const [mode, setMode] = useState<Mode>(Mode.JSON);

  //TODO: whole screen has to be revamped
  const [sortBy, setSortBy] = useState('orderDate');

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const startDate = moment(defaultInitialDates.startDate).format().toString();
  const endDate = moment(defaultInitialDates.endDate).format().toString();

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const modifiedOrderColumnConfig: any = () => {
    let updatedOrderColumnConfig = { ...orderColumnConfig };
    console.log('showCheckboxes', showCheckboxes);
    if (showCheckboxes) {
      updatedOrderColumnConfig = {
        ...updatedOrderColumnConfig,
        orderNo: {
          ...updatedOrderColumnConfig.orderNo,
          isCheckboxField: true,
        },
      };
    } else {
      updatedOrderColumnConfig = {
        ...updatedOrderColumnConfig,
        orderNo: {
          ...updatedOrderColumnConfig.orderNo,
          isCheckboxField: false,
        },
      };
    }
    return updatedOrderColumnConfig;
  };
  const handleNavigate = (
    id: number,
    customerId?: string,
    importSource?: string
  ) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        ),
        {
          state: {
            selectedTab,
            pageNo,
            pageSize,
            appliedFilters,
            importSource,
          },
        }
      );
    } else if (loggedInUserType === 'principal') {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id)}?customerId=${customerId}`,
        {
          state: {
            selectedTab,
            pageNo,
            pageSize,
            appliedFilters,
            importSource,
          },
        }
      );
    }

    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
  };

  const handleNavigatePo = (id: string) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.TRACK_PO_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        ),
        {
          state: { selectedTab, pageNo, pageSize, appliedFilters },
        }
      );
    }
    // else if (loggedInUserType === 'principal') {
    //   navigate(CFA_COMMERCE_ROUTES_VARIABLES.TRACK_PO_VIEW_DETAILS(id), {
    //     state: { selectedTab, pageNo, pageSize, appliedFilters },
    //   });
    // }
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
  };

  const getFilters = () => {
    const body: OrderFilterRequest = {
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

  const getOrders = (type?: string) => {
    if (selectedPrincipal.sellerId && pageNo && pageSize) {
      const params: ListOrderRequest = {
        params: {
          customerWorkspaceId: selectedPrincipal.customerId,
          workspaceId: selectedPrincipal.sellerId,
        },
        body: {
          workspaceId: selectedPrincipal.sellerId,
          customerId: selectedPrincipal.inviteId,
          pageNo: pageNo,
          skip: pageNo,
          pageSize: pageSize,
          sortBy: sortBy,
          sortDirection: sortDirection,
          includeCustomer: true,
          includeSummary: true,
          includeInvoice: true,
          includeStatus: true,
          startDate: !_.isEmpty(selectedDateFilters)
            ? moment(dateSelectionRange?.startDate).format().toString()
            : startDate,
          endDate: !_.isEmpty(selectedDateFilters)
            ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
            : endDate,
          searchKeyword:
            type === 'enter' || type === 'search' ? searchTerm : '',
          filterModel: {
            divisionIds: getSelectedIds(ListInputItemOptions.divisions),
            headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
            cfaIds: getSelectedIds(ListInputItemOptions.cfa),
            status: getSelectedIds(ListInputItemOptions.orderStatus),
            customerIds: getSelectedIds(ListInputItemOptions.customers),
            importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
          },
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
        },
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
      };
      if (type === 'search') {
        if (searchTerm?.length > 5) {
          setShowSearchCard(true);
          fetchSearch(params);
        }
      } else if (type === 'enter') {
        if (searchTerm?.length > 5) {
          setShowSearchCard(false);
          setIsSearchShow(true);
          fetchOrdersEnterlist(params);
        }
      } else {
        setShowSearchCard(false);
        fetch(params);
      }
    }
  };

  const tabDependencies = {
    0: [pageNo, pageSize, sortDirection],
    1: [poPageNo, poPageSize, sortDirection],
  };
  const fetchOrders = () => {
    if (!_.isEmpty(searchTerm)) {
      if (searchTerm?.length > 2) {
        if (selectedTab === 0) {
          getOrders('search');
        } else {
          fetchPoList('search');
        }
      }
    } else {
      if (!cartModal && selectedTab === 0) {
        getOrders();
      }
      if (!cartModal && selectedTab === 1) {
        fetchPoList();
      }
    }
  };

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    fetchOrders();
  }, [
    cartModal,
    searchTerm,
    selectedTab,
    poPageNo,
    poPageSize,
    Object.keys(appliedFilters)?.length && appliedFilters,
    selectedPrincipal.sellerId,
    ...tabDependencies[selectedTab],
  ]);

  useEffect(() => {
    if (!cartModal && selectedTab === 0) {
      getFilters();
    }
  }, [
    selectedTab,
    selectedPrincipal.sellerId,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  useEffect(() => {
    setFilteredData(orderSearchResponse?.data?.order);
  }, [orderSearchResponse]);

  useEffect(() => {
    // setFilteredData(poOrderSearchResponse?.data?.files);
  }, [poOrderSearchResponse]);

  const fetchPoList = (type?: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId,
        pageNo: poPageNo,
        pageSize: poPageSize,
        sortDirection: sortDirection,
        sortBy: sortBy,
        includeSummary: true,
        searchKey: type === 'enter' || type === 'search' ? searchTerm : '',
        startDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.startDate).format().toString()
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
          : endDate,
        orderState: getSelectedIds(ListInputItemOptions.orderStatus),
        importSource: getSelectedIds(ListInputItemOptions.poImportSource)[0],
        filterParams: [
          ...getSelectedIds(ListInputItemOptions.cfa),
          ...getSelectedIds(ListInputItemOptions.divisions),
        ],
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0 ? true : false,
    };
    if (type === 'search') {
      setShowSearchCard(true);
      fetchPoSearch(params);
    } else if (type === 'enter') {
      setShowSearchCard(false);
      setIsSearchShow(true);
      fetchPoEnter(params);
    } else {
      setShowSearchCard(false);
      fetchPo(params);
    }
  };

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange(defaultInitialDates);
    }
  }, [appliedFilters?.calendarInputItem]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <OrderSearchCard
        key={item?.id}
        id={highlight(
          item?.orderMetaData?.refOrderNumber?.toString() ?? '',
          searchKey
        )}
        date={moment(item?.documentDate).format('DD/MM/YYYY')}
        poNo={item?.poFile?.poNumber ?? '-'}
        status={item?.status}
        coNo={item?.erpOrderNumber ?? '-'}
        refOrderNumber={item?.orderMetaData?.refOrderNumber}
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
        handleNavigate={handleNavigatePo}
      />
    );
  };

  useEffect(() => {
    if (
      !_.isEmpty(response?.data?.order) ||
      !_.isEmpty(responsePo?.data?.files)
    ) {
      setFilterEmpty(false);
    } else {
      setFilterEmpty(true);
    }
  }, [
    Object.keys(appliedFilters)?.length && appliedFilters,
    response,
    responsePo,
  ]);

  useEffect(() => {
    if (!_.isEmpty(responsePo?.data?.files)) {
      setFilterEmptyPO(false);
    } else {
      setFilterEmptyPO(true);
    }
  }, [responsePo, Object.keys(appliedFilters)?.length && appliedFilters]);

  //clear the applied filters on tab-change & unmount
  useEffect(() => {
    dispatch(clearAppliedFilter());
    setDateSelectionRange(defaultInitialDates);
    return () => {
      dispatch(clearAppliedFilter());
    };
  }, [selectedTab]);

  useEffect(() => {
    if (
      location?.state?.appliedFilters &&
      location?.state?.appliedFilters?.calendarInputItem &&
      selectedTab === location?.state?.selectedTab
    ) {
      const selectedDateFilters = location?.state?.appliedFilters
        ?.calendarInputItem
        ? (Object.entries(
            location?.state?.appliedFilters?.calendarInputItem
          ).flat(1)[0] as string)
        : '';
      if (!_.isEmpty(selectedDateFilters)) {
        const temp = selectedDateFilters.split('-');
        const selectionRange = {
          startDate: new Date(moment(temp[0]).format().toString()),
          endDate: new Date(addDays(new Date(moment(temp[1]).format()))),
        };
        setDateSelectionRange(selectionRange);
        dispatch(
          updateCalendarInputItem({
            key: selectedDateFilters,
            value: 'Applied Date',
          })
        );
        dispatch(updateAppliedFilters());
      }
    }
    return () => {
      dispatch(clearAppliedFilter());
      setDateSelectionRange(defaultInitialDates);
    };
  }, [
    location?.state?.dateSelectionRange,
    location?.state?.selectedTab,
    selectedTab,
  ]);

  // on tab switching page no. & page size should have default value
  useComponentDidUpdate(() => {
    setPageNo(1);
    setPageSize(20);
    setPoPageNo(1);
    setPoPageSize(20);
  }, [selectedTab]);

  const tabs = ['Orders', 'Track PO'];

  const summaryData = {
    totalOrders:
      selectedTab === 0
        ? (response?.data?.totalRecords?.toString() ?? 0)
        : (responsePo?.data?.totalRecords?.toString() ?? 0),
    totalOrderValue:
      selectedTab === 0 && response?.data?.totalOrderValue
        ? response?.data?.totalOrderValue
        : selectedTab === 1 &&
            responsePo?.data?.summary?.grossOrderValue.toString()
          ? responsePo?.data?.summary?.grossOrderValue.toString()
          : 0,
    totalAmountSaved:
      selectedTab === 0 && response?.data?.totalAmountSaved
        ? response?.data?.totalAmountSaved
        : selectedTab === 1 &&
            responsePo?.data?.summary?.totalDiscount.toString()
          ? responsePo?.data?.summary?.totalDiscount.toString()
          : 0,
    totalInvoicedValue:
      selectedTab === 0 ? (response?.data?.invoicedTotalAmount ?? 0) : 0,
    totalInvoicedQty:
      selectedTab === 0 ? (response?.data?.invoicedTotalQuantity ?? 0) : 0,
  };

  const selectedColumnConfig =
    selectedTab === 0 ? orderColumnConfig : trackPoColumnConfig;

  const additionalColumns = Object.keys(selectedColumnConfig)
    .filter((key) => selectedColumnConfig[key].isAdditional)
    .map((filteredKey) => ({
      ...selectedColumnConfig[filteredKey],
      key: filteredKey,
    }));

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
  const getPaginationField = React.useCallback(
    (field: string) => {
      return (
        (selectedTab === 0
          ? isSearchShow
            ? ordersEnterlistResponse?.data?.[field]
            : response?.data?.[field]
          : isSearchShow
            ? poOrderEnterResponse?.data?.[field]
            : responsePo?.data?.[field]) ?? 0
      );
    },
    [
      isSearchShow,
      response,
      ordersEnterlistResponse,
      responsePo,
      poOrderEnterResponse,
      selectedTab,
    ]
  );

  const onSelectPage = (pageSize: number) => {
    if (selectedTab === 0) {
      setPageSize(pageSize);
      setPageNo(1);
    } else {
      setPoPageSize(pageSize);
      setPoPageNo(1);
    }
  };

  useEffect(() => {
    if (response?.isSuccess && !response?.isUninitialized) {
      setOrdersList(response?.data?.order);
    }
  }, [response]);

  useEffect(() => {
    if (
      ordersEnterlistResponse?.isSuccess &&
      !ordersEnterlistResponse?.isUninitialized
    ) {
      if (ordersEnterlistResponse?.data?.order?.length !== 0) {
        setOrdersList(ordersEnterlistResponse?.data?.order);
      }
    }
  }, [ordersEnterlistResponse]);

  useEffect(() => {
    if (responsePo?.isSuccess && !responsePo?.isUninitialized) {
      if (responsePo?.data?.files) {
        setPOList(responsePo?.data?.files);
      }
    }
  }, [responsePo]);

  useEffect(() => {
    if (
      poOrderEnterResponse?.isSuccess &&
      !poOrderEnterResponse?.isUninitialized
    ) {
      if (poOrderEnterResponse?.data?.files?.length !== 0) {
        setPOList(poOrderEnterResponse?.data?.files);
      }
    }
  }, [poOrderEnterResponse]);

  const listIputItems = [
    ListInputItemOptions.cfa,
    ListInputItemOptions.headDivision,
    ListInputItemOptions.orderStatus,
  ];

  const loginType =
    loggedInUserType === 'principal'
      ? 'principal'
      : loggedInUserType === 'cfa'
        ? 'cfa'
        : 'customer';

  // const showAssignTag =
  // selectedTab === 0 && loggedInUserType === 'distributor';

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <SummaryCardHeader heading={'Orders'} cards={cards} />
      <LinearGradientCard
        cardStyle={{
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
          overflow: 'hidden',
          height: '100%',
        }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <CustomHeader
            left={loggedInUserType === 'distributor' ? ['tabs'] : []}
            right={[
              'search',
              'filter',
              'columns',
              'calendar',
              'settings',
              'other',
              'pagination',
            ]}
            settings={{ onSettingsOpen: () => setOpen(true) }}
            filter={{
              listInputItemOptions:
                loggedInUserType === 'distributor'
                  ? selectedTab === 1
                    ? [...listIputItems, ListInputItemOptions.poImportSource]
                    : [...listIputItems, ListInputItemOptions.importSource]
                  : [
                      ...listIputItems,
                      ListInputItemOptions.customers,
                      ListInputItemOptions.importSource,
                    ],
              stringInputItemOptions: [],
            }}
            heading={{ text: 'Orders' }}
            pagination={{
              startRecord: getPaginationField('startRecord'),
              endRecord: getPaginationField('endRecord'),
              totalRecords: getPaginationField('totalRecords'),
              setPageNo: selectedTab === 1 ? setPoPageNo : setPageNo,
              pageNo: selectedTab === 1 ? poPageNo : pageNo,
              lastPage: Math.ceil(
                getPaginationField('totalRecords') /
                  (selectedTab === 1 ? poPageSize : pageSize)
              ),
              pageSize: selectedTab === 1 ? poPageSize : pageSize,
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
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key:
                      selectedTab === 0
                        ? `${loginType}Orders`
                        : 'customerTrackPO',
                    toggleColumn: val.key,
                  })
                );
              },
            }}
            search={{
              renderSearchCard:
                selectedTab === 0 ? renderSearchCard : renderPoSearchCard,
              searchData: filteredData,
              handleKeyEnter: () =>
                selectedTab === 0 ? getOrders('enter') : fetchPoList('enter'),
              showSearchCard: showSearchCard,
              onCancelSearch: () => {
                dispatch(updateSearchKey(''));
                setIsSearchShow(false);
                selectedTab === 0 ? getOrders() : fetchPoList();
              },
              isLoading:
                orderSearchResponse?.isLoading ||
                poOrderSearchResponse?.isLoading,
              placeholderText:
                selectedTab === 0
                  ? 'Search by Order Number, PO Number and Company Order Number'
                  : 'Search by PO Number',
            }}
            extraJSXElements={
              isUserPermittedToCreateOrder
                ? [
                    <CreateOrderDropdown
                      setHandleCheckBox={setShowCheckboxes}
                    />,
                  ]
                : null
            }
          />
          <AppliedSmartFilterView />
        </View>
        <View style={{ zIndex: -1, flex: 1 }}>
          {selectedTab === 0 ? (
            response?.isUninitialized ||
            response?.isLoading ||
            ordersEnterlistResponse?.isUninitialized ||
            ordersEnterlistResponse?.isLoading ? (
              <View
                // @ts-ignore
                style={{ height: '72vh' }}
              >
                <TableSkeleton
                  // columnCount={Object?.keys(columnConfig)?.length}
                  columnCount={5}
                />
              </View>
            ) : !_.isEmpty(ordersList) ? (
              <OrdersList
                //@ts-ignore
                data={ordersList}
                setSortBy={setSortBy}
                setSelectedIds={setSelectedOrderIds}
                selectedIds={selectedOrderIds}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={modifiedOrderColumnConfig}
                handleNavigate={handleNavigate}
                // showCheckboxes={showAssignTag}
              />
            ) : isSearchShow ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSearchResultsImage}
                heading={'No Search Results Found'}
                text={
                  'We couldn’t find any orders matching your search. Try a different keyword.'
                }
                textContainerStyles={{
                  width: '320px',
                }}
              />
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSearchResultsImage}
                heading={'No Orders Available'}
                text={
                  'No customer orders have been recorded yet. Order details will appear here to help you track value, volume, and fulfillment status.'
                }
                textContainerStyles={{
                  width: '570px',
                }}
              />
            )
          ) : responsePo?.isLoading || poOrderEnterResponse?.isLoading ? (
            <View
              // @ts-ignore
              style={{ height: '72vh' }}
            >
              <TableSkeleton
                // columnCount={Object?.keys(columnConfig)?.length}
                columnCount={5}
              />
            </View>
          ) : !_.isEmpty(poList) ? (
            <PoOrdersList
              navigate={navigate}
              //@ts-ignore
              data={poList}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={trackPoColumnConfig}
              handleNavigate={handleNavigatePo}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              minHeight={'75vh'}
              header={
                filterEmptyPO
                  ? 'Sorry, we couldn’t find any Track PO’s.'
                  : 'No matching track PO’s for the applied filter'
              }
              subHeader={''}
            />
          )}
          <OrderNoteDrawer
            open={open}
            closeDrawer={() => setOpen(false)}
            mode={mode}
            setMode={setMode}
          />
        </View>
      </LinearGradientCard>
    </View>
  );
};
