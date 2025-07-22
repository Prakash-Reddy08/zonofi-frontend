import React from 'react';
import './payment-details-screen.scss';
import { SVGS, View } from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';

export const PaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  return (
    <ScreenWrapper
      headerProps={{
        title: 'Payment Details',
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.BackArrow,
      }}
    >
      <View></View>
    </ScreenWrapper>
  );
};
