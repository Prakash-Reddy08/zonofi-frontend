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
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  Environment,
  getConfigValue,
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
  generateColumns,
} from '@zonofi/commerce-masters-stack';
import Icon from 'react-native-easy-icon';
import { ROUTES } from '../../../navigation';

export const OrderScreen: React.FC = () => {
  const navigate = useNavigate();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [pageNo, setPageNo] = useState(1);
  const [poPageNo, setPoPageNo] = useState(1);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [poPageDetails, setPoPageSize] = useState(pagination);
  const [fetch, response] = useLazyListOrdersQuery();
  const [fetchPo, responsePo] = useLazyListPoOrdersQuery();
  const [fetchSearch, orderSearchResponse] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState<string[]>([]);
  const [searchText, setSearchText] = useState('');
  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPoPageSize(pageSize);
  };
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

  React.useEffect(() => {
    //Incase of principal login customerWorkspaceId will be empty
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
    dateSelectionRange,
    pageNo,
    filters,
    pageDetails,
    appliedFilters,
    sortBy,
    sortDirection,
  ]);

  useEffect(() => {
    if (selectedPrincipal.sellerId && searchText) {
      fetchSearch({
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
        searchKeyword: searchText,
      });
    }
  }, [selectedPrincipal, searchText]);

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

  const defaultColumnObject: Iterable<any> = [
    [
      'orderNo',
      {
        name: 'Order No.',
        isSortBy: false,
        isNumberList: false,
        type: 'entityNavigate',
        handleNavigate: handleNavigate,
      },
    ],
    [
      'poNo',
      {
        name: 'PO No.',
        isSortBy: false,
        isNumberList: false,
        type: 'entityNumber',
      },
    ],
    [
      'orderDate',
      {
        name: 'Order Date',
        isSortBy: true,
        isNumberList: false,
        type: 'date',
      },
    ],
    [
      'status',
      {
        name: 'Status',
        isSortBy: false,
        isNumberList: false,
        type: 'status',
      },
    ],
    [
      'coNo',
      {
        name: 'CO No.',
        isSortBy: false,
        isNumberList: false,
        type: 'defaultFlexStart',
      },
    ],
    [
      'skuCount',
      {
        name: 'SKU Count',
        isSortBy: true,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
    [
      'orderedAmt',
      {
        name: 'Ordered Amt',
        isSortBy: false,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
    [
      'invNo',
      {
        name: 'Invoice No.',
        isSortBy: false,
        isNumberList: false,
        type: 'entityNumber',
      },
    ],
    [
      'invAmt',
      {
        name: 'Invoice Amt',
        isSortBy: false,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
    [
      'invQty',
      {
        name: 'Invoice Qty',
        isSortBy: true,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
  ];
  const actionColumns = [
    {
      name: '',
      width: '6',
      type: 'action',
      key: 'download',
      render: (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'end',
            width: '6vw',
            alignItems: 'center',
          }}
        >
          <Icon
            type={'antdesign'}
            name={'download'}
            color={'#4481B4'}
            size={16}
          />
        </div>
      ),
    },
  ];
  const additionalColumns = [
    { key: 'subTotal', name: 'Sub Total' },
    { key: 'orderedBy', name: 'Ordered By' },
    { key: 'totalItems', name: 'Total Items' },
    { key: 'totalOrderValue', name: 'Total Order Value' },
    { key: 'orderSavings', name: 'Order Savings' },
    { key: 'divisions', name: 'Divisions' },
    { key: 'cfa', name: 'CFA' },
    { key: 'invoicedItems', name: 'Invoiced Items' },
    { key: 'invoicedValue', name: 'Invoiced Value' },
    { key: 'orderValue', name: 'Order Value' },
  ];

  const defaultColumnMap = new Map(defaultColumnObject);

  const columns = generateColumns({
    defaultColumnMap,
    actionColumns,
    additionalColumns,
  }).newColumns;

  const [unfilteredColumns, setUnfilteredColumns] = React.useState(columns);

  React.useEffect(() => {
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)
      : [''];
    if (selectedDateFilters[0].length === 0) {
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
        poNo={item?.poFile?.map((x) => x?.poNo)}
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
          position: 'relative',
          overflow: 'hidden',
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
          filter={{ listInputItemOptions: [], stringInputItemOptions: [] }}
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
            columns: unfilteredColumns,
            setColumns: setUnfilteredColumns,
          }}
          search={{
            renderSearchCard: renderSearchCard,
            searchData: orderSearchResponse?.data?.order,
            handleKeyEnter: () => {},
          }}
          extraJSXElements={[
            <CreateOrderDropdown
              uploadOrderFilePath={ROUTES.PRINCIPAL_ORDER_CREATE_ORDER_MAPPING}
              searchAndOrderPath={ROUTES.SEARCH_AND_ADD_SCREEN}
            />,
          ]}
          placeholderText="Search by Order No."
        />
        <AppliedSmartFilterView />
        {selectedTab === 0 ? (
          response?.isFetching ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
            <View style={{ zIndex: -1 }}>
              <OrdersList
                data={response.data?.order}
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={columnConfig}
                handleNavigate={handleNavigate}
              />
            </View>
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
      </LinearGradientCard>
    </View>
  );
};
