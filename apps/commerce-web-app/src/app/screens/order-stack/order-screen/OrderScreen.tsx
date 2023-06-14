import React, { useContext, useState } from 'react';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  useAppSelector,
  useLazyListOrdersQuery,
  getPrincipalWorkspaceDetails,
  getPaginationKey,
  dispatch,
  updatePaginationKey,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import {
  OrdersList,
  PoOrdersList,
  SummaryCardHeader,
  generateColumns,
  useCalculateTableWidth
} from '@zonofi/commerce-masters-stack';
import Icon from 'react-native-easy-icon';

export const OrderScreen: React.FC = () => {

  const ordersListData: any = [
    {
      id: 1,
      orderNo: '4IXIYFH',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'

    },
    {
      id: 2,
      orderNo: 'X98BO3P',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED BY CFA',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 3,
      orderNo: 'YSJJLIU',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'ACKNOWLEDGED…',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 4,
      orderNo: '37UMCKC',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'REJECTED BY CFA',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 5,
      orderNo: 'RMYKOTG',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'WAITING FOR CONFIRMATION',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 6,
      orderNo: 'X7CSEJ0',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'CONFIRMED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 7,
      orderNo: 'T2Q2ZZZ',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'BILLED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 8,
      orderNo: '6SZZNL4',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'DISPATCHED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 9,
      orderNo: '4IXIYFF',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
    {
      id: 10,
      orderNo: '4IXIYFK',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
      subTotal: '₹ 20,854.00',
      subTotalWithTax: '₹ 20,854.00',
      subTotalWithTaxAmount: '₹ 20,854.00'
    },
  ];

  const navigate = useNavigate();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [fetch, response] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState<string[]>([]);
  const [searchText, setSearchText] = useState('');

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
  };

  React.useEffect(() => {
    //Incase of principal login customerWorkspaceId will be empty
    if (selectedPrincipal.sellerId) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageDetails,
        sortBy: '',
        sortDirection: '',
        includeSummary: true,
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
    pageDetails,
  ]);

  const tabs = [
    {
      id: 0,
      name: 'Orders',
    },
    {
      id: 1,
      name: 'Track PO',
    },
  ];

  const defaultColumnObject: Iterable<any> = [
    [
      'orderNo',
      {
        name: 'Order No.',
        width: '150',
        isSortBy: false,
        isNumberList: false,
        type: 'link',
        // handleNavigate:(id: any) => {  handleNavigate(id)}
      },
    ],
    [
      'poNo',
      {
        name: 'PO No.',
        width: '150',
        isSortBy: false,
        isNumberList: false,
      },
    ],
    [
      'orderDate',
      {
        name: 'Order Date',
        width: '150',
        isSortBy: true,
        isNumberList: false,
        type: 'date'
      },
    ],
    [
      'status',
      {
        name: 'Status',
        width: '150',
        isSortBy: false,
        isNumberList: false,
        type: 'status'
      },
    ],
    [
      'coNo',
      {
        name: 'CO No.',
        width: '150',
        isSortBy: false,
        isNumberList: false,
      },
    ],
    [
      'skuCount',
      {
        name: 'SKU Count',
        width: '110',
        isSortBy: true,
        isNumberList: true,
        type: 'number'
      },
    ],
    [
      'orderedAmt',
      {
        name: 'Ordered Amt',
        width: '150',
        isSortBy: false,
        isNumberList: true,
        type: 'number'

      },
    ],
    [
      'invNo',
      {
        name: 'Invoice No.',
        width: '150',
        isSortBy: false,
        isNumberList: false,

      },
    ],
    [
      'invAmt',
      {
        name: 'Invoice Amt',
        width: '150',
        isSortBy: false,
        isNumberList: true,
        type: 'number'

      },
    ],
    [
      'invQty',
      {
        name: 'Invoice Qty',
        width: '150',
        isSortBy: true,
        isNumberList: true,
        type: 'number'

      },
    ],
    
  ];
  const actionColumns = [
    {
      name: '',
      width: '75',
      type: 'action',
      key: 'cart',
      render: (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'end',
            width: '3vw',
            alignItems: 'center',
          }}
        >
          <Icon
            type={'antdesign'}
            name={'shoppingcart'}
            color={'#4481B4'}
            size={16}
          />
        </div>
      )
    },
    {
      name: '',
      width: '75',
      type: 'action',
      key: 'download',
      render:  (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'end',
            width: '3vw',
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
      )
    }


  ]
  const additionalColumns = [ { key: 'subTotal', name: 'Sub Total' }, 
  { key: 'subTotalWithTax', name: 'Sub Total' }, 
  { key: 'subTotalWithTaxAmount', name: ' Sub Total'}
]

  const defaultColumnMap = new Map(defaultColumnObject);

  const columns = generateColumns({
    rowData: ordersListData,
    defaultColumnMap,
    actionColumns,
    additionalColumns
  }).newColumns;

  const [unfilteredColumns, setUnfilteredColumns] = React.useState(columns);
  console.log(unfilteredColumns, columns, 'columns initial test 543')
  const filteredColumns = React.useMemo(() => {
    return unfilteredColumns.filter((column) => column.isVisible !== false);
  }, [unfilteredColumns]);

  const calculatedWidth = useCalculateTableWidth(defaultColumnObject, actionColumns, additionalColumns, filteredColumns).countResult;

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.5%', width: '100%' }}
    >
      <SummaryCardHeader
        heading={'Orders'}
        totalOrders={'142'}
        totalOrderValue={'₹ 48,92,834.00'}
        totalAmountSaved={'₹ 5,34,483.00'}
        totalInvoiceValue={'₹ 30,00,000.00'}
        totalInvoiceQty={'99,932'}
      />
      <LinearGradientCard
        cardStyle={{
          margin: 8,
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
        }}
      >
        <CustomHeader
          heading={''}
          includeFilter={true}
          includePagination={true}
          includeSearch={true}
          includeTabs={true}
          includeCalendar={true}
          startRecord={response?.data?.startRecord ?? 0}
          endRecord={response?.data?.endRecord ?? 0}
          totalRecords={response?.data?.totalRecords ?? 0}
          setPageNo={setPageNo}
          pageNo={pageNo}
          lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
          listInputItemOptions={[]}
          onSelect={onSelectPage}
          searchText={searchText}
          setSearchText={setSearchText}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
          tabContent={tabs}
          dateSelectionRange={dateSelectionRange}
          setDateSelectionRange={setDateSelectionRange}
          isOpen={openCalender}
          setIsOpen={setOpenCalender}
          includeColumnFilter={true}
          columns={unfilteredColumns}
          setColumns={setUnfilteredColumns}
        />
        {response?.isFetching ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          // eslint-disable-next-line react/jsx-no-useless-fragment
          <>
            {selectedTab === 0 ? (
              <View style={{ zIndex: -1 }}>
                <OrdersList calculatedWidth={calculatedWidth} ordersListData={ordersListData} columns={filteredColumns} navigate={navigate} />
              </View>
            ) : (
              <View style={{ zIndex: -1 }}>
                <PoOrdersList navigate={navigate} />
              </View>
            )}
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
