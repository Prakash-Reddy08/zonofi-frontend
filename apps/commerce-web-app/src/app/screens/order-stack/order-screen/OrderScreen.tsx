import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  useAppSelector,
  useLazyListOrdersQuery,
  getPrincipalWorkspaceDetails,
  getPaginationKey,
  dispatch,
  updatePaginationKey,
  useLazyListPoOrdersQuery,
  getConfigByTableKey,
  updateHeaderVisible,
  getAppliedFilters,
  ListInputItemOptions,
  getSearchKey,
  updateColumnToggleState,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  getFormattedAmount,
  LinearGradientCard,
  LoadingSpinner,
} from '@zonofi/shared';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  OrderSearchCard,
  CreateOrderDropdown,
  OrdersList,
  PoOrdersList,
  SummaryCardHeader,
} from '@zonofi/commerce-masters-stack';
import { ROUTES } from '../../../navigation';

// const additionalColumnsConstant = [
//   { key: 'subTotal', name: 'Sub Total' },
//   { key: 'orderedBy', name: 'Ordered By' },
//   { key: 'totalItems', name: 'Total Items' },
//   { key: 'totalOrderValue', name: 'Total Order Value' },
//   { key: 'orderSavings', name: 'Order Savings' },
//   { key: 'divisions', name: 'Divisions' },
//   { key: 'cfa', name: 'CFA' },
//   { key: 'invoicedItems', name: 'Invoiced Items' },
//   { key: 'invoicedValue', name: 'Invoiced Value' },
//   { key: 'orderValue', name: 'Order Value' },
// ];

export const OrderScreen: React.FC = () => {
  const navigate = useNavigate();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const searchTerm = useAppSelector(getSearchKey);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [pageNo, setPageNo] = useState(1);
  const [poPageNo, setPoPageNo] = useState(1);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [poPageDetails, setPoPageSize] = useState(pagination);
  const [fetch, response] = useLazyListOrdersQuery();
  const [fetchOrdersEnterlist, ordersEnterlistResponse] =
    useLazyListOrdersQuery();
  const [fetchPo, responsePo] = useLazyListPoOrdersQuery();
  const [fetchSearch, orderSearchResponse] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState<string[]>([]);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPoPageSize(pageSize);
  };
  // const [additionalColumns, setAdditonalColumns] = useState(
  //   additionalColumnsConstant
  // );
  const [sortDirection, setSortDirection] = useState('ASC');

  const handleNavigate = (id: number) => {
    navigate(
      `/admin/${checkRouteType(
        selectedPrincipal?.type ?? ''
      )}/orderDetails?oid=${id}`
    );
    dispatch(updateHeaderVisible(false));
  };

  //TODO: whole screen has to be revamped
  const columnConfig = useAppSelector(getConfigByTableKey('principalOrders'));
  const poOrdersColumnConfig = useAppSelector(getConfigByTableKey('trackPO'));

  const [sortBy, setSortBy] = useState('orderPlacedAt');

  const getSelectedIds = (key) => {
    const listInputItem = appliedFilters?.listInputItem;
    const selectedFilters = listInputItem && Object.entries(listInputItem);
    const found = selectedFilters?.find(([k]) => k === key);
    return found ? found[1]?.filter((x) => x.selected)?.map((x) => x.id) : [];
  };

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
    }
  }, [searchTerm]);

  React.useEffect(() => {
    if (orderSearchResponse?.isSuccess) {
      setShowSearchCard(false);
      setIsSearchShow(true);
    }
  }, [ordersEnterlistResponse]);

  const getOrders = () => {
    if (selectedPrincipal.sellerId && pageNo && pageDetails) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageDetails,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeSummary: true,
        includeInvoice: true,
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
        searchKeyword: searchTerm,
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
        divisionIds: getSelectedIds(ListInputItemOptions.divisions)
          ?.map((id) => `divisionIds[]=${id}`)
          .join('&'),
        cfaIds: getSelectedIds(ListInputItemOptions.cfa)
          ?.map((id) => `cfaIds[]=${id}`)
          .join('&'),
        status: getSelectedIds(ListInputItemOptions.orderStatus)
          ?.map((id) => `cfaIds[]=${id}`)
          .join('&'),
        filter:
          filters.length > 0
            ? JSON.stringify({
                status: filters,
              })
            : '',
      });
    }
  };

  React.useEffect(() => {
    //Incase of principal login customerWorkspaceId will be empty
    getOrders();
  }, [
    selectedPrincipal,
    dateSelectionRange,
    pageNo,
    filters,
    pageDetails,
    appliedFilters,
    sortBy,
    sortDirection,
  ]);

  const handleSearch = (eventType: string) => {
    const params = {
      customerWorksapceId: selectedPrincipal.customerId,
      workspaceId: selectedPrincipal.sellerId,
      transactionType: selectedPrincipal.type,
      sortBy: 'orderPlacedAt',
      sortDirection: 'DESC',
      includeSummary: true,
      includeInvoice: true,
      startDate: moment(dateSelectionRange?.startDate.toString()).format(
        'YYYY-MM-DD'
      ),
      endDate: moment(dateSelectionRange?.endDate.toString()).format(
        'YYYY-MM-DD'
      ),
      searchKeyword: searchTerm,
    };
    if (eventType === 'searchTerm') {
      if (searchTerm && selectedPrincipal.sellerId) {
        fetchSearch(params);
      }
    } else {
      fetchOrdersEnterlist(params);
    }
  };

  useEffect(() => {
    setShowSearchCard(true);
    handleSearch('searchTerm');
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
    setIsSearchShow(true);
  };

  useEffect(() => {
    if (selectedPrincipal.sellerId && selectedTab === 1) {
      fetchPo({
        workspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          pageNo: poPageNo,
          pageSize: poPageDetails,
          sortDirection: sortDirection,
          sortBy: sortBy,
          includeOrderInvoices: true,
          includeSummary: true,
        },
      });
    }
  }, [
    selectedPrincipal,
    poPageNo,
    poPageDetails,
    sortBy,
    sortDirection,
    selectedTab,
  ]);

  React.useEffect(() => {
    if (_.isEmpty(appliedFilters?.calendarInputItem)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const renderSearchCard = (item: any) => {
    return (
      <OrderSearchCard
        id={item?.id}
        date={moment(item?.documentDate).format('DD/MM/YYYY')}
        poNo={item?.poFile?.poNo ?? ''}
        status={item?.status}
        coNo={'-'}
        skuCount={item?.orderLine?.data}
        orderedAmt={item?.total}
        invoiceNo={'-'}
        invoiceAmt={'-'}
        enableDivider={true}
        handleNavigate={handleNavigate}
      />
    );
  };

  const tabs = ['Orders', 'Track PO'];

  const summaryData = {
    totalOrders:
      selectedTab === 0
        ? response?.data?.totalOrders?.toString() ?? '-'
        : responsePo?.data?.summary?.totalSKUCount.toString() ?? '-',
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
    totalInvoicedValue: '-',
    totalInvoicedQty: '-',
  };

  const additionalColumns = Object.values(columnConfig).filter(
    (item) => item.isAdditional
  );

  console.log(columnConfig, additionalColumns, 'colum config is it updating');

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <SummaryCardHeader
        heading={'Orders'}
        totalOrders={summaryData.totalOrders}
        totalOrderValue={summaryData.totalOrderValue}
        totalAmountSaved={summaryData.totalAmountSaved}
        totalInvoicedValue={summaryData.totalInvoicedValue}
        totalInvoicedQty={summaryData.totalInvoicedQty}
      />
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
            startRecord:
              selectedTab === 0
                ? response?.data?.startRecord ?? 0
                : responsePo?.data?.startRecord ?? 0,
            endRecord:
              selectedTab === 0
                ? response?.data?.endRecord ?? 0
                : responsePo?.data?.endRecord ?? 0,
            totalRecords:
              selectedTab === 0
                ? response?.data?.totalRecords ?? 0
                : responsePo?.data?.totalRecords,
            setPageNo: selectedTab === 0 ? setPageNo : setPoPageNo,
            pageNo: selectedTab === 0 ? pageNo : poPageNo,
            lastPage: Math.ceil(
              selectedTab === 0
                ? response?.data?.totalRecords / pageDetails ?? 0
                : responsePo?.data?.totalRecords / pageDetails
            ),
            pageSize: selectedTab === 0 ? pageDetails : poPageDetails,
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
              console.log(val, 'updateColumnToggleState');
              dispatch(
                updateColumnToggleState({
                  key: 'principalOrders',
                  toggleColumn: val.key,
                })
              );
            },
          }}
          search={{
            renderSearchCard: renderSearchCard,
            searchData: orderSearchResponse?.data?.order,
            handleKeyEnter: handleKeyEnter,
            showSearchCard: showSearchCard,
          }}
          extraJSXElements={[
            <CreateOrderDropdown
              uploadOrderFilePath={ROUTES.PRINCIPAL_ORDER_CREATE_ORDER_MAPPING}
              searchAndOrderPath={ROUTES.SEARCH_AND_ADD_SCREEN}
            />,
          ]}
          placeholderText="Search by Order No."
          headerType="orders"
        />
        <AppliedSmartFilterView />
        <View style={{ zIndex: -1, flex: 1 }}>
          {selectedTab === 0 ? (
            response?.isFetching ? (
              <View style={{ height: '100vh' }}>
                <LoadingSpinner size={'large'} />
              </View>
            ) : (
              <OrdersList
                data={
                  isSearchShow
                    ? ordersEnterlistResponse.data?.order
                    : response.data?.order
                }
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={columnConfig}
                handleNavigate={handleNavigate}
                additionalColumns={additionalColumns}
              />
            )
          ) : responsePo?.isFetching ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
            <PoOrdersList
              navigate={navigate}
              data={responsePo?.data?.files}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={poOrdersColumnConfig}
            />
          )}
        </View>
      </LinearGradientCard>
    </View>
  );
};
