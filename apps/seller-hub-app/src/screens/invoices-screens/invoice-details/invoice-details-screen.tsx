import React from 'react';
import './invoice-details-screen.scss';
import { BaseLayout } from '../../../layout';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/arrow_left.svg';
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

  const { invoiceDetails, invoiceDetailsRes, handleDownloadInvoice } =
    useInvoiceDetails();
  return (
    <BaseLayout
      headerProps={{
        title: 'Invoice Details',
        leftIcon: <BackArrow color="white" />,
        onLeftPress: () => navigate(-1),
        rightIcons: [
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: () => {
              console.log(
                'calling handleDownloadInvoice invoiceDetails : ',
                invoiceDetails?.id
              );
              invoiceDetails && handleDownloadInvoice(invoiceDetails?.id);
            },
          },
        ],
      }}
      screenProps={{}}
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
    </BaseLayout>
  );
};
