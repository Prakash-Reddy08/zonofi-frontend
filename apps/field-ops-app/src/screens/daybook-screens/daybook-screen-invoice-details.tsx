import {
  FIELD_OPS_ROUTES,
  handleShare,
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
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getExtraDetails,
  getSelectedItems,
  updateIsSelectedAll,
  updateSelectedItemsMap,
  updateSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
export const DaybookScreenInvoiceDetails: React.FC = () => {
  const navigate = useNavigate();

  const { invoiceId } = useParams();

  const selectedItemsMap = useAppSelector(getSelectedItems);

  const customerDetails = useAppSelector(getExtraDetails);

  const { invoiceDocBlob, handleInvoiceDownload } = useInvoiceDownload(
    invoiceId!
  );

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const [invoiceDetails, setInvoiceDetails] = useState<Invoice>();

  const onInvoicePress = useCallback(() => {
    if (selectedItemsMap) {
      updateRange(appliedDateRange);
      navigate(FIELD_OPS_ROUTES.SEND_INVOICES);
    }
  }, [selectedItemsMap]);

  const onPaymentRequest = useCallback(() => {
    console.log(
      'updating redux state with current invoiceDetails : ',
      invoiceDetails
    );
    dispatch(updateSelectedItemsMap(invoiceDetails));
    updateRange(appliedDateRange);
    navigate(FIELD_OPS_ROUTES.SEND_PAYMENT_REQUEST);
  }, [invoiceDetails]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Invoice Details',
        leftIcon: {
          onPress: () => {
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            dispatch(updateSendInvoiceType(''));
            navigate(-1);
          },
        },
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
                onShareInvoice={() => {
                  if (invoiceDocBlob) {
                    handleShare(
                      invoiceDocBlob,
                      `invoice_${customerDetails?.customerName ? `${customerDetails.customerName}_` : ''}${invoiceId}_${Date.now().toString()}.pdf`
                    );
                  }
                }}
              />
            ),
          },
        ],
      }}
      disableScroll={true}
    >
      <InvoiceDetailsScreenContent updateInvoiceDetails={setInvoiceDetails} />
    </ScreenWrapper>
  );
};
