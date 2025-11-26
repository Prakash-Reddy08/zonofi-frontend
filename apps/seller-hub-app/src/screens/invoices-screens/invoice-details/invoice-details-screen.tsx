import React, { useCallback, useState } from 'react';
import './invoice-details-screen.scss';
import { ScreenWrapper } from '../../layout';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate, useParams } from 'react-router-dom';
import {
  BottomModal,
  InvoiceActions,
  InvoiceDetailsScreenContent,
  SELLER_WEBAPP_ROUTES,
  SendInvoiceSuccessDrawer,
  useInvoiceDownload,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import {
  Invoice,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  updateSendInvoiceType,
} from '@zonofi/zono-money-store';

export const InvoiceDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { invoiceId } = useParams();

  const {
    invoiceDocBlob,
    setInvoiceDocBlob,
    handleInvoiceDownload,
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
  } = useInvoiceDownload(invoiceId!);

  const [invoiceDetails, setInvoiceDetails] = useState<Invoice>({} as Invoice);

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const onInvoicePress = useCallback(() => {
    updateRange(appliedDateRange);
    handleSendBulkInvoice();
  }, [invoiceDetails]);

  const onPaymentRequest = useCallback(() => {
    updateRange(appliedDateRange);
    navigate(SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST);
  }, [invoiceDetails]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Invoice Details',

        rightIcons: [
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: handleInvoiceDownload,
          },
          {
            icon: (
              <InvoiceActions
                onInvoicePress={onInvoicePress}
                onPaymentRequest={onPaymentRequest}
              />
            ),
          },
        ],
      }}
    >
      <InvoiceDetailsScreenContent
        updateInvoiceDetails={setInvoiceDetails}
        invoiceDocBlob={invoiceDocBlob}
        setInvoiceDocBlob={setInvoiceDocBlob}
      />
      <BottomModal
        children={<SendInvoiceSuccessDrawer />}
        isVisible={showSendInvoiceSuccessModal}
        onLeftAction={() => {
          dispatch(updateSendInvoiceType(''));
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          setShowSendInvoiceSuccessModal(false);
          navigate(SELLER_WEBAPP_ROUTES.INVOICES_LIST);
        }}
        showHeader={false}
        showDivider={false}
      />
    </ScreenWrapper>
  );
};
