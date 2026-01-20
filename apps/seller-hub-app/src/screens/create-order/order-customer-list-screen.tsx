import React, { useState } from 'react';
import { BaseLayout } from '../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { CustomersList, HeaderCard, useCustomerList } from '@zonofi/seller-hub';
import './order-custome-list-screen.scss';

export const OrderCustomerListScreen: React.FC = () => {
  const {
    customerData,
    lastItemRef,
    onScroll,
    isloading,
    isEndOfList,
    showSearch,
    setShowSearch,
  } = useCustomerList();

  return (
    <BaseLayout
      headerProps={{
        title: 'Create Order',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
        ],
        search: {
          enabled: showSearch,
          placeholderText: 'Search for Customer',
          onSearchAction: () => {
            setShowSearch(false);
          },
        },
      }}
      screenProps={{ onScroll }}
    >
      <div className="order-customer-list-container">
        <HeaderCard
          title={'SELECT A CUSTOMER'}
          subtitle={'Select a customer to create an order for'}
        />

        <CustomersList
          customerData={customerData}
          lastItemRef={lastItemRef}
          onCustomerSelect={() => {}}
          isloading={isloading}
          isEndOfList={isEndOfList}
          selectionMode="null"
        />
      </div>
    </BaseLayout>
  );
};
