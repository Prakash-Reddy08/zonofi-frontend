import { Button, ButtonVariants, colors } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import { StyleProp, TextStyle } from 'react-native';
import {
  getPaymentDetails,
  store,
  useCreatePaymentWithOutTokenMutation,
} from '@zonofi/store';
import { useEffect, useState } from 'react';

export interface PayNowButtonProps {
  textStyle?: StyleProp<TextStyle>;
  amountToPay?: number;
  sellerName?: string;
}
export const PayNowButton: React.FC<PayNowButtonProps> = ({ textStyle }) => {
  const paymentDetails = getPaymentDetails(store.getState());

  useEffect(() => {
    console.log(paymentDetails, 'paymentDetails');
    console.log(paymentDetails.inviteId, 'inviteId');
  }, []);

  const [createPayment, createPaymentesponse] = useCreatePaymentWithOutTokenMutation();
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    if (
      !createPaymentesponse.isUninitialized &&
      createPaymentesponse.isSuccess 
    ) {
     window.location.href = createPaymentesponse?.data?.paymentLink! 
    }
  }, [createPaymentesponse]);

  return (
    <Button
      variant={ButtonVariants.gradient_filled_action}
      text={Strings.PAY_NOW.toLocaleUpperCase()}
      onPress={() => createPayment({
        sellerWorkspaceId: paymentDetails?.sellerDetails?.id!,
        inviteId: paymentDetails?.inviteId!,
        //amountPaid: paymentDetails?.amountToPay!,
        amountPaid: 1,
        currencyCode: "INR"
    })}
      textStyle={textStyle}
      gradientColors={[
        colors.teritiaryButtonBackgroundColor.firstcolor,
        colors.teritiaryButtonBackgroundColor.secondcolor,
      ]}
    />
  );
};
