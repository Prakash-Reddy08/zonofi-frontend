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
import _ from 'lodash';
import {
  OrderSearchCard,
  OrdersList,
  PoOrdersList,
  ProductDetailsDrawer,
  SummaryCardHeader,
} from '@zonofi/commerce-masters-stack';

export const OrderScreen: React.FC = () => {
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
  const [fetchPo, responsePo] = useLazyListPoOrdersQuery();
  const [fetchSearch, orderSearchResponse] = useLazyListOrdersQuery();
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
          customerId: selectedPrincipal?.customerId,
          pageNo: pageNo,
          pageSize: pageDetails,
          includeActiveOrders: false,
          sortBy: 'skuCount',
          sortDirection: 'ASC',
        },
      });
    }
  }, [selectedPrincipal, pageNo, pageDetails]);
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
        // onOpenDrawer={onOpenDrawer}
        // id={item?.id}
      />
    );
  };
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ padding: 8, paddingTop: 0, height: '100%' }}
    >
      <SummaryCardHeader
        heading={'Orders'}
        totalOrders={response?.data?.totalOrders?.toString() ?? '-'}
        totalOrderValue={
          getFormattedAmount(
            Number(response?.data?.totalOrderValue)
          ).toString() ?? '-'
        }
        totalAmountSaved={
          getFormattedAmount(
            Number(response?.data?.totalAmountSaved)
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
          renderSearchCard={renderSearchCard}
          data={orderSearchResponse?.data?.order}
          isShowSearchCard={true}
        />
        {/* {response?.isFetching ? (
          
        ) : ( */}
        {/* <> */}
        {selectedTab === 0 ? (
          response?.isFetching ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
            <View style={{ zIndex: -1 }}>
              <OrdersList navigate={navigate} data={response?.data?.order} />
            </View>
          )
        ) : responsePo?.isFetching ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <PoOrdersList navigate={navigate} data={responsePo?.data?.files} />
        )}
        {/* </> */}
        {/* )} */}
      </LinearGradientCard>
    </LinearGradient>
  );
};
