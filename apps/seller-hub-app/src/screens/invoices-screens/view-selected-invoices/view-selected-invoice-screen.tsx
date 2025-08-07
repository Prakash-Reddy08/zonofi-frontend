import React from 'react';
import './view-selected-invoice-screen.scss';
import { ScreenWrapper } from '../../../layout';
import {
  BottomModal,
  SELLER_WEBAPP_ROUTES,
  SendInvoiceSuccessDrawer,
  useInvoiceList,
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
  const {
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
    sendInvoiceLoading,
  } = useInvoiceList();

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
          onSendInvoices={handleSendBulkInvoice}
          showLoading={sendInvoiceLoading}
        />
      </ScreenWrapper>
      {showSendInvoiceSuccessModal && (
        <BottomModal
          children={<SendInvoiceSuccessDrawer />}
          isVisible={showSendInvoiceSuccessModal}
          onLeftAction={() => {
            setShowSendInvoiceSuccessModal(false);
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            navigate(SELLER_WEBAPP_ROUTES.INVOICES_LIST);
          }}
          showHeader={false}
          showDivider={false}
        />
      )}
    </>
  );
};
