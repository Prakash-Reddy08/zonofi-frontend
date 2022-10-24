import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { CustomerPaymentDetailsCard } from '@zonofi/seller-payment-stack';
import { Strings } from '@zonofi/zono-money-helpers';

export const PaymentReceiptScreen: React.FC<
  PaymentStackNavProps<'PaymentReceiptScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <CustomerPaymentDetailsCard paymentRequestId={''} />
      <Button variant={'gradient'} text={Strings.DONE} onPress={() => {}} />
    </GradientView>
  );
};
