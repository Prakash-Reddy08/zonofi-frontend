import React from 'react';
import './invoice-details-screen.scss';
import { ScreenWrapper } from '../../../layout';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate } from 'react-router-dom';
import {
  InvoiceCard,
  InvoiceDetails,
  ListSkeleton,
  useInvoiceDetails,
  View,
} from '@zonofi/seller-hub';

export const InvoiceDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const { invoiceDetails, invoiceDetailsRes, handleInvoiceDownload } =
    useInvoiceDetails();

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
