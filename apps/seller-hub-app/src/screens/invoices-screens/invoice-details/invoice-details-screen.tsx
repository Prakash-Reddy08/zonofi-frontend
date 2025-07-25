import React from 'react';
import './invoice-details-screen.scss';
import { BaseLayout } from '../../../layout';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/arrow_left.svg';
import { ReactComponent as DownloadIcon } from '@zonofi/seller-hub-svgs/download.svg';
import { useNavigate } from 'react-router-dom';
import {
  InvoiceCard,
  InvoiceDetailsProductCard,
  ListSkeleton,
  useInvoiceDetails,
  View,
} from '@zonofi/seller-hub';

export const InvoiceDetailsScreen = () => {
  const navigate = useNavigate();

  const { invoiceDetails, invoiceDetailsLoading, invoiceDetailsRes } =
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
            onPress: () => {},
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
          <InvoiceDetailsProductCard
            invoiceDetails={invoiceDetails}
            invoiceDetailsLoading={invoiceDetailsLoading}
          />
        </View>
      )}
    </BaseLayout>
  );
};
