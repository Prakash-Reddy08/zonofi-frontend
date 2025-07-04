import React from 'react';
import './customer-pricing-screen.scss';
import { BaseLayout } from '../../../layout';
import { View, Text, SVGS } from '@zonofi/seller-hub';

export const CustomerPricingScreen: React.FC = () => {
  return (
    <BaseLayout
      headerProps={{
        title: 'Customer Pricing',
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

        {/* <View className="search-bar">
          <img src={SVGS.SearchIcon} alt="search" />
          <input
            type="text"
            className="search-input"
            placeholder={'Search'}
            value={''}
            onChange={(e) => {}}
          />
          <CrossIcon color="#000" onClick={() => {}} height={16} width={16} />
        </View> */}
      </View>
    </BaseLayout>
  );
};
