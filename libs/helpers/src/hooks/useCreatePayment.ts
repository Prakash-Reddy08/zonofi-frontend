import {
  addQRImage,
  getSelectedCustomerInfo,
  getTeamMember,
  selectUnpaidInvoiceItems,
  showToast,
  store,
  UnpaidInvoiceItem,
  updateAmountPaid,
  updatePaymentRequestId,
  useCreatePaymentWithOutTokenMutation,
} from '@zonofi/store';
import _ from 'lodash';
import React from 'react';
import { useDispatch } from 'react-redux';
import { areNil } from '../assits/functions';

import { ErrorVariants, PaymentProvider } from '../types/enum';

export const useCreatePayment = (navigate: (param: string) => void) => {
  const teamMember = getTeamMember(store.getState());
  const customerInfo = getSelectedCustomerInfo(store.getState());
  const [createPaymentWithoutToken, createPaymentWithoutTokenResponse] =
    useCreatePaymentWithOutTokenMutation();
  const [isLoading, setIsLoading] = React.useState(false);
  const dispatch = useDispatch();

  const onCollectPayment = (
    amount: number,
    invoices: UnpaidInvoiceItem[],
    generateQr: boolean
  ) => {
    if (
      !areNil([
        teamMember,
        teamMember?.senderWorkspace.id,
        teamMember?.teamInviteId,
      ])
    ) {
      createPaymentWithoutToken({
        CreatePaymentRequest: {
          sellerWorkspaceId: teamMember?.senderWorkspace?.id,
          inviteId: customerInfo?.inviteId,
          amountPaid: amount,
          currencyCode: 'INR',
          generateQr: generateQr,
          paymentProvider: PaymentProvider.CFAUTOCOLLECT,
          docNumberToClear: invoices.map((val) => val.docNumber),
          teamMemberId: teamMember?.teamInviteId,
        },
      });
      dispatch(selectUnpaidInvoiceItems(invoices));
      dispatch(updateAmountPaid(amount));
      
    }
  };

  React.useEffect(() => {
    setIsLoading(createPaymentWithoutTokenResponse.isLoading);
    if (
      createPaymentWithoutTokenResponse.isSuccess &&
      !areNil([
        createPaymentWithoutTokenResponse.data,
        createPaymentWithoutTokenResponse.data?.qrImage,
        createPaymentWithoutTokenResponse.data.paymentRequestId,
      ])
    ) {
      if (createPaymentWithoutTokenResponse.data.qrImage) {
        dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
        dispatch(updatePaymentRequestId(createPaymentWithoutTokenResponse.data.paymentRequestId));
        navigate(createPaymentWithoutTokenResponse.data.paymentRequestId);
       
      }
    } else if (createPaymentWithoutTokenResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: createPaymentWithoutTokenResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
      dispatch(selectUnpaidInvoiceItems([]));
    }
  }, [createPaymentWithoutTokenResponse]);

  return {
    onCollectPayment,
    isLoading,
  };
};
