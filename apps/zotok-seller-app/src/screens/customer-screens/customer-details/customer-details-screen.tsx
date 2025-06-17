import React, { useState } from 'react';
import './customer-details-screen.scss';
import {
  Header,
  ScreenWrapper,
  SVGS,
  View,
  Text,
  CustomerProfileCard,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';

export const CustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { customerId } = params;

  const [enabled, setEnabled] = useState<boolean>(true);

  return (
    <React.Fragment>
      <ScreenWrapper>
        <Header
          title="Customer Profile"
          onLeftPress={() => navigate(-1)}
          leftIcon={SVGS.BackArrow}
        />

        <View className="customer-details-container">
          <CustomerProfileCard
            name={'Apple Electronics Ltd'}
            mobile={'+91 7022477834'}
            enabled={enabled}
            onToggleStatus={() => setEnabled((prev) => !prev)}
          />
        </View>
      </ScreenWrapper>
    </React.Fragment>
  );
};
