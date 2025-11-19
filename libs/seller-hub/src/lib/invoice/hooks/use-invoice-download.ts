import moment from 'moment';
import { handleDownload } from '../../helper';
import {
  ErrorVariants,
  Invoice,
  PublishMessagePayload,
  dispatch,
  getSelectedItems,
  getWorkspaceId,
  showToast,
  useAppSelector,
  usePublishMessageMutation,
} from '@zonofi/zono-money-store';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MessageType } from '@zonofi/common';

export const useInvoiceDownload = (id?: string) => {
  const selectedInvoicesMap = useAppSelector(getSelectedItems);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [sendInvoiceApi, sendInvoiceApiResponse] = usePublishMessageMutation();

  const [invoiceDocBlob, setInvoiceDocBlob] = useState<Blob | null>(null);
  const [showSendInvoiceSuccessModal, setShowSendInvoiceSuccessModal] =
    useState<boolean>(false);

  const handleInvoiceDownload = () => {
    if (!invoiceDocBlob) return;

    id &&
      handleDownload(
        invoiceDocBlob,
        `invoice-${id}-${moment(Date.now()).format('DD-MM-YYYY')}.pdf`,
        [
          () =>
            dispatch(
              showToast({
                message: `Downloaded successfully`,
                type: ErrorVariants.SUCCESS,
                canDisplay: true,
                responseStatus: 'Success',
              })
            ),
        ]
      );
  };

  const handleSendBulkInvoice = async () => {
    if (selectedInvoicesMap?.length === 0) return;
    console.log('selectedInvoicesMap : ', selectedInvoicesMap);

    const payload: PublishMessagePayload[] = selectedInvoicesMap.map(
      (invoice: Invoice) => {
        const messageId = uuidv4();
        const inviteIds = [invoice.inviteId];
        const newData = [
          {
            id: invoice.id,
            docNumber: invoice.docNumber,
            dueDate: invoice.dueDate,
            invoiceAmount: Number(invoice.invoiceAmount),
            docs: invoice.docs?.map((doc) => doc.url).filter(Boolean) || [],
            invoiceDate: invoice.invoiceDate,
          },
        ];

        return {
          sellerWorkspaceId,
          inviteIds,
          message: {
            type: MessageType.INVOICE_LIST,
            _id: messageId,
            cAt: moment().valueOf().toString(),
            chnType: 'C',
            _v: 2,
            source: 'system',
            data: newData,
          },
        } as PublishMessagePayload;
      }
    );

    try {
      await Promise.all(payload.map((request) => sendInvoiceApi(request))).then(
        () => {
          setShowSendInvoiceSuccessModal(true);
        }
      );
    } catch (error) {
      console.error('Failed to send some invoices:', error);
    }
  };

  return {
    invoiceDocBlob,
    setInvoiceDocBlob,
    handleInvoiceDownload,
    sendInvoiceLoading: sendInvoiceApiResponse?.isLoading,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
    handleSendBulkInvoice,
  };
};
