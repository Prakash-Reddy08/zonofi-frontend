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
  ListInputItemOptions,
  getSearchKey,
  updateColumnToggleState,
  getCartModalState,
  clearAppliedFilter,
  updateSearchKey,
  updateSearchActive,
  getSelectedPrincipalAccount,
  updateCalendarInputItem,
  updateAppliedFilters,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  getFormattedAmount,
  highlight,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
  useComponentDidUpdate,
} from '@zonofi/shared';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  UseTableConfigSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { View } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  OrderSearchCard,
  CreateOrderDropdown,
  OrdersList,
  PoOrdersList,
  SummaryCardHeader,
  PoorderSearchCard,
} from '@zonofi/commerce-masters-stack';
import { ROUTES } from '../../../navigation';

export const OrderScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const cartModal = useAppSelector(getCartModalState);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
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
  const [fetchOrdersEnterlist, ordersEnterlistResponse] =
    useListOrdersMutation();
  const [fetchPo, responsePo] = useListPoOrdersMutation();
  const [fetchSearch, orderSearchResponse] = useListOrdersMutation();
  const [fetchPoSearch, poOrderSearchResponse] = useListPoOrdersMutation();

  const [isSearchShow, setIsSearchShow] = useState(false);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [filterEmptyPO, setFilterEmptyPO] = useState(false);

  const orderColumnConfig = UseTableConfigSelector('Orders');
  const trackPoColumnConfig = useAppSelector(getConfigByTableKey('trackPO'));

  const handleNavigate = (id: number) => {
    navigate(
      PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
        PHARMA_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id),
      {
        state: { selectedTab, pageNo, pageSize, appliedFilters },
      }
    );
    // navigate(
    //   `/admin/${checkRouteType(
    //     selectedPrincipal?.type ?? ''
    //   )}/orderDetails?oid=${id}`,
    //   {
    //     state: { selectedTab: selectedTab },
    //   }
    // );
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
  };

  const handleNavigatePo = (id: string) => {
    navigate(
      PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
        PHARMA_ROUTES_VARIABLES.TRACK_PO_VIEW_DETAILS(id),
      {
        state: { selectedTab, poPageNo, poPageSize, appliedFilters },
      }
    );
    // navigate()
    // navigate(
    //   `/admin/${checkRouteType(
    //     selectedPrincipal?.type ?? ''
    //   )}/poOrderDetails?oid=${id}`,
    //   {
    //     state: { selectedTab: selectedTab },
    //   }
    // );
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
  };

  //TODO: whole screen has to be revamped
  const [sortBy, setSortBy] = useState('orderDate');

  const getSelectedIds = (key) => {
    const listInputItem = appliedFilters?.listInputItem;
    const selectedFilters = listInputItem && Object.entries(listInputItem);
    const found: any = selectedFilters?.find(([k]) => k === key);
    return found ? found[1]?.filter((x) => x.selected)?.map((x) => x.id) : [];
  };

  useEffect(() => {
    // setPageNo(1);
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
    }
  }, [searchTerm, appliedFilters]);

  useEffect(() => {
    if (orderSearchResponse?.isSuccess) {
      setShowSearchCard(false);
      setIsSearchShow(true);
    }
  }, [ordersEnterlistResponse]);

  const getOrders = () => {
    if (selectedPrincipal.sellerId && pageNo && pageSize) {
      fetch({
        params: {
          customerWorkspaceId: selectedPrincipal.customerId,
          workspaceId: selectedPrincipal.sellerId,
        },
        body: {
          workspaceId: selectedPrincipal.sellerId,
          customerId: selectedPrincipal.inviteId,
          pageNo: pageNo,
          pageSize: pageSize,
          sortBy: sortBy,
          sortDirection: sortDirection,
          includeSummary: true,
          includeInvoice: true,
          startDate: moment(dateSelectionRange?.startDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          endDate: moment(dateSelectionRange?.endDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          searchKeyword: searchTerm,
          filterModel: {
            divisionIds: getSelectedIds(ListInputItemOptions.divisions),
            cfaIds: getSelectedIds(ListInputItemOptions.cfa),
            status: getSelectedIds(ListInputItemOptions.orderStatus),
          },
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
        },
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
      });
    }
  };

  const tabDependencies = {
    0: [selectedPrincipal, dateSelectionRange, pageNo, pageSize, sortDirection],
    1: [
      selectedPrincipal,
      dateSelectionRange,
      poPageNo,
      poPageSize,
      sortDirection,
    ],
  };
  useEffect(() => {
    if (!cartModal && selectedTab === 0) {
      getOrders();
    }
    if (!cartModal && selectedTab === 1) {
      fetchPoList();
    }
  }, [cartModal, selectedTab, appliedFilters, ...tabDependencies[selectedTab]]);

  const handleSearch = (eventType: string) => {
    const params = {
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        startDate: moment(dateSelectionRange?.startDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        searchKeyword: searchTerm,
        filterModel: {
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: getSelectedIds(ListInputItemOptions.orderStatus),
        },
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0 ? true : false,
    };

    if (eventType === 'searchTerm') {
      if (searchTerm && selectedPrincipal.sellerId && selectedTab === 0) {
        fetchSearch(params);
      } else if (
        searchTerm &&
        selectedPrincipal.sellerId &&
        selectedTab === 1
      ) {
        fetchPoSearch({
          workspaceId: selectedPrincipal?.sellerId,
          body: {
            customerId: selectedPrincipal?.inviteId,
            pageNo: poPageNo,
            pageSize: poPageSize,
            sortDirection: sortDirection,
            sortBy: sortBy,
            includeSummary: true,
            searchKey: searchTerm,
            startDate: moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            ),
            endDate: moment(dateSelectionRange?.endDate?.toString()).format(
              'YYYY-MM-DD'
            ),
          },
        });
      }
    } else {
      if (selectedTab === 0) {
        fetchOrdersEnterlist(params);
      } else if (selectedTab === 1) {
        fetchPoList();
      }
    }
  };
  useEffect(() => {
    setShowSearchCard(true);
    if (searchTerm) {
      handleSearch('searchTerm');
    }
    setIsSearchShow(false);
  }, [searchTerm]);

  useComponentDidUpdate(() => {
    if (_.isEmpty(searchTerm)) {
      if (selectedTab === 0) {
        getOrders();
      } else {
        fetchPoList();
      }
    }
  }, [searchTerm]);

  const handleKeyEnter = () => {
    if (selectedTab === 0) {
      setPageNo(1);
      setPageSize(20);
    } else {
      setPoPageNo(1);
      setPoPageSize(20);
    }
    setShowSearchCard(false);
    handleSearch('keyEnter');
    setIsSearchShow(true);
  };

  const fetchPoList = () => {
    fetchPo({
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId,
        pageNo: poPageNo,
        pageSize: poPageSize,
        sortDirection: sortDirection,
        sortBy: sortBy,
        includeSummary: true,
        searchKey: searchTerm,
        startDate: moment(dateSelectionRange?.startDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        orderStates: getSelectedIds(ListInputItemOptions.orderStatus),
        filterParams: [
          ...getSelectedIds(ListInputItemOptions.cfa),
          ...getSelectedIds(ListInputItemOptions.divisions),
        ],
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0 ? true : false,
    });
  };

  useEffect(() => {
    if (
      !cartModal &&
      appliedFilters &&
      Object.keys(appliedFilters).length !== 0
    ) {
      if (!cartModal && selectedTab === 0) {
        getOrders();
      }
      if (!cartModal && selectedTab === 1) {
        fetchPoList();
      }
    }
  }, [cartModal, selectedTab, appliedFilters, ...tabDependencies[selectedTab]]);

  useEffect(() => {
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
      : [];
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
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
        coNo={item?.orderMetaData?.erpOrderNumber ?? '-'}
        refOrderNumber={item?.orderMetaData?.refOrderNumber}
        skuCount={item?.skucount}
        orderedAmt={item?.subTotalWithTaxAmount ?? '0'}
        invoiceNo={item?.invoice?.invoiceLines?.[0]?.invoiceNumber ?? '-'}
        invoiceAmt={item?.invoice?.totalAmount}
        enableDivider={true}
        handleNavigate={() => handleNavigate(item?.id?.toString())}
        orderId={item?.id}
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
  }, [appliedFilters, response]);

  useEffect(() => {
    if (!_.isEmpty(responsePo?.data?.files)) {
      setFilterEmptyPO(false);
    } else {
      setFilterEmptyPO(true);
    }
  }, [responsePo, appliedFilters]);

  //clear the applied filters on tab-change & unmount
  useEffect(() => {
    dispatch(clearAppliedFilter());
    setDateSelectionRange({
      startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    });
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
          startDate: new Date(moment(temp[0], 'DD MMMM YYYY').toISOString()),
          endDate: new Date(moment(temp[1], 'DD MMMM YYYY').toISOString()),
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
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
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
        ? response?.data?.totalRecords?.toString() ?? '-'
        : responsePo?.data?.totalRecords?.toString() ?? '-',
    totalOrderValue:
      selectedTab === 0 && response?.data?.totalOrderValue
        ? getFormattedAmount(Number(response?.data?.totalOrderValue))
        : selectedTab === 1 && responsePo?.data?.summary?.totalOrderValue
        ? getFormattedAmount(Number(responsePo?.data?.summary?.totalOrderValue))
        : '-',
    totalAmountSaved:
      selectedTab === 0 && response?.data?.totalAmountSaved
        ? getFormattedAmount(Number(response?.data?.totalAmountSaved))
        : selectedTab === 1 && responsePo?.data?.summary?.totalDiscount
        ? getFormattedAmount(Number(responsePo?.data?.summary?.totalDiscount))
        : '-',
    totalInvoicedValue:
      selectedTab === 0
        ? getFormattedAmount(Number(response?.data?.invoicedTotalAmount)) ?? '-'
        : '-',
    totalInvoicedQty:
      selectedTab === 0 ? response?.data?.invoicedTotalQuantity ?? '-' : '-',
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
          : responsePo?.data?.[field]) ?? 0
      );
    },
    [isSearchShow, ordersEnterlistResponse, response, responsePo, selectedTab]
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

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <SummaryCardHeader heading={'Orders'} cards={cards} />
      <LinearGradientCard
        cardStyle={{
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
        }}
      >
        <CustomHeader
          left={['tabs']}
          right={[
            'search',
            'filter',
            'columns',
            'calendar',
            'other',
            'pagination',
          ]}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.divisions,
              ListInputItemOptions.orderStatus,
            ],
            stringInputItemOptions: [],
          }}
          heading={{ text: 'orders' }}
          pagination={{
            startRecord: getPaginationField('startRecord'),
            endRecord: getPaginationField('endRecord'),
            totalRecords: getPaginationField('totalRecords'),
            setPageNo: selectedTab === 0 ? setPageNo : setPoPageNo,
            pageNo: selectedTab === 0 ? pageNo : poPageNo,
            lastPage: Math.ceil(
              getPaginationField('totalRecords') /
                (selectedTab === 0 ? pageSize : poPageSize)
            ),
            pageSize: selectedTab === 0 ? pageSize : poPageSize,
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
                  key: selectedTab === 0 ? 'customerOrders' : 'trackPO',
                  toggleColumn: val.key,
                })
              );
            },
          }}
          search={{
            renderSearchCard:
              selectedTab === 0 ? renderSearchCard : renderPoSearchCard,
            searchData:
              selectedTab === 0
                ? orderSearchResponse?.data?.order
                : poOrderSearchResponse?.data?.files,
            handleKeyEnter: handleKeyEnter,
            showSearchCard: showSearchCard,
            isLoading:
              selectedTab === 0
                ? orderSearchResponse?.isLoading
                : poOrderSearchResponse?.isLoading,
            placeholderText:
              'Search by Order Number, PO Number and Company Order Number',
          }}
          extraJSXElements={
            useGetLoggedInUserType() === 'distributor'
              ? [
                  <CreateOrderDropdown
                    uploadOrderFilePath={PHARMA_ROUTES.UPLOAD_ORDER}
                    searchAndOrderPath={PHARMA_ROUTES.MANUAL_ORDER}
                  />,
                ]
              : null
          }
        />
        <AppliedSmartFilterView />
        <View style={{ zIndex: -1, flex: 1 }}>
          {selectedTab === 0 ? (
            response?.isLoading ? (
              <View style={{ height: '100vh' }}>
                <LoadingSpinner size={'large'} />
              </View>
            ) : (
                isSearchShow
                  ? !_.isEmpty(ordersEnterlistResponse?.data?.order)
                  : !_.isEmpty(response?.data?.order)
              ) ? (
              <OrdersList
                data={
                  isSearchShow
                    ? ordersEnterlistResponse.data?.order
                    : response.data?.order
                }
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={orderColumnConfig}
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
            )
          ) : responsePo?.isLoading ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : !_.isEmpty(responsePo?.data?.files) ? (
            <PoOrdersList
              navigate={navigate}
              data={responsePo?.data?.files}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={trackPoColumnConfig}
              handleNavigate={handleNavigatePo}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              header={
                filterEmptyPO
                  ? 'Sorry, we couldn’t find any Track PO’s.'
                  : 'No matching track PO’s for the applied filter'
              }
              subHeader={''}
            />
          )}
        </View>
      </LinearGradientCard>
    </View>
  );
};
