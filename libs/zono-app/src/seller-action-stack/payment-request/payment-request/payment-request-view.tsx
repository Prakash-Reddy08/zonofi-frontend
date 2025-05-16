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
import { isIos } from '@zonofi/common';

interface PaymentRequestViewProps {
  invoiceData?: Invoice[];
  fromInvoiceLoading?: boolean;
}

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = ({
  invoiceData = [],
  fromInvoiceLoading = false,
}) => {
  const {
    state,
    paymentMethodData,
    selectedMethods,
    publishMessageLoading,
    onChangeText,
    onPaymentMethodPress,
    onSendPaymentRequest,
    isDisabled,
    paymentMethodLoading,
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

        <AmountInputSection
          onChangeText={onChangeText}
          state={state}
          isLoading={fromInvoiceLoading}
        />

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
          isLoading={fromInvoiceLoading || paymentMethodLoading}
        />
      </ScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onSendPaymentRequest}
          text={Strings.SEND_PAYMENT_REQUEST}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isDisabled}
          isLoading={publishMessageLoading}
        />
      </View>
    </View>
  );
};
