import React from 'react';
import './customer-details-screen.scss';
import { Header, ScreenWrapper, SVGS, View } from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';

export const CustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { customerId } = params;

  return (
    <React.Fragment>
      <ScreenWrapper>
        <Header
          title={'Customer Profile'}
          onLeftPress={() => navigate(-1)}
          leftIcon={SVGS.BackArrow}
        />
      </ScreenWrapper>
    </React.Fragment>
  );
};
