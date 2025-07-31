import React, { useEffect, useState } from 'react';
import './payment-method-list.scss';
import { View, Text } from '../../common';
import { HeaderCard } from '../../components';
import {
  getSellerWorkspaceId,
  PaymentAccountsType,
  useAppSelector,
  useGetAccountsMutation,
} from '@zonofi/zono-money-store';

export const PaymentMethodsList: React.FC = () => {
  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const [paymentMethodData, setPaymentMethodData] = useState<
    PaymentAccountsType[]
  >([]);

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
      const newPaymentData: PaymentAccountsType[] = [
        ...upiAccounts.map((upiData) => ({ ...upiData, type: 'upi' as const })),
        ...bankAccounts.map((bankData) => ({
          ...bankData,
          type: 'bank' as const,
        })),
      ];

      setPaymentMethodData(newPaymentData);
    }
  }, [getAccountsRes.data, getAccountsRes.isSuccess]);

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
          <Text className="payment-method-list-container--view-text font-regular">
            {'You can select only one UPI and one bank account.'}
          </Text>
        </View>
      </View>
    </View>
  );
};
