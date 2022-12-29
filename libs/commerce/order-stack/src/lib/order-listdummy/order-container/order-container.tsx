import React, { useState, useEffect } from 'react';
import moment from 'moment';
import OrderList from './orders';

export const OrderContainer = (props: any) => {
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
  const [sortByOrderValue, setSortByOrderValue] = useState(true);
  const [sortByOrderDate, setSortByOrderDate] = useState(true);
  const [isNoResult, setIsNoResult] = useState(false);
  const [resetCustomer, setResetCustomer] = useState(false);
  const sellerWorkspaceId = '';
  const customerGroupId = '';
  const isWeb = true;
  const mode = true;
  const pageSize = Number(20);

  return (
    <></>
    // <OrderList
    //   ordersData={ordersData}
    //   isWeb={isWeb}
    //   sellerWorkspaceId={sellerWorkspaceId}
    //   history={props.history}
    //   startDate={startDate}
    //   endDate={endDate}
    //   activeOrder={activeOrder}
    //   setStartDate={setStartDate}
    //   setEndDate={setEndDate}
    //   tabIndex={tabIndex}
    //   totalRecords={totalRecords}
    //   startRecord={startRecord}
    //   endRecord={endRecord}
    //   skip={skip}
    //   setSkip={setSkip}
    //   pageSize={pageSize}
    //   pageNo={pageNo + 1}
    //   setTabIndex={setTabIndex}
    //   isLoading={isLoading}
    //   filters={filters}
    //   setFilters={setFilters}
    //   searchString={searchString}
    //   setSearchString={setSearchString}
    //   isSearchActive={isSearchActive}
    //   setIsSearchActive={setIsSearchActive}
    //   isFilterSelected={isFilterSelected}
    //   setIsFilterSelected={setIsFilterSelected}
    //   sortValue={sortValue}
    //   setSortValue={setSortValue}
    //   isOrderTriggered={isOrderTriggered}
    //   isButtonLoading={isButtonLoading}
    //   isShowOptions={isShowOptions}
    //   setIsShowOptions={setIsShowOptions}
    //   setSortByOrderValue={setSortByOrderValue}
    //   sortByOrderValue={sortByOrderValue}
    //   setSortByOrderDate={setSortByOrderDate}
    //   sortByOrderDate={sortByOrderDate}
    //   isNoResult={isNoResult}
    //   mode={mode}
    //   customerGroupId={customerGroupId}
    //   getCustomers={props.getCustomers}
    //   resetCustomer={resetCustomer}
    // />
  );
};

export default OrderContainer;
