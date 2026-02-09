import React, { useCallback, useMemo, useState } from 'react';
import './invoice-details-screen.scss';
import { ScreenWrapper } from '../../layout';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate, useParams } from 'react-router-dom';
import {
  BottomModal,
  createBlobObj,
  handleShare,
  SendActionTooltip,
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
  getSelectedItems,
  updateSendType,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const InvoiceDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { invoiceId } = useParams();

  const {
    handleInvoiceDownload,
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
  } = useInvoiceDownload(invoiceId!);

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const selectedItemsMap = useAppSelector(getSelectedItems) as Record<
    string,
    any
  >;

  const onInvoicePress = useCallback(() => {
    if (selectedItemsMap) {
      updateRange(appliedDateRange);
      handleSendBulkInvoice();
    }
  }, [selectedItemsMap]);

  const onPaymentRequest = useCallback(() => {
    if (selectedItemsMap) {
      updateRange(appliedDateRange);
      navigate(SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST);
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
          rightIcons: [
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
          navigate(SELLER_WEBAPP_ROUTES.INVOICES_LIST);
        }}
        showHeader={false}
        showDivider={false}
      />
    </>
  );
};
