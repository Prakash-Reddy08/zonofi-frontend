import React, { useCallback, useEffect, useState } from 'react';
import './payment-method-list.scss';
import { View, Text } from '../../common';
import { EmptyStateView, HeaderCard, ListSkeleton } from '../../components';
import {
  getSellerWorkspaceId,
  PaymentAccountsMethodType,
  useAppSelector,
  useGetAccountsMutation,
} from '@zonofi/zono-money-store';
import { ReactComponent as InputInfo } from '@zonofi/svg-icons/input-info.svg';
import { PaymentMethodsCard } from './payment-methods-card';

export const PaymentMethodsList: React.FC = () => {
  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const [paymentMethodData, setPaymentMethodData] = useState<
    PaymentAccountsMethodType[]
  >([]);
  const [selectedMethods, setSelectedMethods] = useState<
    Record<string, string | null>
  >({});

  useEffect(() => {
    getAccountsReq({
      params: {
        sellerWorkspaceId,
        workspaceId: sellerWorkspaceId,
      },
    });
  }, []);

  useEffect(() => {
    if (getAccountsRes.isSuccess && getAccountsRes.data) {
      const { upiAccounts = [], bankAccounts = [] } = getAccountsRes.data;
      const newPaymentData: PaymentAccountsMethodType[] = [
        ...upiAccounts.map((upiData) => ({ ...upiData, type: 'upi' as const })),
        ...bankAccounts.map((bankData) => ({
          ...bankData,
          type: 'bank' as const,
        })),
      ];

      setPaymentMethodData(newPaymentData);
    }
  }, [getAccountsRes.data, getAccountsRes.isSuccess]);

  const onPaymentAccountPress = (item: PaymentAccountsMethodType) => {
    setSelectedMethods((prev) => ({
      ...prev,
      [item.type]: prev[item.type] === item.id ? null : item.id,
    }));
  };

  const isPaymentAccountSelected = useCallback(
    (item: PaymentAccountsMethodType) => selectedMethods[item.type] === item.id,
    [selectedMethods]
  );

  return (
    <View className="payment-method-list">
      <HeaderCard
        title={'Receive Payment To'}
        subtitle={'Receive funds via UPI, bank account, or both'}
      />

      <View className="payment-method-list-container">
        <Text className="payment-method-list-container--title font-semibold">
          {'UPI &  BANK ACCOUNTS'}
        </Text>

        <View className="payment-method-list-container--view">
          <InputInfo color="#000000" />
          <Text className="payment-method-list-container--view-text font-regular">
            {'You can select only one UPI and one bank account.'}
          </Text>
        </View>

        {getAccountsRes?.isLoading || getAccountsRes?.isUninitialized ? (
          <ListSkeleton height={50} className="list-skeleton" />
        ) : paymentMethodData.length === 0 ? (
          <EmptyStateView message={'NO UPI OR BANK FOUND'} />
        ) : (
          paymentMethodData.map((item, index) => (
            <PaymentMethodsCard
              item={item}
              isLast={index === paymentMethodData.length - 1}
              onPress={onPaymentAccountPress}
              isSelected={isPaymentAccountSelected(item)}
            />
          ))
        )}
      </View>
    </View>
  );
};
