import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { UrlParamKeys, WEBROUTES } from '@zonofi/helpers';
import { PaymentOptions } from '@zonofi/payment-stack';
import React from 'react';
import { ScrollView } from 'react-native';
import { useNavigate } from 'react-router-dom';

export const PaymentOptionsScreen: React.FC = () => {
  const navigate = useNavigate()
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <PaymentOptions 
        navigate={(route) => {
          navigate(route)
        }}
        navigateToPaymentSuccessScreen={(orderId) => {
          
        }} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
