import React, { useState } from 'react';
import { ScreenWrapper } from '../../../layout';
import {
  SELLER_WEBAPP_ROUTES,
  SendOptionsModal,
  ViewSelectedInvoices,
} from '@zonofi/seller-hub';
import {
  dispatch,
  clearSelectedItemsMap,
  clearSelectedItemIds,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

export const ViewSelectedInvoicesScreen: React.FC = () => {
  const navigate = useNavigate();

  const [selectedOption, setSelectedOption] = useState('');
  const [showOptionModal, setShowOptionModal] = useState(false);
  const onContinuePress = () => {
    setShowOptionModal(true);
  };

  const onInvoicePress = () => {
    setSelectedOption('invoice');
    navigate(SELLER_WEBAPP_ROUTES.SEND_INVOICES);
  };

  const onPaymentRequest = () => {
    setSelectedOption('payment');
    navigate(SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST);
  };

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Selected Invoices',
          onLeftPress: () => {
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            navigate(-1);
          },
        }}
      >
        <ViewSelectedInvoices
          onButtonPress={onContinuePress}
          bottonText={'Continue'}
        />
      </ScreenWrapper>
      <SendOptionsModal
        open={showOptionModal}
        onClose={() => setShowOptionModal(false)}
        optionType={selectedOption}
        onRequestPress={onPaymentRequest}
        onInvoicPress={onInvoicePress}
      />
    </>
  );
};
