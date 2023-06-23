import {
  CreateOrderDropdown,
  OrderSearchCard,
  OrdersList,
  generateColumns,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import { ROUTES } from '../../../navigation';
import { CustomHeader } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  updateColumnToggleState,
  useAppSelector,
  useLazyListOrdersQuery,
  getConfigByTableKey,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';

export const CfaOrderScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();

  const [fetch, response] = useLazyListOrdersQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const columnConfig = useAppSelector(getConfigByTableKey('principalOrders'));

  const [selectedTab, setSelectedTab] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [openCalender, setOpenCalender] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  const handleNavigate = (id: number) => {
    navigate(`/admin/orderDetails?oid=${id}`);
  };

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
    if (selectedPrincipal.sellerId) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageSize,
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
      });
    }
  }, [
    selectedPrincipal,
    dateSelectionRange,
    appliedFilters,
    pageNo,
    pageSize,
  ]);

  React.useEffect(() => {
    if( selectedTab === 0   ){

      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageSize,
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
      });

    } else {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageSize,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        filter:'{ status: ["waitingForCNF"] }',
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
      });    }

  }, [ selectedTab ])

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
        handleNavigate={(id: number) => {}}
      />
    );
  };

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

  const tabs = ['All', 'Waiting For Confirmation (5)'];

  return (
    <View
      style={{
        borderRadius: 4,
        overflow: 'hidden',
        flex: 1,
        marginHorizontal: 8,
        padding: 8,
        paddingTop: 0,
        height: '100%',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginVertical: 10,
        }}
      >
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 24,
            color: theme.text.primary,
          }}
        >
          Orders
        </Text>
        <CreateOrderDropdown
          uploadOrderFilePath={ROUTES.CFA_CREATE_ORDER_SELECT_CUSTOMER}
          searchAndOrderPath={ROUTES.CFA_CUSTOMERS_SCREEN}
          isCfa={true}
        />
      </View>
      <LinearGradientCard
        cardStyle={{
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
            'break',
            'pagination',
          ]}
          filter={{ listInputItemOptions: [], stringInputItemOptions: [] }}
          pagination={{
            startRecord: response?.data?.startRecord ?? 0,
            endRecord: response?.data?.endRecord ?? 0,
            totalRecords: response?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(response?.data?.totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: setPageSize,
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
            searchData: response?.data?.order,
            handleKeyEnter: () => {},
          }}
        />
        <AppliedSmartFilterView />
        {response?.isFetching ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View style={{ zIndex: -1 }}>
            <OrdersList
              data={response?.data?.order}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              handleNavigate={handleNavigate}
            />
          </View>
        )}
      </LinearGradientCard>
    </View>
  );
};
