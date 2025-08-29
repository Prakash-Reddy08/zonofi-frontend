import React, { useCallback } from 'react';
import './invoice-details-screen.scss';
import { ScreenWrapper } from '../../../layout';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate } from 'react-router-dom';
import {
  InvoiceActions,
  InvoiceCard,
  InvoiceDetails,
  ListSkeleton,
  SELLER_WEBAPP_ROUTES,
  useInvoiceDetails,
  useUrlDateRange,
  View,
} from '@zonofi/seller-hub';
import { dispatch, updateSendInvoiceType } from '@zonofi/zono-money-store';

export const InvoiceDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const { invoiceDetails, invoiceDetailsRes, handleInvoiceDownload } =
    useInvoiceDetails();

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const onInvoicePress = useCallback(() => {
    dispatch(updateSendInvoiceType('sendInvoices'));
    updateRange(appliedDateRange);
    navigate(SELLER_WEBAPP_ROUTES.SEND_INVOICES);
  }, []);

  const onPaymentRequest = useCallback(() => {
    dispatch(updateSendInvoiceType('paymentRequest'));
    updateRange(appliedDateRange);
    navigate(SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST);
  }, []);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Invoice Details',
        onLeftPress: () => navigate(-1),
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
      {invoiceDetailsRes?.isLoading ? (
        <ListSkeleton />
      ) : (
        <View className="invoice-details-screen">
          {invoiceDetailsRes?.isSuccess && (
            <InvoiceCard invoiceItem={invoiceDetailsRes?.data} />
          )}
          {invoiceDetails && <InvoiceDetails invoiceDetails={invoiceDetails} />}
        </View>
      )}
    </ScreenWrapper>
  );
};
