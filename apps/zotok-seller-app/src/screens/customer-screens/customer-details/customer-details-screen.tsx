import React, { useEffect, useState } from 'react';
import './customer-details-screen.scss';
import {
  Header,
  ScreenWrapper,
  SVGS,
  View,
  Text,
  CustomerProfileCard,
  Divider,
  DividerColorVariant,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import { useLazyGetCustomerDetailsQuery } from '@zonofi/zono-money-store';

const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

export const CustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { customerId } = params;

  const [enabled, setEnabled] = useState<boolean>(true);
  const [getCustomerDetailsApi, customerDetailsApiResponse] =
    useLazyGetCustomerDetailsQuery();

  useEffect(() => {
    if (customerId) {
      getCustomerDetailsApi({
        sellerWorkspaceId: sellerWorkspaceId,
        inviteId: customerId,
        includeInactive: true,
        includeCFA: true,
      });
    }
  }, [customerId]);

  const customerInfo = [
    {
      id: 0,
      icon: SVGS.FirmIcon,
      title: 'Firm Name',
      value: 'Pest Control India PVT Ltd',
    },
    {
      id: 1,
      icon: SVGS.UserIcon,
      title: 'Customer Name',
      value: 'Pest Control',
    },
    {
      id: 2,
      icon: SVGS.CodeIcon,
      title: 'Customer Code',
      value: 'INSAK001',
    },
    {
      id: 3,
      icon: SVGS.Location,
      title: 'Address',
      value: 'Nagole, Hyderabad',
    },
    {
      id: 4,
      icon: SVGS.Envelope,
      title: 'Email ID',
      value: 'INSAK001@gmail.com',
    },
    {
      id: 5,
      icon: SVGS.PhoneIcon,
      title: 'Phone Number',
      value: '+91 - 9876543210 ',
    },
  ];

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

          <View className="customer-info-container">
            {customerInfo.map((customer, index) => {
              return (
                <View key={index}>
                  <View className="customer-info-container-view">
                    <img src={customer.icon} />
                    <View className="customer-info-card">
                      <Text className="customer-info-card-title font-medium">
                        {customer.title}
                      </Text>
                      <Text className="customer-info-card-value font-medium">
                        {customer.value}
                      </Text>
                    </View>
                  </View>
                  {index !== customerInfo.length - 1 && (
                    <Divider
                      className="divider-view"
                      colorVariant={DividerColorVariant.PRIMARY}
                    />
                  )}
                </View>
              );
            })}
          </View>
        </View>
      </ScreenWrapper>
    </React.Fragment>
  );
};
