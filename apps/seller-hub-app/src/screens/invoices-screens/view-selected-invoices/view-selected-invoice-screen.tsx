import React from 'react';
import { ScreenWrapper } from '../../../layout';
import { SELLER_WEBAPP_ROUTES, ViewSelectedInvoices } from '@zonofi/seller-hub';
import { getSendInvoiceType, useAppSelector } from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

export const ViewSelectedInvoicesScreen: React.FC = () => {
  const navigate = useNavigate();
  const sendInvoicesType = useAppSelector(getSendInvoiceType);

  const getTitle = () => {
    if (sendInvoicesType === 'paymentRequest') return 'Send Payment Request';
    else if (sendInvoicesType === 'sendInvoices') return 'Send Invoices';
    else return 'Send Invoices';
  };

  const onContinuePress = () => {
    if (sendInvoicesType === 'paymentRequest')
      navigate(SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST);
    else if (sendInvoicesType === 'sendInvoices')
      navigate(SELLER_WEBAPP_ROUTES.SEND_INVOICES);
  };

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: getTitle(),
          onLeftPress: () => {
            navigate(-1);
          },
        }}
      >
        <ViewSelectedInvoices
          onButtonPress={onContinuePress}
          bottonText={'Continue'}
        />
      </ScreenWrapper>
    </>
  );
};
