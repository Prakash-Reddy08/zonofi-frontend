import React from 'react';
import './customer-details-screen.scss';
import { Header, SVGS, View } from '@zonofi/zotok-app';

export const CustomerDetailsScreen: React.FC = () => {
  return (
    <React.Fragment>
      <View className="customers-details-container">
        <View className="customers-details-header">
          <Header
            title={'Customer Profile'}
            onLeftPress={() => {}}
            leftIcon={SVGS.BackArrow}
          />
        </View>
      </View>
    </React.Fragment>
  );
};
