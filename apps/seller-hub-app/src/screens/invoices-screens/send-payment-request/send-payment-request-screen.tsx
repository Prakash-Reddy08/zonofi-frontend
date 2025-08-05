import {
  onClickBackToWhatsapp,
  PaymentMethodsList,
  SELLER_WEBAPP_ROUTES,
  SuccessModal,
  usePaymentMethods,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getCustomerInvite,
  getSelectedItems,
  getSellerWorkspaceId,
  PaymentAccountsMethodType,
  useAppSelector,
  usePublishToBotMutation,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { v4 as uuidv4 } from 'uuid';
import { useEffect, useState } from 'react';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';

export const SendPaymentRequestScreen: React.FC = () => {
  const navigate = useNavigate();
  const selectedInvoices = useAppSelector(getSelectedItems);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, waConfig } = inviteDetails;

  const { paymentMethodData } = usePaymentMethods();
  const [publishToBot, publishToBotRes] = usePublishToBotMutation();

  const [successState, setSuccessState] = useState(false);

  const getUpiDetails = (id: string) => {
    const item = paymentMethodData.find(
      (method): method is Extract<PaymentAccountsMethodType, { type: 'upi' }> =>
        method?.id === id && method?.type === 'upi'
    );

    return {
      upiId: item?.upiId,
      upiName: item?.upiAccountHolderName,
      qrCodeUrl: item?.qrCodeUrl,
    };
  };

  const getBankDetails = (id: string) => {
    const item = paymentMethodData.find(
      (
        method
      ): method is Extract<PaymentAccountsMethodType, { type: 'bank' }> =>
        method?.id === id && method?.type === 'bank'
    );

    return {
      accountNumber: item?.accountNumber,
      accountHolderName: item?.accountHolderName,
      ifscCode: item?.ifscCode,
      bankName: item?.bankName,
    };
  };

  const paymentRequestPayload = (
    selectedMethods: Record<string, string | null>
  ) => {
    const sentPaymentRequestPayload =
      selectedInvoices?.map((item) => ({
        amount: item?.invoiceAmount - item?.paidAmount,
        inviteId: item?.inviteId,
        invoiceId: item?.id,
        docNumber: item?.docNumber,
        invoiceDate: item?.invoiceDate,
      })) ?? [];

    const sortedPaymentRequestPayload = sentPaymentRequestPayload
      .sort((a, b) => {
        const dateA = moment(a?.invoiceDate);
        const dateB = moment(b?.invoiceDate);
        return dateB.diff(dateA);
      })
      .map((item) => ({
        ...item,
        invoiceDate: moment(item?.invoiceDate).format('Do MMM YYYY'),
      }));

    return {
      type: 'PaymentRequest',
      intent: 'PaymentRequest',
      conversation: {
        id: uuidv4(),
      },
      workspaceId: sellerWorkspaceId,
      text: 'Payment Request',
      sendPaymentRequest: {
        invoiceList: sortedPaymentRequestPayload,
        ...(!isEmpty(selectedMethods?.upi)
          ? { upiAccount: getUpiDetails(String(selectedMethods?.upi)) }
          : {}),
        ...(!isEmpty(selectedMethods?.bank)
          ? { bankAccount: getBankDetails(String(selectedMethods?.bank)) }
          : {}),
      },
    };
  };

  const onSendPaymentRequest = (
    selectedMethods: Record<string, string | null>
  ) => {
    const formData = new FormData();
    const payload = paymentRequestPayload(selectedMethods);
    formData.append('activity', JSON.stringify(payload));

    publishToBot({
      sellerWorkspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (publishToBotRes.isSuccess) {
      setSuccessState(true);
    }
  }, [publishToBotRes]);

  const onWhatsAppPress = () => {
    onClickBackToWhatsapp({
      whatsappPhoneNo: waConfig?.whatsappPhoneNo,
      workspaceId: seller?.workspaceId,
    });
  };

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Send Payment Request',
          onLeftPress: () => {
            navigate(-1);
          },
        }}
      >
        <PaymentMethodsList
          onSendPaymentRequest={onSendPaymentRequest}
          showLoading={publishToBotRes?.isLoading}
        />
      </ScreenWrapper>
      <SuccessModal
        open={successState}
        onClose={() => {
          setSuccessState(false);
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          navigate(SELLER_WEBAPP_ROUTES.INVOICES_LIST);
        }}
        message={'Payment Request Sent Successfully!'}
        description={(() => {
          const totalAmount = selectedInvoices?.reduce((acc, item) => {
            return acc + (item?.invoiceAmount - item?.paidAmount);
          }, 0);

          const formattedAmount = totalAmount
            ? `₹${getFormattedAmount(totalAmount)}`
            : '';

          const invoiceNumbers = selectedInvoices
            ?.map((item) => item?.docNumber)
            .filter(Boolean)
            .join(', ');

          return `Payment request of ${formattedAmount} sent successfully for invoice(s) ${invoiceNumbers}.`;
        })()}
        showShareButton={false}
        onMainTextPress={onWhatsAppPress}
        mainText="Go to WhatsApp"
      />
    </>
  );
};
