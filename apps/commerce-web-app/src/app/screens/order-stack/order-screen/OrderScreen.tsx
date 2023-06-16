import React, { useContext, useEffect, useState } from 'react';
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
} from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';
import _, { isEmpty } from 'lodash';
import {
  OrderSearchCard,
  CreateOrderDropdown,
  OrdersList,
  PoOrdersList,
  ProductDetailsDrawer,
  SummaryCardHeader,
  generateColumns,
  useCalculateTableWidth,
} from '@zonofi/commerce-masters-stack';
import Icon from 'react-native-easy-icon';
import { ROUTES } from '../../../navigation';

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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
      subTotalWithTaxAmount: '₹ 20,854.00',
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
  const [poPageNo, setPoPageNo] = useState(1);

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
        sortDirection: 'ASC',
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
    dateSelectionRange?.startDate,
    dateSelectionRange?.endDate,
    pageNo,
    filters,
    pageDetails,
  ]);

  useEffect(() => {
    if (selectedPrincipal.sellerId) {
      fetchSearch({
        customerWorksapceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        sortBy: 'orderPlacedAt',
        sortDirection: 'ASC',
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
          includeActiveOrders: false,
          sortDirection: sortDirection,
          sortBy: sortBy,
          includeOrderInvoices: true,
          includeSummary: true,
        },
      });
    }
  }, [selectedPrincipal, pageNo, poPageDetails, sortBy, sortDirection]);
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
        width: '9',
        isSortBy: false,
        isNumberList: false,
        type: 'entityNavigate',
        // handleNavigate:(id: any) => {  handleNavigate(id)}
      },
    ],
    [
      'poNo',
      {
        name: 'PO No.',
        width: '9',
        isSortBy: false,
        isNumberList: false,
        type: 'entityNumber'
      },
    ],
    [
      'orderDate',
      {
        name: 'Order Date',
        width: '6',
        isSortBy: true,
        isNumberList: false,
        type: 'date',
      },
    ],
    [
      'status',
      {
        name: 'Status',
        width: '15',
        isSortBy: false,
        isNumberList: false,
        type: 'status',
      },
    ],
    [
      'coNo',
      {
        name: 'CO No.',
        width: '6',
        isSortBy: false,
        isNumberList: false,
        type: 'defaultFlexStart'
      },
    ],
    [
      'skuCount',
      {
        name: 'SKU Count',
        width: '6',
        isSortBy: true,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
    [
      'orderedAmt',
      {
        name: 'Ordered Amt',
        width: '6',
        isSortBy: false,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
    [
      'invNo',
      {
        name: 'Invoice No.',
        width: '6',
        isSortBy: false,
        isNumberList: false,
        type: 'entityNumber'
      },
    ],
    [
      'invAmt',
      {
        name: 'Invoice Amt',
        width: '6',
        isSortBy: false,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
    [
      'invQty',
      {
        name: 'Invoice Qty',
        width: '6',
        isSortBy: true,
        isNumberList: true,
        type: 'defaultFlexEnd',
      },
    ],
  ];
  const actionColumns = [
    // {
    //   name: '',
    //   width: '6',
    //   type: 'action',
    //   key: 'cart',
    //   render: (
    //     <div
    //       style={{
    //         display: 'flex',
    //         flexDirection: 'row',
    //         justifyContent: 'end',
    //         width: '6vw',
    //         alignItems: 'center',
    //       }}
    //     >
    //       <Icon
    //         type={'antdesign'}
    //         name={'shoppingcart'}
    //         color={'#4481B4'}
    //         size={16}
    //       />
    //     </div>
    //   ),
    // },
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
    { key: 'subTotal', name: 'Sub Total 234' },
    { key: 'subTotalWithTax', name: 'Sub Total 123' },
    { key: 'subTotalWithTaxAmount', name: ' Sub Total 456' },
  ];

  const defaultColumnMap = new Map(defaultColumnObject);

  const columns = generateColumns({
    rowData: ordersListData,
    defaultColumnMap,
    actionColumns,
    additionalColumns,
  }).newColumns;

  const [unfilteredColumns, setUnfilteredColumns] = React.useState(columns);
  console.log(unfilteredColumns, columns, 'columns initial test 543');
  const filteredColumns = React.useMemo(() => {
    return unfilteredColumns.filter((column) => column.isVisible !== false);
  }, [unfilteredColumns]);

  const calculatedWidth = useCalculateTableWidth(
    defaultColumnObject,
    actionColumns,
    additionalColumns,
    filteredColumns
  ).countResult;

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
        navigate={navigate}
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
  console.log(response, 'api response list');
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ padding: 8, paddingTop: 0, height: '100%' }}
    >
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
        totalInvoiceValue={'₹ 30,00,000.00'}
        totalInvoiceQty={'99,932'}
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
          heading={''}
          includeFilter={true}
          includePagination={true}
          includeSearch={true}
          includeTabs={true}
          includeCalendar={true}
          startRecord={selectedTab === 0 ? response?.data?.startRecord ?? 0 : 0}
          endRecord={selectedTab === 0 ? response?.data?.endRecord ?? 0 : 0}
          totalRecords={
            selectedTab === 0 ? response?.data?.totalRecords ?? 0 : 0
          }
          setPageNo={setPageNo}
          pageNo={pageNo}
          lastPage={Math.ceil(
            selectedTab === 0 ? response?.data?.totalRecords / pageDetails : 0
          )}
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
          renderSearchCard={renderSearchCard}
          data={orderSearchResponse?.data?.order}
          isShowSearchCard={true}
          extraJSXElements={[
            <CreateOrderDropdown
              uploadOrderFilePath={ROUTES.PRINCIPAL_ORDER_CREATE_ORDER_MAPPING}
            />,
          ]}
        />

        {selectedTab === 0 ? (
          response?.isFetching ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
            <View style={{ zIndex: -1 }}>
               <OrdersList
                  calculatedWidth={calculatedWidth}
                  ordersListData={ordersListData}
                  columns={filteredColumns}
                  data={modifiedList}
                  navigate={navigate}
                />
              {/* <OrdersList navigate={navigate} data={response?.data?.order} /> */}
            </View>
          )
        ) : responsePo?.isFetching ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          // eslint-disable-next-line react/jsx-no-useless-fragment
          <>
            {selectedTab === 0 ? (
              <View style={{ zIndex: -1 }}>
                <OrdersList
                  calculatedWidth={calculatedWidth}
                  ordersListData={ordersListData}
                  columns={filteredColumns}
                  data={modifiedList}
                  navigate={navigate}
                />
              </View>
            ) : (
              <PoOrdersList
              navigate={navigate}
              data={responsePo?.data?.files}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
            />            )}
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
