import React, { useContext, useState } from 'react';
// import { OrderSummary } from '@zonofi/commerce-order-stack';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  useAppSelector,
  useLazyListOrdersQuery,
  getPrincipalWorkspaceDetails,
  getOrder,
  getCurrentOrderId,
  getPaginationKey,
  dispatch,
  updatePaginationKey,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  colors,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { View, Text } from 'react-native';
import { ROUTES } from '../../../navigation';
import { FloatingAction } from 'react-native-floating-action';
import { CustomHeader, SVGS } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import {
  OrderDetailsList,
  OrdersList,
  OrderSummary,
  PoOrderDetailsList,
  PoOrdersList,
  SummaryCardHeader,
} from '@zonofi/commerce-masters-stack';

export const OrderScreen: React.FC = () => {
  const navigate = useNavigate();
  const currentOrder = useAppSelector(getCurrentOrderId);
  if (currentOrder && !_.isEmpty(currentOrder)) {
    navigate(`${ROUTES.PRINCIPAL_ORDER_DETAILS_SCREEN}?oid=${currentOrder}`);
  }
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });
  const [selectedTab, setSelectedTab] = useState(0);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isDateRange, setIsDateRange] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [fetch, response] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState<string[]>([]);
  const [selectedFilters, setSelectedFilters] = React.useState<
    Map<string, string[]>
  >(new Map());
  const [searchText, setSearchText] = useState('');
  const [sortParams, setSortParams] = useState({
    sortBy: 'orderPlacedAt',
    sortOrder: 'DESC',
  });
  const [sortByOrderDate, setSortByOrderDate] = useState('DESC');
  const [sortByOrderValue, setSortByOrderValue] = useState('DESC');
  const [openOptions, setOpenOptions] = useState(false);

  const handleSortBy = (value: string, type: string) => {
    setSortParams({ sortBy: type, sortOrder: value });
  };
  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
  };
  const activeOrder = getOrder(1);

  React.useEffect(() => {
    let temp: string[] = [];
    if (selectedFilters.size > 0) {
      Array.from(selectedFilters.values()).map(
        (item) => (temp = [...temp, ...item])
      );
    }
    setFilters(temp);
  }, [selectedFilters]);

  React.useEffect(() => {
    //Incase of principal login customerWorkspaceId will be empty
    if (selectedPrincipal.sellerId) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageDetails,
        sortBy: sortParams.sortBy,
        sortDirection: sortParams.sortOrder,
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
    sortParams,
    pageDetails,
  ]);

  const checkSales = checkRouteType(selectedPrincipal?.type) === 'sales';
  // const tabs = [
  //   {

  //       <OrdersList
  //         orderList={response?.data?.order}
  //         handleSortBy={handleSortBy}
  //         sortByOrderValue={sortByOrderValue}
  //         setSortByOrderValue={setSortByOrderValue}
  //         sortByOrderDate={sortByOrderDate}
  //         setSortByOrderDate={setSortByOrderDate}
  //         navigate={navigate}
  //         inviteId={selectedPrincipal?.inviteId}
  //       />

  //   },
  //   {

  //       <PoOrdersList
  //         orderList={response?.data?.order}
  //         handleSortBy={handleSortBy}
  //         sortByOrderValue={sortByOrderValue}
  //         setSortByOrderValue={setSortByOrderValue}
  //         sortByOrderDate={sortByOrderDate}
  //         setSortByOrderDate={setSortByOrderDate}
  //         navigate={navigate}
  //         inviteId={selectedPrincipal?.inviteId}
  //       />

  //   },
  // ];

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.5%' }}
    >
      {/* <OrderSummary
        totalRecords={response?.data?.totalRecords ?? 0}
        dateSelectionRange={dateSelectionRange}
        setDateSelectionRange={setDateSelectionRange}
        isDateRange={isDateRange}
        setIsDateRange={setIsDateRange}
        pageNo={pageNo}
        setPageNo={setPageNo}
        startRecord={response?.data?.startRecord ?? 0}
        endRecord={response?.data?.endRecord ?? 0}
        lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
        totalOrders={response?.data?.totalOrders ?? '0'}
        totalOrderValue={response?.data?.totalOrderValue ?? '0'}
        totalAmountSaved={response?.data?.totalAmountSaved ?? '0'}
      /> */}
      {/* <SummaryCardHeader
        heading={'Orders'}
        totalOrders={response?.data?.totalOrders ?? '0'}
        totalOrderValue={response?.data?.totalOrderValue ?? '0'}
        totalAmountSaved={response?.data?.totalAmountSaved ?? '0'}
      /> */}
      <OrderSummary height={144} />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          // marginTop: checkSales ? 20 : 10,
          borderRadius: 4,
          marginHorizontal: 10,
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
          // data={productSearchResponse?.data?.products}
          searchText={searchText}
          setSearchText={setSearchText}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
          // setSelectedId={setSelectedId}
          // sales={editIcon}
          // setIsOpen={setIsOpen}
          // pageDetails={pageDetails}
        />
        {response?.isFetching ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            {/* <OrderCartModal /> */}
            {/* <OrderList
              orderList={response?.data?.order}
              handleSortBy={handleSortBy}
              sortByOrderValue={sortByOrderValue}
              setSortByOrderValue={setSortByOrderValue}
              sortByOrderDate={sortByOrderDate}
              setSortByOrderDate={setSortByOrderDate}
              navigate={navigate}
              inviteId={selectedPrincipal?.inviteId}
            /> */}
            {/* <OrdersList
              orderList={response?.data?.order}
              handleSortBy={handleSortBy}
              sortByOrderValue={sortByOrderValue}
              setSortByOrderValue={setSortByOrderValue}
              sortByOrderDate={sortByOrderDate}
              setSortByOrderDate={setSortByOrderDate}
              navigate={navigate}
              inviteId={selectedPrincipal?.inviteId}
            /> */}
            {/* <PoOrdersList
              orderList={response?.data?.order}
              handleSortBy={handleSortBy}
              sortByOrderValue={sortByOrderValue}
              setSortByOrderValue={setSortByOrderValue}
              sortByOrderDate={sortByOrderDate}
              setSortByOrderDate={setSortByOrderDate}
              navigate={navigate}
              inviteId={selectedPrincipal?.inviteId}
            /> */}
            {/* {selectedTab === 0 ? (
              <OrdersList
                orderList={response?.data?.order}
                handleSortBy={handleSortBy}
                sortByOrderValue={sortByOrderValue}
                setSortByOrderValue={setSortByOrderValue}
                sortByOrderDate={sortByOrderDate}
                setSortByOrderDate={setSortByOrderDate}
                navigate={navigate}
                inviteId={selectedPrincipal?.inviteId}
              />
            ) : (
              <PoOrdersList
                orderList={response?.data?.order}
                handleSortBy={handleSortBy}
                sortByOrderValue={sortByOrderValue}
                setSortByOrderValue={setSortByOrderValue}
                sortByOrderDate={sortByOrderDate}
                setSortByOrderDate={setSortByOrderDate}
                navigate={navigate}
                inviteId={selectedPrincipal?.inviteId}
              />
            )} */}
            <PoOrderDetailsList
              orderList={response?.data?.order}
              handleSortBy={handleSortBy}
              sortByOrderValue={sortByOrderValue}
              setSortByOrderValue={setSortByOrderValue}
              sortByOrderDate={sortByOrderDate}
              setSortByOrderDate={setSortByOrderDate}
              navigate={navigate}
              inviteId={selectedPrincipal?.inviteId}
            />
          </>
        )}
        {/* {activeOrder === null && (
          <FloatingAction
            actions={[
              {
                text: 'Search and Order',
                name: 'searchAndOrder',
                icon: <img src={SVGS.SearchIcon} />,
                textBackground: colors.darkCharcoal.color,
                textColor: colors.white.color,
                color: colors.darkCharcoal.color,
              },
            ]}
            onPressItem={() => {
              setOpenOptions(!openOptions);
              navigate(ROUTES.EMPTY_ORDERS_SCREEN);
            }}
            onPressMain={() => setOpenOptions(!openOptions)}
            onPressBackdrop={() => setOpenOptions(false)}
            visible={!checkSales}
            color={
              openOptions
                ? colors.charlestonGrey.color
                : colors.venetianRed.color
            }
            overlayColor={colors.onyx.opacity20}
          />
        )} */}
        {/* <SwitchTabs tabContent={tabs} setSelectedTab={setSelectedTab} /> */}
      </LinearGradientCard>
    </LinearGradient>
  );
};
