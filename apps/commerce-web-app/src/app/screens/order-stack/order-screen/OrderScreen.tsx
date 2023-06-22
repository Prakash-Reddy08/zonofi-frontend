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
  updateColumnToggleState,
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
  ThemeContext,
  ColumnKey,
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
  useCalculateTableWidth,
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

  const columnConfig = useAppSelector(getConfigByTableKey('trackPO'));
  // // Function to update `isAdditional` for a particular column
  const updateIsAdditional = (key: ColumnKey, value: boolean) => {
    console.log(123);
  };

  const [sortBy, setSortBy] = useState('');
  React.useEffect(() => {
    //Incase of principal login customerWorkspaceId will be empty
    if (selectedPrincipal.sellerId) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageDetails,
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
  ]);

  useEffect(() => {
    if (selectedPrincipal.sellerId) {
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
    if (selectedPrincipal.sellerId) {
      fetchPo({
        workspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          pageNo: pageNo,
          pageSize: poPageDetails,
          sortDirection: sortDirection,
          sortBy: sortBy,
          includeOrderInvoices: true,
          includeSummary: true,
        },
      });
    }
  }, [selectedPrincipal, pageNo, poPageDetails, sortBy, sortDirection]);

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
  const filteredColumns = React.useMemo(() => {
    // updateIsAdditional('DynamicColumn', !columnConfig['DynamicColumn'].isAdditional);

    dispatch(
      updateColumnToggleState({
        key: 'trackPO',
        toggleColumn: 'DynamicColumn',
      })
    );

    console.log(unfilteredColumns, 'unfilteredColumns');

    return unfilteredColumns.filter((column) => column.isVisible !== false);
  }, [unfilteredColumns]);

  const env = getConfigValue('ENV');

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

  const renderSearchCard = (item: any, searchKey: string) => {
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
  const modifiedList = response?.data?.order?.map((item) => {
    const currentObj: any = item;

    return {
      ...currentObj,
      orderNo: { id: item.id, isSpecial: item.isSpecial },
      poNo: item.poFile,
      orderedDate: item.orderMetaData.createdDate,
      skuCount: item?.orderLine?.length,
      orderedAmt: item.total,
      invoiceNo: item?.invoice?.invoices,
      invoiceAmt: item?.invoice?.totalAmount,
      invoiceQty: item?.invoice?.totalQty,
    };
  });

  const tabs = ['Orders', 'Track PO'];

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <SummaryCardHeader
        heading={'Orders'}
        totalOrders={
          selectedTab === 0
            ? response?.data?.totalOrders?.toString() ?? '-'
            : responsePo?.data?.summary?.totalSKUCount.toString()
        }
        totalOrderValue={
          getFormattedAmount(
            Number(
              selectedTab === 0
                ? response?.data?.totalOrderValue
                : responsePo?.data?.summary?.totalOrderValue
            )
          ).toString() ?? '-'
        }
        totalAmountSaved={
          getFormattedAmount(
            Number(
              selectedTab === 0
                ? response?.data?.totalAmountSaved
                : responsePo?.data?.summary?.totalDiscount
            )
          ).toString() ?? '-'
        }
        totalInvoiceValue={
          env === Environment.PHARMAQA ? '₹ 30,00,000.00' : '-'
        }
        totalInvoiceQty={env === Environment.PHARMAQA ? '99,932' : '-'}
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
              selectedTab === 0 ? response?.data?.startRecord ?? 0 : 0,
            endRecord: selectedTab === 0 ? response?.data?.endRecord ?? 0 : 0,
            totalRecords:
              selectedTab === 0 ? response?.data?.totalRecords ?? 0 : 0,
            setPageNo: selectedTab === 0 ? setPageNo : setPoPageNo,
            pageNo: selectedTab === 0 ? pageNo : poPageNo,
            lastPage: Math.ceil(
              selectedTab === 0 ? response?.data?.totalRecords / pageDetails : 0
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
        />
        <AppliedSmartFilterView />
        {selectedTab === 0 ? (
          response?.isFetching ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
            <View style={{ zIndex: -1 }}>
              <OrdersList columns={filteredColumns} data={modifiedList} />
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
            columnConfig={columnConfig}
            setColumnConfig={updateIsAdditional}
          />
        )}
      </LinearGradientCard>
    </View>
  );
};
