import React from 'react';
import './customer-details-screen.scss';
import {
  View,
  Text,
  CustomerProfileCard,
  Divider,
  DividerColorVariant,
  useExcludeCustomers,
  useCustomerDetails,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';

export const CustomerDetailsScreen: React.FC = () => {
  const {
    customerId,
    enabled,
    setEnabled,
    customerInfo,
    formattedMobile,
    customerCompany,
  } = useCustomerDetails();

  const { onExcludedCustomerPress } = useExcludeCustomers({
    inviteIds: [customerId!],
    exclude: enabled,
    successMessage: `Customer ${enabled ? 'Excluded' : 'Included'}`,
    onSuccessCall: () => setEnabled((prev) => !prev),
  });

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Customer Profile',
      }}
    >
      <View className="customer-details-container">
        <CustomerProfileCard
          name={customerCompany}
          mobile={formattedMobile}
          enabled={enabled}
          onToggleStatus={onExcludedCustomerPress}
        />

        <View className="customer-info-container">
          {customerInfo.map((customer, index) => (
            <View key={customer.id}>
              <View className="customer-info-container-view">
                {typeof customer.icon === 'string' ? (
                  <img src={customer.icon} alt={customer.title} />
                ) : (
                  customer.icon
                )}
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
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
};
