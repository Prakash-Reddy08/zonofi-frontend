import React, { useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Header from './header';
import Filters from '../Filter';
import OrderGrid from './orderGrid';
import { OSVGS } from '../common/svg';
import RenderActionRow from './RenderActionRow';

const OrderList = (props) => {
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);
  const [isOpenOrderDetails, setIsOpenOrderDetails] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [workspaceId, setWorkspaceId] = useState(props?.sellerWorkspaceId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDateRange, setIsDateRange] = useState(false);
  const [modeType, setModeType] = useState(localStorage?.getItem('mode'));
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [selectedCustomerDraft, setSelectedCustomerDraft] = useState<any>(null);
  const [customerSearchText, setCustomerSearchText] = useState('');
  const {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    isLoading,
    filters,
    totalRecords,
    activeOrder,
    toggleFilter,
    resetFiltersAndSearch,
    searchString,
    setSearchString,
    isSearchActive,
    setIsSearchActive,
    isFilterSelected,
    setIsFilterSelected,
    setSortValue,
    ordersData,
    sellerWorkspaceId,
    onClickRegenerateOrder,
    isOrderTriggered,
    setIsShowOptions,
    isWeb,
    onPreviousPage,
    onNextPage,
    skip,
    pageSize,
    startRecord,
    endRecord,
    handleSortBy,
    sortByOrderValue,
    setSortByOrderValue,
    setSortByOrderDate,
    sortByOrderDate,
    setSkip,
    customerGroupId,
  } = props;
  return (
    <View style={{ flex: 1 }}>
      <View>
        <Header
          onBackClick={() => {}}
          isSearchActive={isSearchActive}
          setIsSearchActive={setIsSearchActive}
          isFilterSelected={isFilterSelected}
          setIsFilterSelected={setIsFilterSelected}
          resetFiltersAndSearch={resetFiltersAndSearch}
          searchString={searchString}
          setSearchString={setSearchString}
          totalRecords={totalRecords}
          setSkip={setSkip}
          isLoading={isLoading}
          setIsShowOptions={setIsShowOptions}
          onClickRegenerateOrder={onClickRegenerateOrder}
          activeOrder={activeOrder}
          isOrderTriggered={isOrderTriggered}
        />

        {!isSearchActive && isFilterSelected && (
          <Filters
            toggleFilter={toggleFilter}
            filters={filters}
            transactionType={''}
            setIsModalOpen={setIsModalOpen}
            selectedCustomer={selectedCustomer}
          />
        )}

        <RenderActionRow
          startDate={startDate}
          endDate={endDate}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          isSearchActive={isSearchActive}
          searchString={searchString}
          setSortValue={setSortValue}
          pageSize={pageSize}
          skip={skip}
          ordersData={ordersData}
          totalRecords={totalRecords}
          startRecord={startRecord}
          endRecord={endRecord}
          onPreviousPage={onPreviousPage}
          onNextPage={onNextPage}
          isFilterSelected={isFilterSelected}
          setIsDateRange={setIsDateRange}
          isDateRange={isDateRange}
        />
      </View>

      <View>
        {isLoading ? (
          <View
            style={[
              {
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: '#9295a5',
                flex: 1,
                marginTop: '25%',
              },
            ]}
          >
            <ActivityIndicator size={50} color="#9295A5" />
          </View>
        ) : true ? (
          <OrderGrid
            data={ordersData}
            setSelectedOrderId={setSelectedOrderId}
            selectedOrderId={selectedOrderId}
            handleSortBy={handleSortBy}
            sortByOrderValue={sortByOrderValue}
            setSortByOrderValue={setSortByOrderValue}
            setSortByOrderDate={setSortByOrderDate}
            sellerWorkspaceId={sellerWorkspaceId}
            sortByOrderDate={sortByOrderDate}
            onClickOrderItem={(orderId: any) => {
              setSelectedOrderId(orderId);
              setIsOpenOrderDetails(true);
            }}
          />
        ) : (
          <View
            style={{
              display: 'flex',
              flexDirection: 'column',
              height: 350,
              width: '100%',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={OSVGS.emptyStateIcon} alt=">" />
            <Text
              style={{
                fontSize: 16,
                color: '#9295a5',
                textAlign: 'center',
                marginTop: 20,
                width: '50%',
              }}
            >
              You will be notified when a new order arrives
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({});

export default OrderList;
