import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
} from '@zonofi/zono-money-store';
import {
  FIELD_OPS_ROUTES,
  NetworkStatus,
  PaymentMethodsList,
  SuccessModal,
  useSendPaymentRequest,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';

export const DaybookScreenSendPaymentRequest: React.FC = () => {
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
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
        }}
        disableScroll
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
          navigate(FIELD_OPS_ROUTES.INVOICES_LIST);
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
