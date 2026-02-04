import React, { useCallback, useMemo } from 'react';
import {
  BottomModal,
  createBlobObj,
  FIELD_OPS_ROUTES,
  handleShare,
  SendActionTooltip,
  InvoiceDetailsScreenContent,
  NetworkStatus,
  SendInvoiceSuccessDrawer,
  useInvoiceDownload,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { useNavigate, useParams } from 'react-router-dom';
import { ScreenWrapper } from '../../layout';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getExtraDetails,
  getSelectedItems,
  updateSendType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';

export const DaybookScreenInvoiceDetails: React.FC = () => {
  const navigate = useNavigate();
  const { invoiceId } = useParams();

  const selectedItemsMap = useAppSelector(getSelectedItems);
  const customerDetails = useAppSelector(getExtraDetails);
  const {
    handleInvoiceDownload,
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
  } = useInvoiceDownload(invoiceId!);
  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const onInvoicePress = useCallback(() => {
    if (selectedItemsMap) {
      updateRange(appliedDateRange);
      handleSendBulkInvoice();
    }
  }, [selectedItemsMap]);

  const onPaymentRequest = useCallback(() => {
    if (selectedItemsMap) {
      updateRange(appliedDateRange);
      navigate(FIELD_OPS_ROUTES.SEND_PAYMENT_REQUEST);
    }
  }, [selectedItemsMap]);

  const allowShareAndDownload = useMemo(() => {
    return (
      invoiceId &&
      selectedItemsMap[invoiceId] &&
      selectedItemsMap[invoiceId].docs &&
      selectedItemsMap[invoiceId].docs.length > 0
    );
  }, [invoiceId, selectedItemsMap]);

  const onShareInvoice = allowShareAndDownload
    ? useCallback(async () => {
        if (
          invoiceId &&
          selectedItemsMap[invoiceId] &&
          selectedItemsMap[invoiceId].docs &&
          selectedItemsMap[invoiceId].docs.length > 0
        ) {
          const invoiceDocUrl = selectedItemsMap[invoiceId].docs[0]?.url;
          let invoiceBlob: Blob | undefined;
          if (invoiceDocUrl) {
            invoiceBlob = await createBlobObj(invoiceDocUrl);
            if (invoiceBlob) {
              handleShare(
                invoiceBlob,
                `invoice_${invoiceId}_${Date.now().toString()}.pdf`
              );
            }
          }
        }
      }, [invoiceId, selectedItemsMap])
    : undefined;

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Invoice Details',
          subtitle: customerDetails?.customerName ?? '',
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
            ...(allowShareAndDownload
              ? [
                  {
                    icon: <DownloadIcon color="#ffffff" />,
                    onPress: () => {
                      if (
                        selectedItemsMap &&
                        invoiceId &&
                        selectedItemsMap[invoiceId]
                      ) {
                        handleInvoiceDownload(
                          selectedItemsMap[invoiceId]?.docs?.[0]?.url
                        );
                      }
                    },
                  },
                ]
              : []),
            {
              icon: (
                <SendActionTooltip
                  type="INVOICE"
                  onInvoicePress={onInvoicePress}
                  onPaymentRequest={onPaymentRequest}
                  onShareInvoice={onShareInvoice}
                />
              ),
            },
          ],
        }}
        disableScroll={true}
      >
        <InvoiceDetailsScreenContent />
      </ScreenWrapper>
      <BottomModal
        children={<SendInvoiceSuccessDrawer />}
        isVisible={showSendInvoiceSuccessModal}
        onLeftAction={() => {
          dispatch(updateSendType(''));
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          setShowSendInvoiceSuccessModal(false);
          navigate(FIELD_OPS_ROUTES.INVOICES_LIST);
        }}
        showHeader={false}
        showDivider={false}
      />
    </>
  );
};
