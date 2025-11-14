import {
  FIELD_OPS_ROUTES,
  InvoiceActions,
  InvoiceDetailsScreenContent,
  NetworkStatus,
  useInvoiceDownload,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import React, { useCallback, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ScreenWrapper } from '../layout';
import {
  Invoice,
  dispatch,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
export const DaybookScreenInvoiceDetails: React.FC = () => {
  const navigate = useNavigate();

  const { invoiceId } = useParams();

  const { invoiceDocBlob, setInvoiceDocBlob, handleInvoiceDownload } =
    useInvoiceDownload(invoiceId!);

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const [invoiceDetails, setInvoiceDetails] = useState<Invoice>();

  const onInvoicePress = useCallback(() => {
    console.log(
      'updating redux state with current invoiceDetails : ',
      invoiceDetails
    );
    invoiceDetails && dispatch(updateSelectedItemsMap(invoiceDetails));
    updateRange(appliedDateRange);
    navigate(FIELD_OPS_ROUTES.SEND_INVOICES);
  }, [invoiceDetails]);

  const onPaymentRequest = useCallback(() => {
    console.log(
      'updating redux state with current invoiceDetails : ',
      invoiceDetails
    );
    invoiceDetails && dispatch(updateSelectedItemsMap(invoiceDetails));
    updateRange(appliedDateRange);
    navigate(FIELD_OPS_ROUTES.SEND_PAYMENT_REQUEST);
  }, [invoiceDetails]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Invoice Details',

        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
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
      disableScroll={true}
    >
      <InvoiceDetailsScreenContent
        invoiceDocBlob={invoiceDocBlob}
        setInvoiceDocBlob={setInvoiceDocBlob}
        updateInvoiceDetails={setInvoiceDetails}
      />
    </ScreenWrapper>
  );
};
