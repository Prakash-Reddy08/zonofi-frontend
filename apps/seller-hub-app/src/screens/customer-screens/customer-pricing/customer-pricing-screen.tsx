import React, { useState } from 'react';
import './customer-pricing-screen.scss';
import { BaseLayout } from '../../../layout';
import { View, Text } from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const CustomerPricingScreen: React.FC = () => {
  const [showSearch, setShowSearch] = useState(false);
  return (
    <BaseLayout
      headerProps={{
        title: 'Customer Pricing',
        rightIcons: [<SearchIcon color="#fff" onClick={() => {}} />],
        onRightPress: (index) => {
          if (index === 0) {
            setShowSearch((prev) => !prev);
          }
        },
        showSearch,
        onSearchLeft: () => setShowSearch((prev) => !prev),
        placeholderText: 'Search by customer name',
      }}
      screenProps={{}}
    >
      <View className="customer-pricing-container">
        <View>
          <Text className="customer-pricing-container--heading font-semibold">
            {'SELECT A CUSTOMER'}
          </Text>
          <Text className="customer-pricing-container--sub-heading font-regular">
            {'Select a customer to view and edit assigned products and prices'}
          </Text>
        </View>
      </View>
    </BaseLayout>
  );
};
