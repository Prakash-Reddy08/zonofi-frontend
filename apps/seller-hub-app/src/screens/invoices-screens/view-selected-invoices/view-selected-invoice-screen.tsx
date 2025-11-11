import React, { useMemo } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  BottomModal,
  FIELD_OPS_ROUTES,
  SELLER_WEBAPP_ROUTES,
  SendInvoiceSuccessDrawer,
  ViewSelectedInvoices,
  useInvoiceDownload,
} from '@zonofi/seller-hub';
import {
  APP_TYPE,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getAppState,
  getSendInvoiceType,
  updateSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

export const ViewSelectedInvoicesScreen: React.FC = () => {
  const navigate = useNavigate();
  const sendInvoicesType = useAppSelector(getSendInvoiceType);
  const appState = useAppSelector(getAppState);

  const {
    handleSendBulkInvoice,
    sendInvoiceLoading,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
  } = useInvoiceDownload();

  const routeToNavigate = useMemo(
    () =>
      appState === APP_TYPE.FIELDS_OPS
        ? FIELD_OPS_ROUTES
        : SELLER_WEBAPP_ROUTES,
    [appState]
  );

  const getTitle = () => {
    if (sendInvoicesType === 'paymentRequest') return 'Send Payment Request';
    else if (sendInvoicesType === 'sendInvoices')
      return 'Send Selected Invoices';
    else return 'Send Selected Invoices';
  };

  const onContinuePress = () => {
    if (sendInvoicesType === 'paymentRequest') {
      navigate(routeToNavigate.SEND_PAYMENT_REQUEST);
    } else if (sendInvoicesType === 'sendInvoices') handleSendBulkInvoice();
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: getTitle(),
      }}
      disableScroll
    >
      <ViewSelectedInvoices
        onButtonPress={onContinuePress}
        bottonText={'Send'}
        showLoading={sendInvoiceLoading}
        showDeletion={false}
        needCount={false}
      />
      <BottomModal
        children={<SendInvoiceSuccessDrawer />}
        isVisible={showSendInvoiceSuccessModal}
        onLeftAction={() => {
          dispatch(updateSendInvoiceType(''));
          setShowSendInvoiceSuccessModal(false);
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          navigate(routeToNavigate.INVOICES_LIST);
        }}
        showHeader={false}
        showDivider={false}
      />
    </ScreenWrapper>
  );
};
