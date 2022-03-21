import {
  Button,
  ButtonVariants,
  colors,
  ToastComponent,
} from '@zonofi/design-system';
import { ErrorVariants, Strings } from '@zonofi/helpers';
import { StyleProp, TextStyle, View } from 'react-native';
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
  const [createPayment, createPaymentesponse] =
    useCreatePaymentWithOutTokenMutation();
  const [errorType, setErrorType] = useState(ErrorVariants.DANGER);
  const [openToast, setOpenToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const InitiatePayment = () => {
    const paymentDetails = getPaymentDetails(store.getState());
    createPayment({
      CreatePaymentRequest: {
        sellerWorkspaceId: paymentDetails?.sellerDetails?.id,
        inviteId: paymentDetails?.inviteId,
        amountPaid: paymentDetails?.amountToPay,
        currencyCode: 'INR',
      },
      env: 'QA',
    });
  };

  useEffect(() => {
    if (createPaymentesponse?.isSuccess && createPaymentesponse?.data) {
      window.location.href = createPaymentesponse.data.paymentLink;
    } 
    else if (createPaymentesponse.isError){
      // @ts-ignore
      setErrorMsg(createPaymentesponse?.error?.data?.message);
      setOpenToast(true);
    }
  }, [createPaymentesponse]);

  return (
    <View>
      <Button
        variant={ButtonVariants.gradient_filled_action}
        text={Strings.PAY_NOW.toLocaleUpperCase()}
        onPress={() => InitiatePayment()}
        textStyle={textStyle}
        gradientColors={[
          colors.teritiaryButtonBackgroundColor.firstcolor,
          colors.teritiaryButtonBackgroundColor.secondcolor,
        ]}
      />
      {
        <ToastComponent
          variant={errorType}
          dismiss={() => {
            setOpenToast(false);
          }}
          bodyText={errorMsg}
          headerText={'Error'}
          trigger={openToast}
        />
      }
    </View>
  );
};
