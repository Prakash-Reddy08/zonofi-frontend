import React, { useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { OSVGS } from '../common/svg';
import Header from './header';
import Filters from './order-filter';
import OrderGrid from './order-grid';
import RenderActionRow from './render-action-row';

const OrderList = (props) => {
  const [isOpenOrderDetails, setIsOpenOrderDetails] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDateRange, setIsDateRange] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  const {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    isLoading,
    filters,
    totalRecords,
    toggleFilter,
    resetFiltersAndSearch,
    isSearchActive,
    setIsSearchActive,
    isFilterSelected,
    setIsFilterSelected,
    setSortValue,
    ordersData,
    sellerWorkspaceId,
    isOrderTriggered,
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
  } = props;
  return (
    <View style={{ height: 500 }}>
      <View>
        <Header
          isSearchActive={isSearchActive}
          setIsSearchActive={setIsSearchActive}
          isFilterSelected={isFilterSelected}
          setIsFilterSelected={setIsFilterSelected}
          resetFiltersAndSearch={resetFiltersAndSearch}
          totalRecords={totalRecords}
          isLoading={isLoading}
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

export default OrderList;
