import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
} from '@zonofi/zono-money-store';
import {
  PaymentMethodsList,
  SELLER_WEBAPP_ROUTES,
  SuccessModal,
  useSendPaymentRequest,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';

export const SendPaymentRequestScreen: React.FC = () => {
  const navigate = useNavigate();

  const {
    onSendPaymentRequest,
    isLoading,
    successState,
    setSuccessState,
    paymentRequestDescription,
    onWhatsAppPress,
  } = useSendPaymentRequest();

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
          showLoading={isLoading}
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
        description={paymentRequestDescription}
        showShareButton={false}
        onMainTextPress={onWhatsAppPress}
        mainText="Go to WhatsApp"
      />
    </>
  );
};
