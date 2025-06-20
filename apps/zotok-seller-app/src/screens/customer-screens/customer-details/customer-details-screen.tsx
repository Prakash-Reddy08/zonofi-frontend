import React, { useEffect, useState, useMemo } from 'react';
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
import {
  dispatch,
  ErrorVariants,
  showToast,
  useExludeActiveCustomerMutation,
  useLazyGetCustomerDetailsQuery,
} from '@zonofi/zono-money-store';

const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

export const CustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();
  const [enabled, setEnabled] = useState<boolean>(true);

  const [getCustomerDetailsApi, customerDetailsApi] =
    useLazyGetCustomerDetailsQuery();
  const [updateExcludeCustomers, updateExcludeCustomersResponse] =
    useExludeActiveCustomerMutation();

  useEffect(() => {
    if (customerId) {
      getCustomerDetailsApi({
        sellerWorkspaceId,
        inviteId: customerId,
        includeInactive: true,
        includeCFA: true,
      });
    }
  }, [customerId]);

  const customerData = customerDetailsApi.data;

  const customerInfo = useMemo(() => {
    if (!customerData) return [];

    return [
      {
        id: 0,
        icon: SVGS.FirmIcon,
        title: 'Firm Name',
        value: customerData?.companyName || 'N/A',
      },
      {
        id: 1,
        icon: SVGS.UserIcon,
        title: 'Customer Name',
        value: customerData?.name || 'N/A',
      },
      {
        id: 2,
        icon: SVGS.CodeIcon,
        title: 'Customer Code',
        value: customerData?.distributorCode || 'N/A',
      },
      {
        id: 3,
        icon: SVGS.Location,
        title: 'Address',
        value:
          customerData?.physicalAddress?.address1 ||
          customerData?.physicalAddress?.address2
            ? `${customerData.physicalAddress?.address1 || ''}, ${
                customerData.physicalAddress?.address2 || ''
              }`.trim()
            : 'N/A',
      },
      {
        id: 4,
        icon: SVGS.Envelope,
        title: 'Email ID',
        value: customerData?.email || 'N/A',
      },
      {
        id: 5,
        icon: SVGS.PhoneIcon,
        title: 'Phone Number',
        value: customerData?.telephone
          ? `+91 - ${customerData?.telephone.replace(/^(\+?0*91)?/, '').trim()}`
          : 'N/A',
      },
    ];
  }, [customerData]);

  const onToggleStatus = () => {
    updateExcludeCustomers({
      sellerWorkspaceId,
      exclude: enabled,
      inviteIds: [customerId as string],
    });
  };

  useEffect(() => {
    if (updateExcludeCustomersResponse.isSuccess) {
      setEnabled((prev) => !prev);
      dispatch(
        showToast({
          message: `Customer ${enabled ? 'Excluded' : 'Included'}`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } else if (updateExcludeCustomersResponse.isError) {
      dispatch(
        showToast({
          message: 'Error Occurred',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Danger',
        })
      );
    }
  }, [updateExcludeCustomersResponse]);

  return (
    <ScreenWrapper>
      <Header
        title="Customer Profile"
        onLeftPress={() => navigate(-1)}
        leftIcon={SVGS.BackArrow}
      />

      <View className="customer-details-container">
        <CustomerProfileCard
          name={customerData?.companyName || 'N/A'}
          mobile={
            customerData?.telephone
              ? `+91 ${customerData.telephone
                  .replace(/^(\+?0*91)?/, '')
                  .trim()}`
              : 'N/A'
          }
          enabled={enabled}
          onToggleStatus={onToggleStatus}
        />

        <View className="customer-info-container">
          {customerInfo.map((customer, index) => (
            <View key={customer.id}>
              <View className="customer-info-container-view">
                <img src={customer.icon} alt={customer.title} />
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
