import React from 'react';
import './view-selected-invoice-screen.scss';
import { BaseLayout } from '../../../layout';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/arrow_left.svg';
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

export const ViewSelectedInvoicesScreen = () => {
  const navigate = useNavigate();
  const {
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
  } = useInvoiceList();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Selected Invoices',
          leftIcon: <BackArrow color="#ffffff" />,
          onLeftPress: () => {
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            navigate(-1);
          },
        }}
        screenProps={{}}
      >
        <ViewSelectedInvoices onSendInvoices={handleSendBulkInvoice} />
      </BaseLayout>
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
