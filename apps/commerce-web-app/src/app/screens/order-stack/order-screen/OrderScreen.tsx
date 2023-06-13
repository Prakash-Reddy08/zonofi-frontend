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
} from '@zonofi/commerce-masters-stack';
import Icon from 'react-native-easy-icon';
import generateColumns from 'libs/commerce/masters-stack/src/lib/generate-columns/generate-columns';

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
        width: '6vw',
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
        width: '9vw',
        isSortBy: false,
        isNumberList: false,
      },
    ],
    [
      'orderDate',
      {
        name: 'Order Date',
        width: '6vw',
        isSortBy: true,
        isNumberList: false,
        type: 'date'
      },
    ],
    [
      'status',
      {
        name: 'Status',
        width: '9vw',
        isSortBy: false,
        isNumberList: false,
        type: 'status'
      },
    ],
    [
      'coNo',
      {
        name: 'CO No.',
        width: '6vw',
        isSortBy: false,
        isNumberList: false,
      },
    ],
    [
      'skuCount',
      {
        name: 'SKU Count',
        width: '6vw',
        isSortBy: true,
        isNumberList: true,
        type: 'number'
      },
    ],
    [
      'orderedAmt',
      {
        name: 'Ordered Amt',
        width: '6vw',
        isSortBy: false,
        isNumberList: true,
        type: 'number'

      },
    ],
    [
      'invNo',
      {
        name: 'Invoice No.',
        width: '6vw',
        isSortBy: false,
        isNumberList: false,

      },
    ],
    [
      'invAmt',
      {
        name: 'Invoice Amt',
        width: '6vw',
        isSortBy: false,
        isNumberList: true,
        type: 'number'

      },
    ],
    [
      'invQty',
      {
        name: 'Invoice Qty',
        width: '6vw',
        isSortBy: true,
        isNumberList: true,
        type: 'number'

      },
    ],
    // [
    //   'cart',
    //   {
    //     name: '',
    //     width: '3vw',
    //     type: 'action',
    //     render: (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'end',
    //           width: '3vw',
    //           alignItems: 'center',
    //         }}
    //       >
    //         <Icon
    //           type={'antdesign'}
    //           name={'shoppingcart'}
    //           color={'#4481B4'}
    //           size={16}
    //         />
    //       </div>
    //     )
    //   }
    // ],
    // [
    //   'download',
    //   {
    //     name: '',
    //     width: '3vw',
    //     type: 'action',
    //     render: (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'end',
    //           width: '3vw',
    //           alignItems: 'center',
    //         }}
    //       >
    //         <Icon
    //           type={'antdesign'}
    //           name={'download'}
    //           color={'#4481B4'}
    //           size={16}
    //         />
    //       </div>
    //     )
    //   },
      
    // ]
  ];
  const actionColumns = [
    {
      name: '',
      width: '3vw',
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
      width: '3vw',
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

  const defaultColumnMap = new Map(defaultColumnObject);

  const columns = generateColumns({
    rowData: ordersListData,
    defaultColumnMap,
    actionColumns
  }).newColumns;

  const [unfilteredColumns, setUnfilteredColumns] = React.useState(columns);

  const filteredColumns = React.useMemo(() => {
    return unfilteredColumns.filter((column) => column.isVisible !== false);
  }, [unfilteredColumns]);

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
                <OrdersList ordersListData={ordersListData} columns={filteredColumns} navigate={navigate} />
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
