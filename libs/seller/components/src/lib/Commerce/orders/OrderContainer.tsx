import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import OrderList from './ordersList/orders';

const OrderContainer = (props: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const getInitialStartDate = moment().subtract(29, 'days').toDate();

  const getInitialEndDate = new Date();
  const [startDate, setStartDate] = useState(getInitialStartDate);
  const [endDate, setEndDate] = useState(getInitialEndDate);
  const [tabIndex, setTabIndex] = useState(0);
  const [filters, setFilters] = useState(new Map());
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isFilterSelected, setIsFilterSelected] = useState(false);
  const [searchString, setSearchString] = useState('');
  const [totalRecords, setTotalRecords] = useState();
  const [startRecord, setStartRecord] = useState();
  const [endRecord, setEndRecord] = useState();
  const [sortValue, setSortValue] = useState('Show All');
  const [ordersData, setOrdersData] = useState([]);
  const [activeOrder, setActiveOrder] = useState([]);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [isOrderTriggered, setIsOrderTrigerred] = useState(false);
  const [isShowOptions, setIsShowOptions] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const [skip, setSkip] = useState(0);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('');
  const [sortByOrderValue, setSortByOrderValue] = useState(true);
  const [sortByOrderDate, setSortByOrderDate] = useState(true);
  const [isNoResult, setIsNoResult] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [resetCustomer, setResetCustomer] = useState(false);
  const sellerWorkspaceId = '';
  const customerWorksapceId = '';
  const customerGroupId = '';
  const isWeb = true;
  const mode = true;
  const pageSize = Number(20);

  useEffect(() => {
    buildData();
  }, []);

  const buildData = async () => {
    if (customerWorksapceId) {
      const response = await props.orderMetaDataFromServer({
        workspaceId: sellerWorkspaceId,
        customerWorkspaceId: customerWorksapceId,
        metricDate: moment(new Date()).format('YYYY-MM-DD'),
      });
      if (response?.status) {
        setIsOrderTrigerred(response?.data?.suggestedOrderTriggered);
      }
    }
  };

  useEffect(() => {
    if (tabIndex === 1) return;
    setSearchString('');

    if (
      moment(startDate).format('YYYY-MM-DD') ===
        moment(getInitialStartDate).format('YYYY-MM-DD') &&
      moment(endDate).format('YYYY-MM-DD') ===
        moment(getInitialEndDate).format('YYYY-MM-DD')
    )
      return;

    setStartDate(getInitialStartDate);
    setEndDate(getInitialEndDate);
  }, [tabIndex]);

  useEffect(() => {
    const getOrdersFromServer = async () => {
      setIsLoading(true);
      let payloadObj: any = {
        sellerWorkspaceId,
        customerWorksapceId,
        skip,
        pageSize,
        sortBy,
        sortDirection,
        customerGroupId,
      };
      if (selectedCustomer) {
        payloadObj.customerId = selectedCustomer?.customerId;
      }
      payloadObj.startDate = moment(startDate).format('YYYY-MM-DD');
      payloadObj.endDate = moment(endDate).format('YYYY-MM-DD');

      if (!sortBy && !sortDirection) {
        payloadObj.sortBy = 'orderPlacedAt';
        payloadObj.sortDirection = 'DESC';
      }

      if (sortValue === 'Oldest to Newest') {
        payloadObj.sortDirection = 'ASC';
      }
      if (sortValue === 'Last 15 Days') {
        payloadObj.startDate = moment()
          .subtract(14, 'days')
          .format('YYYY-MM-DD');
        payloadObj.endDate = moment(getInitialEndDate).format('YYYY-MM-DD');
      }

      if (searchString.length) {
        payloadObj.searchKeyword = searchString;
      }

      if (filters.size > 0) {
        console.log('fliterFunEnter', filters);
        // payloadObj.filter = JSON.stringify({
        //   status: Array.from(filters.keys()),
        // });
      }
      console.log('heyFilter', payloadObj);
      console.log('taariku', payloadObj.startDate, payloadObj.endDate);
      const response = await props.getOrdersFromServer(payloadObj);
      setTotalRecords(response.data?.totalRecords);
      setStartRecord(response.data?.startRecord);
      setEndRecord(response?.data?.endRecord);
      setIsLoading(false);
    };
  }, [
    endDate,
    startDate,
    filters.size,
    sortValue,
    skip,
    searchString,
    sortBy,
    sortDirection,
    selectedCustomer,
  ]);

  useEffect(() => {
    setOrdersData(props.ordersData);
    // let data = props.ordersData.filter((o: any) => {
    //   if (o?.status === 'Active') {
    //     return o;
    //   }
    // });
    // setActiveOrder(data);
  }, [props.ordersData]);

  const onClickRegenerateOrder = async () => {
    setIsButtonLoading(true);
    let order: any = activeOrder[0];
    console.log('37458732', order);

    const body = {
      documentDate: order?.documentDate,
      customerId: customerWorksapceId,
      orderMetaData: {
        refOrderNumber: order?.orderMetaData?.refOrderNumber,
      },
      status: 'Cancelled',
    };
    await props.regenerateOrderFromServer({
      workspaceId: sellerWorkspaceId,
      order: body,
    });
    setIsButtonLoading(false);
    setIsShowOptions(false);
    await buildData();
    // setTimeout(() => buildData(), 40000);
  };

  const onNextPage = async () => {
    setSkip(skip + pageSize);
    setPageNo(pageNo + 1);
    console.log('onNextPage', skip);
    onPagination(skip + pageSize);
  };

  const onPreviousPage = async () => {
    setSkip(skip - pageSize);
    setPageNo(pageNo - 1);
    console.log('onPreviousPage', skip);
    onPagination(skip - pageSize);
  };

  const onPagination = async (number: number) => {
    let payloadObj: any = {
      sellerWorkspaceId,
      customerWorksapceId,
      skip: number,
      pageSize,
      sortBy,
      isWeb,
    };
    if (isWeb) {
      if (!sortBy && !sortDirection) {
        payloadObj.sortBy = 'orderPlacedAt';
        payloadObj.sortDirection = 'DESC';
      }
    } else {
      if (!sortBy && !sortValue) {
        payloadObj.sortBy = 'orderPlacedAt';
        payloadObj.sortDirection = 'DESC';
      } else {
        if (sortValue === 'Oldest to Newest') {
          payloadObj.sortDirection = 'ASC';
        } else if (sortValue === 'Last 15 Days') {
          payloadObj.startDate = moment()
            .subtract(14, 'days')
            .format('YYYY-MM-DD');
          payloadObj.endDate = moment(getInitialEndDate).format('YYYY-MM-DD');
          payloadObj.sortDirection = 'DESC';
        } else {
          payloadObj.sortDirection = 'DESC';
        }
      }
    }

    payloadObj.startDate = moment(startDate).format('YYYY-MM-DD');
    payloadObj.endDate = moment(endDate).format('YYYY-MM-DD');
    const response = await props.getOrdersFromServer(payloadObj);
    setIsLoading(false);
    if (!response?.data?.order?.length) {
      setIsNoResult(true);
    }
  };

  const handleSortBy = async (sortName: any, type: any) => {
    setSkip(0);
    setSortBy(sortName);
    setSortDirection(type);
  };

  const toggleFilter = (item: string) => {
    let oldFilters = new Map(filters);
    if (oldFilters.get(`${item}`)) {
      if (item === 'PaymentAuthorized') {
        oldFilters.delete(`Modifying`);
      }
      oldFilters.delete(`${item}`);
    } else {
      if (item === 'PaymentAuthorized') {
        oldFilters.set(`Modifying`, `Modifying`);
      }
      oldFilters.set(`${item}`, `${item}`);
    }
    setSkip(0);
    setFilters(oldFilters);
  };

  const resetFiltersAndSearch = () => {
    setSearchString('');
    setFilters(new Map());
    setIsSearchActive(false);
    setIsFilterSelected(false);
    setSelectedCustomer(null);
    setResetCustomer(true);
  };

  const loadSelectedCustomerFromModal = (customer: any) => {
    setSelectedCustomer(customer);
  };

  return (
    <OrderList
      ordersData={ordersData}
      isWeb={isWeb}
      sellerWorkspaceId={sellerWorkspaceId}
      history={props.history}
      startDate={startDate}
      endDate={endDate}
      activeOrder={activeOrder}
      setStartDate={setStartDate}
      setEndDate={setEndDate}
      tabIndex={tabIndex}
      totalRecords={totalRecords}
      startRecord={startRecord}
      endRecord={endRecord}
      skip={skip}
      setSkip={setSkip}
      pageSize={pageSize}
      pageNo={pageNo + 1}
      setTabIndex={setTabIndex}
      isLoading={isLoading}
      filters={filters}
      setFilters={setFilters}
      toggleFilter={toggleFilter}
      resetFiltersAndSearch={resetFiltersAndSearch}
      searchString={searchString}
      setSearchString={setSearchString}
      isSearchActive={isSearchActive}
      setIsSearchActive={setIsSearchActive}
      isFilterSelected={isFilterSelected}
      setIsFilterSelected={setIsFilterSelected}
      sortValue={sortValue}
      setSortValue={setSortValue}
      onPagination={onPagination}
      onNextPage={onNextPage}
      onPreviousPage={onPreviousPage}
      isOrderTriggered={isOrderTriggered}
      isButtonLoading={isButtonLoading}
      isShowOptions={isShowOptions}
      setIsShowOptions={setIsShowOptions}
      onClickRegenerateOrder={onClickRegenerateOrder}
      handleSortBy={handleSortBy}
      setSortByOrderValue={setSortByOrderValue}
      sortByOrderValue={sortByOrderValue}
      setSortByOrderDate={setSortByOrderDate}
      sortByOrderDate={sortByOrderDate}
      isNoResult={isNoResult}
      mode={mode}
      customerGroupId={customerGroupId}
      getCustomers={props.getCustomers}
      passSelectedCustomer={loadSelectedCustomerFromModal}
      resetCustomer={resetCustomer}
    />
  );
};

const mapStateToProps = (state: any) => {
  //   let ordersData = ordersOperations.getOrders();
  //   return { ordersData };
};

const mapDispatchToProps = {
  //   getOrdersFromServer: ordersOperations.getOrdersFromServer,
  //   regenerateOrderFromServer: ordersOperations.regenerateOrderFromServer,
  //   orderMetaDataFromServer: ordersOperations.orderMetaDataFromServer,
  //   getCustomers: ordersOperations.getCustomersFromServer,
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderContainer);
