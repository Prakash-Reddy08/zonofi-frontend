import { Button } from '@zonofi/field-collection-design-system';
import {
  ErrorVariants,
  PaymentProvider,
  Strings,
  useCreatePayment,
} from '@zonofi/helpers';
import {
  getCustomerInvite,
  store,
  useCreatePaymentWithOutTokenMutation,
  addQRImage,
  showToast,
} from '@zonofi/store';
import _ from 'lodash';
import React from 'react';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface PaymentCollectionButtonProps {
  navigate: (paymentRequestId: string) => void;
}

export const PaymentCollectionButton: React.FC<
  PaymentCollectionButtonProps
> = ({ navigate }) => {
  // const customerInviteData = getCustomerInvite(store.getState());
  // const [createPaymentWithoutToken, createPaymentWithoutTokenResponse] =
  //   useCreatePaymentWithOutTokenMutation();
  // const dispatch = useDispatch();

  // const onCollectPayment = () => {
  //   if (customerInviteData && customerInviteData.seller) {
  //     createPaymentWithoutToken({
  //       CreatePaymentRequest: {
  //         // Hardcoded currently
  //         sellerWorkspaceId: '22e26c32-f77a-4f33-b3f9-d3732dc91c2e',
  //         inviteId: 'db5d5876-68a8-467d-a051-d4c0d4ea164e',
  //         amountPaid: 100,
  //         currencyCode: 'INR',
  //         generateQr: true,
  //         paymentProvider: PaymentProvider.CFAUTOCOLLECT,
  //         docNumberToClear: ['CF_AUTO_01', 'CF_AUTO_02'],
  //       },
  //     });
  //   }
  // };

  // React.useEffect(() => {
  //   if (
  //     createPaymentWithoutTokenResponse.isSuccess &&
  //     !_.isUndefined(createPaymentWithoutTokenResponse.data)
  //   ) {
  //     if (createPaymentWithoutTokenResponse.data.qrImage) {
  //       dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
  //       navigate(createPaymentWithoutTokenResponse.data.paymentRequestId);
  //     }
  //   } else if (
  //     createPaymentWithoutTokenResponse.isError &&
  //     createPaymentWithoutTokenResponse?.error
  //   )
  //     dispatch(
  //       showToast({
  //         canDisplay: true,
  //         //@ts-ignore
  //         message: createPaymentWithoutTokenResponse?.error?.data?.message,
  //         responseStatus: 'Error',
  //         type: ErrorVariants.DANGER,
  //       })
  //     );
  // }, [createPaymentWithoutTokenResponse]);
  const { onCollectPayment, isLoading } = useCreatePayment(navigate);
  return (
    <Button
      variant="gradient"
      text={Strings.COLLECT_PAYMENT}
      onPress={() => {
        onCollectPayment(true);
      }}
    />
  );
};

export default PaymentCollectionButton;
