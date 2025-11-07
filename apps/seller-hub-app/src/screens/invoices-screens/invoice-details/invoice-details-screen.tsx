import React, { useCallback } from 'react';
import './invoice-details-screen.scss';
import { ScreenWrapper } from '../../layout';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate, useParams } from 'react-router-dom';
import {
  InvoiceActions,
  InvoiceDetailsScreenContent,
  SELLER_WEBAPP_ROUTES,
  useInvoiceDetails,
  useInvoiceDownload,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { dispatch, updateSelectedItemsMap } from '@zonofi/zono-money-store';

export const InvoiceDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { invoiceId } = useParams();

  const { invoiceDocBlob, setInvoiceDocBlob, handleInvoiceDownload } =
    useInvoiceDownload(invoiceId!);

  const { invoiceDetails } = useInvoiceDetails({
    invoiceDocBlob,
    setInvoiceDocBlob,
  });

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const onInvoicePress = useCallback(() => {
    console.log(
      'updating redux state with current invoiceDetails : ',
      invoiceDetails
    );
    invoiceDetails && dispatch(updateSelectedItemsMap(invoiceDetails));
    updateRange(appliedDateRange);
    navigate(SELLER_WEBAPP_ROUTES.SEND_INVOICES);
  }, [invoiceDetails]);

  const onPaymentRequest = useCallback(() => {
    console.log(
      'updating redux state with current invoiceDetails : ',
      invoiceDetails
    );
    invoiceDetails && dispatch(updateSelectedItemsMap(invoiceDetails));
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
        invoiceDocBlob={invoiceDocBlob}
        setInvoiceDocBlob={setInvoiceDocBlob}
      />
    </ScreenWrapper>
  );
};
