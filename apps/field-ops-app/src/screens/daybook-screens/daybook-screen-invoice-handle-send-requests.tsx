import React from 'react';
import {
  BottomModal,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  SendInvoiceSuccessDrawer,
  ViewSelectedInvoices,
  useInvoiceDownload,
} from '@zonofi/seller-hub';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getSendInvoiceType,
  updateSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { ScreenWrapper } from '../layout';

export const DaybookScreenInvoiceHandleSendRequests: React.FC = () => {
  const navigate = useNavigate();
  const sendInvoicesType = useAppSelector(getSendInvoiceType);

  const {
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
    sendInvoiceLoading,
  } = useInvoiceDownload();

  const getTitle = () => {
    if (sendInvoicesType === 'paymentRequest') return 'Send Payment Request';
    else if (sendInvoicesType === 'sendInvoices')
      return 'Send Selected Invoices';
    else return 'Send Selected Invoices';
  };

  const onContinuePress = () => {
    if (sendInvoicesType === 'paymentRequest')
      navigate(FIELD_OPS_ROUTES.SEND_PAYMENT_REQUEST);
    else if (sendInvoicesType === 'sendInvoices') handleSendBulkInvoice();
  };

  const onCloseSuccessDrawer = () => {
    dispatch(updateSendInvoiceType(''));
    setShowSendInvoiceSuccessModal(false);
    dispatch(clearSelectedItemsMap());
    dispatch(clearSelectedItemIds());
    navigate(-1);
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: getTitle(),
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
      disableScroll
    >
      <ViewSelectedInvoices
        onButtonPress={onContinuePress}
        bottonText={'Send'}
        needCount={false}
        showLoading={sendInvoiceLoading}
        showDeletion={false}
      />
      <BottomModal
        children={
          <SendInvoiceSuccessDrawer
            btnText="Done"
            btnAction={onCloseSuccessDrawer}
          />
        }
        isVisible={showSendInvoiceSuccessModal}
        onLeftAction={onCloseSuccessDrawer}
        showHeader={false}
        showDivider={false}
      />
    </ScreenWrapper>
  );
};
