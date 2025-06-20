import React from 'react';
import './order-deatils-screen.scss';
import { Header, ScreenWrapper, SVGS } from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();

  return (
    <ScreenWrapper>
      <Header
        title="Order Details"
        onLeftPress={() => navigate(-1)}
        leftIcon={SVGS.BackArrow}
      />
    </ScreenWrapper>
  );
};
