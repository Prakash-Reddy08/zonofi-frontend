import { addQRImage, getCustomerInvite, getSelectedCustomerInfo, getTeamMember, getUnpaidInvoiceItemArray, selectUnpaidInvoiceItems, showToast, store, UnpaidInvoiceItem, useCreatePaymentWithOutTokenMutation, useLazyGetPaymentQuery } from '@zonofi/store';
import _ from 'lodash';
import React from 'react';
import { useDispatch } from 'react-redux';
import { areNil } from '../assits/functions';
import Strings from '../constants/strings';
import { ErrorVariants, PaymentProvider, PaymentRequestStatusEnum } from '../types/enum';
import { useAppSelector } from './useReduxHooks';

export const useCreatePayment = (
  navigate: (param:string) => void,
) => {
  const teamMember = getTeamMember(store.getState());
  const customerInfo = getSelectedCustomerInfo(store.getState())
  const [createPaymentWithoutToken, createPaymentWithoutTokenResponse] =
    useCreatePaymentWithOutTokenMutation(); 
    const [isLoading, setIsLoading] = React.useState(false)
  const dispatch = useDispatch();

  const onCollectPayment = (amount: number,invoices: UnpaidInvoiceItem[],generateQr: boolean) => {
    if (!areNil([teamMember,teamMember?.senderWorkspace.id,teamMember?.teamInviteId])) {
      createPaymentWithoutToken({
        CreatePaymentRequest: {
          sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        //   buyerWorkspaceId: customerInfo?.lastPayment?.buyerWorkspaceId,
          inviteId: customerInfo?.inviteId,
          amountPaid: amount,
          currencyCode: 'INR',
          generateQr: generateQr,
          paymentProvider: PaymentProvider.CFAUTOCOLLECT,
          docNumberToClear: invoices.map((val) => val.docNumber),
          env:'LOCAL'
        },
      });
      dispatch(selectUnpaidInvoiceItems(invoices));
    }
  };

  React.useEffect(() => {
    setIsLoading(createPaymentWithoutTokenResponse.isLoading)
    console.log(createPaymentWithoutTokenResponse, 'ERROR')
    if (
      createPaymentWithoutTokenResponse.isSuccess &&
      !areNil([createPaymentWithoutTokenResponse.data,createPaymentWithoutTokenResponse.data?.qrImage,createPaymentWithoutTokenResponse.data.paymentRequestId])
    ) {
      if (createPaymentWithoutTokenResponse.data.qrImage) {
        dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
        navigate(createPaymentWithoutTokenResponse.data.paymentRequestId);
      }
    } else if (
      createPaymentWithoutTokenResponse.isError 
    ){
        dispatch(
            showToast({
              canDisplay: true,
              //@ts-ignore
              message: createPaymentWithoutTokenResponse?.error?.data?.message,
              responseStatus: 'Error',
              type: ErrorVariants.DANGER,
            })
          );
          dispatch(dispatch(selectUnpaidInvoiceItems([])))
        }
  }, [createPaymentWithoutTokenResponse]);

  return {
    onCollectPayment,
    isLoading
  };
};
