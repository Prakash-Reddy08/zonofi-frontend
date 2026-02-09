import { useCallback, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ScreenWrapper } from '../layout';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getExtraDetails,
  getSelectedItems,
  Invoice,
  updateSelectedItemsMap,
  updateSendType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import {
  BottomModal,
  FIELD_OPS_ROUTES,
  handleShare,
  SendActionTooltip,
  InvoiceDetailsScreenContent,
  NetworkStatus,
  SendInvoiceSuccessDrawer,
  useInvoiceDownload,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';

export const CustomerProfileInvoiceDetails: React.FC = () => {
  const navigate = useNavigate();
  const { invoiceId } = useParams();

  const customerDetails = useAppSelector(getExtraDetails);
  const selectedItemsMap = useAppSelector(getSelectedItems);

  const {
    invoiceDocBlob,
    handleInvoiceDownload,
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
  } = useInvoiceDownload(invoiceId!);

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const [invoiceDetails, setInvoiceDetails] = useState<Invoice>();

  const onInvoicePress = useCallback(() => {
    if (selectedItemsMap?.length > 0) {
      updateRange(appliedDateRange);
      handleSendBulkInvoice();
    }
  }, [selectedItemsMap]);

  const onPaymentRequest = useCallback(() => {
    invoiceDetails && dispatch(updateSelectedItemsMap(invoiceDetails));
    updateRange(appliedDateRange);
    navigate(FIELD_OPS_ROUTES.SEND_PAYMENT_REQUEST);
  }, [invoiceDetails]);

  const onCloseSuccessDrawer = () => {
    setShowSendInvoiceSuccessModal(false);
    dispatch(updateSendType(''));
    dispatch(clearSelectedItemsMap());
    dispatch(clearSelectedItemIds());
    navigate(-1);
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Invoice Details',
        subtitle: customerDetails?.customerName || '',
        leftIcon: {
          onPress: () => {
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            dispatch(updateSendType(''));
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
              <SendActionTooltip
                type="INVOICE"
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
    >
      <InvoiceDetailsScreenContent updateInvoiceDetails={setInvoiceDetails} />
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
