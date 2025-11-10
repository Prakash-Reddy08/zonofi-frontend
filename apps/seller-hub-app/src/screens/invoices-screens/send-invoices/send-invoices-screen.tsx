import React, { useState } from 'react';
import {
  BottomModal,
  SELLER_WEBAPP_ROUTES,
  SendInvoiceSuccessDrawer,
  useInvoiceList,
  ViewSelectedInvoices,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import { useNavigate } from 'react-router-dom';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  updateSendInvoiceType,
} from '@zonofi/zono-money-store';

export const SendInvoicesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectInvoice, setSelectInvoice] = useState<boolean>(false);
  const {
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
    sendInvoiceLoading,
  } = useInvoiceList({ selectInvoice, setSelectInvoice });

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Send Invoices',
        }}
      >
        <ViewSelectedInvoices
          onButtonPress={handleSendBulkInvoice}
          bottonText={'Send'}
          needCount={false}
          showLoading={sendInvoiceLoading}
          showDeletion={false}
        />
      </ScreenWrapper>

      <BottomModal
        children={<SendInvoiceSuccessDrawer />}
        isVisible={showSendInvoiceSuccessModal}
        onLeftAction={() => {
          dispatch(updateSendInvoiceType(''));
          setShowSendInvoiceSuccessModal(false);
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          navigate(SELLER_WEBAPP_ROUTES.INVOICES_LIST);
        }}
        showHeader={false}
        showDivider={false}
      />
    </>
  );
};
