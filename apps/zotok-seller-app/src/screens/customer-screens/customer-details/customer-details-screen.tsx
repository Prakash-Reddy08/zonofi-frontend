import React from 'react';
import './customer-details-screen.scss';
import { Header, SVGS, View } from '@zonofi/zotok-app';
import { useNavigate } from 'react-router-dom';

export const CustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <React.Fragment>
      <View className="customers-details-container">
        <View className="customers-details-header">
          <Header
            title={'Customer Profile'}
            onLeftPress={() => navigate(-1)}
            leftIcon={SVGS.BackArrow}
          />
        </View>
      </View>
    </React.Fragment>
  );
};
