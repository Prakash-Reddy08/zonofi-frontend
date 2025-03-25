import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../constants';
import {
  getWorkspaceId,
  useAppSelector,
  PaymentMethodType,
  useGetAccountsMutation,
} from '@zonofi/seller-rtk-store';
import { SectionHeader } from './payment-section-header';
import { useFocusEffect } from '@react-navigation/native';
import { AmountInputSection } from './amount-input-section';
import { PaymentMethodsList } from './payment-methods-list';
import { GradientButton } from '../../../common';

interface PaymentRequestViewProps {}

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();

  const [state, setState] = useState({
    amount: '',
    notes: '',
  });
  const [paymentMethodData, setPaymentMethodData] = useState<
    PaymentMethodType[]
  >([]);
  const [selectedMethods, setSelectedMethods] = useState<
    Record<string, string | null>
  >({});

  useFocusEffect(
    useCallback(() => {
      getAccountsReq({
        params: { sellerWorkspaceId: workspaceId, workspaceId },
      });
    }, [])
  );

  useEffect(() => {
    if (getAccountsRes.isSuccess && getAccountsRes.data) {
      const { upiAccounts = [], bankAccounts = [] } = getAccountsRes.data;
      const newPaymentData: PaymentMethodType[] = [
        ...upiAccounts.map((upiData) => ({ ...upiData, type: 'upi' as const })),
        ...bankAccounts.map((bankData) => ({
          ...bankData,
          type: 'bank' as const,
        })),
      ];

      setPaymentMethodData((prev) =>
        JSON.stringify(prev) !== JSON.stringify(newPaymentData)
          ? newPaymentData
          : prev
      );
    }
  }, [getAccountsRes]);

  const onChangeText = (key: keyof typeof state, value: string) => {
    setState((prevState) => ({
      ...prevState,
      [key]: value,
    }));
  };

  const onPaymentMethodPress = (item: PaymentMethodType) => {
    setSelectedMethods((prev) => {
      const type = item.type;
      const currentSelectedId = prev[type];

      return {
        ...prev,
        [type]: currentSelectedId === item.id ? null : item.id,
      };
    });
  };

  const onSendPaymentRequest = () => {};

  return (
    <View style={[globalStyles.flex1, globalStyles.pV12, globalStyles.pH16]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.pB80]}
        keyboardShouldPersistTaps="handled"
      >
        <SectionHeader
          title={Strings.AMOUNT_TO_BE_RECEIVED}
          subtitle={Strings.ENTER_AMOUNT_RECEIVED}
        />

        <AmountInputSection onChangeText={onChangeText} state={state} />

        <View style={[globalStyles.mV12]}>
          <SectionHeader
            title={Strings.RECEIVE_PAYMENT_TO}
            subtitle={Strings.RECEIVE_FUNDS}
          />
        </View>

        <PaymentMethodsList
          paymentMethods={paymentMethodData}
          onPaymentMethodPress={onPaymentMethodPress}
          selectedMethods={selectedMethods}
        />
      </ScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onSendPaymentRequest}
          text={Strings.SEND_PAYMENT_REQUEST}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={
            state.amount.trim() === '' ||
            state.notes.trim() === '' ||
            Object.keys(selectedMethods).length === 0 ||
            Object.values(selectedMethods).every((val) => val === null)
          }
          isLoading={false}
        />
      </View>
    </View>
  );
};
