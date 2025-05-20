import {
  CreateOrderDropdown,
  OrderSearchCard,
  OrdersList,
  OrderTag,
} from '@zonofi/commerce-orders-stack';
import {
  LinearGradientCard,
  CFA_COMMERCE_ROUTES_VARIABLES,
  ThemeContext,
  highlight,
  useComponentDidUpdate,
  TableSkeleton,
  CUSTOMER_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  EmptyViewNew,
} from '@zonofi/shared';

import React, { useContext, useState, useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  OrderStatusEnum,
  OrderImportSourceEnum,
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
  PoFile,
  updateHeaderVisible,
  useGetLoggedInUserType,
  getSelectedFilterIds,
  ListInputItemOptions,
  useListErpUploadsMutation,
  useLazyGetBulkImportsListQuery,
  getWorkspace,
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
import _, { isEmpty } from 'lodash';
import { SummaryCardHeader } from '@zonofi/commerce-common';
import { ZoButton } from '@zonofi/zo-components';

export const PrincipalOrderScreen: React.FC = () => {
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
  const [selectedOrderIds, setSelectedOrderIds] = useState<
    { id: ''; refOrderNumber: '' }[]
  >([]);
  const navigate = useNavigate();
  const location = useLocation();
  const searchTerm = useAppSelector(getSearchKey);
  const searchActive = useAppSelector(getSearchActive);
  const workspaceDetails = useAppSelector(getWorkspace);
  const companyCode = workspaceDetails?.code;
  const [fetch, response] = useListOrdersMutation();
  const [fetchSearch, responseSearch] = useListOrdersMutation();
  //   const [listErpUploadsAPI, listErpUploadsAPIResponse] =
  //       useListErpUploadsMutation();
  const [getBulkImports, importsResponse] = useLazyGetBulkImportsListQuery();

  const [filteredData, setFilteredData] = useState<PoFile[] | OrderData[]>([]);
  const [fetchOrderFilters] = useOrdersFiltersMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const columnConfig = UseTableConfigSelector('Orders');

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
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const getSelectedIds = (key: ListInputItemOptions) =>
    getSelectedFilterIds(appliedFilters, key);

  const [handleCheckBox, setHandleCheckBox] = useState(false);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const startDate = moment(defaultInitialDates.startDate).format().toString();
  const endDate = moment(defaultInitialDates.endDate).format().toString();
  console.log('pageState', location?.state);
  const handleNavigateOrder = (
    orderId: number,
    customerId?: string,
    importSource?: string
  ) => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    navigate(
      `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
        orderId
      )}?customerId=${customerId}`,
      {
        state: { selectedTab, pageNo, pageSize, importSource },
      }
    );
  };

  const modifiedOrderColumnConfig: any = useMemo(() => {
    let updatedOrderColumnConfig;
    if (handleCheckBox) {
      updatedOrderColumnConfig = {
        ...columnConfig,
        orderNo: {
          ...columnConfig.orderNo,
          isCheckboxField: true,
        },
      };
    } else {
      updatedOrderColumnConfig = {
        ...columnConfig,
        orderNo: {
          ...columnConfig.orderNo,
          isCheckboxField: false,
        },
      };
    }
    return updatedOrderColumnConfig;
  }, [handleCheckBox, columnConfig]);

  const handleNavigatePo = (poFileId: string, customerId: string) => {
    navigate(CFA_COMMERCE_ROUTES_VARIABLES.TRACK_PO_VIEW_DETAILS(poFileId), {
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

  const onNavigate = (
    poFileId: string,
    customerId: string,
    orderId: number,
    importSource: string
  ) => {
    if (importSource === OrderImportSourceEnum.MANUAL) {
      handleNavigateOrder(orderId, customerId, importSource);
    } else {
      handleNavigatePo(poFileId, customerId);
    }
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
        searchKeyword: type === 'enter' || type === 'search' ? searchTerm : '',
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
          tagIds: getSelectedIds(ListInputItemOptions.Ztag)?.map((tagId) =>
            Number(tagId)
          ),
          sourceFilter:
            getSelectedIds(ListInputItemOptions.sourceFilter)?.[0] ?? '',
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
        searchKeyword: type === 'enter' || type === 'search' ? searchTerm : '',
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
          tagIds: getSelectedIds(ListInputItemOptions.Ztag)?.map((tagId) =>
            Number(tagId)
          ),
          sourceFilter:
            getSelectedIds(ListInputItemOptions.sourceFilter)?.[0] ?? '',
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
        searchKeyword: type === 'enter' || type === 'search' ? searchTerm : '',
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
          tagIds: getSelectedIds(ListInputItemOptions.Ztag)?.map((tagId) =>
            Number(tagId)
          ),
          sourceFilter:
            getSelectedIds(ListInputItemOptions.sourceFilter)?.[0] ?? '',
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

  const getBulkUploads = () => {
    getBulkImports({
      companyCode: companyCode,
      pageNo: pageNo,
      pageSize: pageSize,
      body: {
        entity: 'CART_INBOUND',
        includeCustomerCount: true,
      },
    });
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
          onNavigate(
            item?.poFile?.id,
            item?.customerId,
            item?.id,
            item?.importSource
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

  const tabs = [
    { tabName: 'All', tabIcon: '' },
    { tabName: `Waiting For Approval (${wfcCount})`, tabIcon: '' },
    { tabName: 'Drafts', tabIcon: '' },
    { tabName: 'Imported', tabIcon: '' },
  ];

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  // const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);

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
    } else if (selectedTab === 3) {
      getBulkUploads();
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
        tagIds: getSelectedIds(ListInputItemOptions.Ztag)?.map((tagId) =>
          Number(tagId)
        ),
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
    }
  }, [searchTerm]);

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

  const isUserPermittedToCreateOrder = useGetIsUserPermitted(
    CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions
  );
  const ReloadBtn = () => {
    return (
      <div className="erp-refresh-btn">
        <span
          style={theme.fontConfig.semiBold}
          className="erp-refresh-text"
          onClick={getBulkUploads}
        >
          Refresh
        </span>
      </div>
    );
  };

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <SummaryCardHeader heading={'Orders'} cards={cards} />

      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          flex: 1,
        }}
      >
        <View style={{ paddingHorizontal: 20, paddingVertical: 8 }}>
          <CustomHeader
            heading={{ text: 'Orders' }}
            left={['newTabs']}
            right={
              selectedTab === 3
                ? ['other', 'break', 'pagination']
                : [
                    'search',
                    'filter',
                    'columns',
                    'calendar',
                    'other',
                    'break',
                    'pagination',
                  ]
            }
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.cfa,
                ListInputItemOptions.headDivision,
                ListInputItemOptions.orderStatus,
                ListInputItemOptions.customers,
                ListInputItemOptions.importSource,
                ListInputItemOptions.Ztag,
                ListInputItemOptions.sourceFilter,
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
                    ? fetchCfaOrdersList('enter')
                    : selectedTab === 1
                    ? getWFCOrders('enter')
                    : getDraftOrders('enter')
                  : () => {},
              isLoading: responseSearch?.isLoading,
              onCancelSearch: () => {
                dispatch(updateSearchKey(''));
                if (selectedTab === 0) {
                  fetchCfaOrdersList();
                } else if (selectedTab === 1) {
                  getWFCOrders();
                } else if (selectedTab === 2) {
                  getDraftOrders();
                }
              },

              placeholderText:
                'Search by Order Number, PO Number and Company Order Number',
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: 'principalOrders',

                    toggleColumn: val.key,
                  })
                );
              },
            }}
            extraJSXElements={
              isUserPermittedToCreateOrder
                ? [
                    ...(selectedTab === 3 ? [<ReloadBtn />] : []),
                    <CreateOrderDropdown
                      setHandleCheckBox={setHandleCheckBox}
                      showCheckbox={handleCheckBox}
                    />,
                  ]
                : null
            }
          />
          {selectedTab !== 3 && <AppliedSmartFilterView />}
        </View>
        <View style={{ zIndex: -1, flex: 1 }}>
          {response?.isUninitialized ||
          response?.isLoading ||
          importsResponse?.isUninitialized ||
          importsResponse?.isFetching ? (
            <TableSkeleton columnCount={5} />
          ) : (
              selectedTab === 3
                ? !_.isEmpty(importsResponse?.data?.records)
                : !_.isEmpty(response?.data?.order)
            ) ? (
            <OrdersList
              data={response?.data?.order}
              setSortBy={setSortBy}
              setSelectedIds={setSelectedOrderIds}
              fetchOrderRes={fetchCfaOrdersList}
              selectedIds={selectedOrderIds}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={modifiedOrderColumnConfig}
              handleNavigate={(id, customerId, importSource, poFileId) => {
                onNavigate(poFileId, customerId, id, importSource);
              }}
              selectedTab={selectedTab}
              handleCheckBox={handleCheckBox}
              bulkImportsResponse={importsResponse?.data}
            />
          ) : searchTerm ? (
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
          ) : !isEmpty(
              Object.entries(appliedFilters).filter(
                ([key]) => key !== 'sortField'
              )
            ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant schemes.'}
              button={
                <ZoButton
                  onClick={() => {
                    dispatch(clearAppliedFilter());
                  }}
                  label={'Clear Filter'}
                  className="clear-filter-btn primary-font-semibold"
                />
              }
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoOrdersImage}
              heading={'No Orders Available'}
              text={
                'No customer orders have been recorded yet. Order details will appear here to help you track value, volume, and fulfillment status.'
              }
              textContainerStyles={{
                width: '570px',
              }}
              button={
                <CreateOrderDropdown
                  setHandleCheckBox={setHandleCheckBox}
                  showCheckbox={handleCheckBox}
                />
              }
            />
          )}
        </View>
        {handleCheckBox && (
          <OrderTag
            orderRes={[]}
            itemProp={selectedOrderIds}
            fetchOrderRes={fetchCfaOrdersList}
            isFooter={handleCheckBox}
            setSelectedIds={setSelectedOrderIds}
            selectedIds={selectedOrderIds}
            setHandleCheckBox={setHandleCheckBox}
          />
        )}
      </LinearGradientCard>
    </View>
  );
};
