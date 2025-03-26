import React from 'react';
import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../constants';
import { Invoice } from '@zonofi/seller-rtk-store';
import { SectionHeader } from './payment-section-header';
import { AmountInputSection } from './amount-input-section';
import { PaymentMethodsList } from './payment-methods-list';
import { GradientButton } from '../../../common';
import { usePaymentRequest } from '../../../hooks';

interface PaymentRequestViewProps {
  invoiceData?: Invoice[];
}

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = ({
  invoiceData = [],
}) => {
  const {
    state,
    paymentMethodData,
    selectedMethods,
    isLoading,
    onChangeText,
    onPaymentMethodPress,
    onSendPaymentRequest,
    isDisabled,
  } = usePaymentRequest(invoiceData);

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
          disabled={isDisabled}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
};
