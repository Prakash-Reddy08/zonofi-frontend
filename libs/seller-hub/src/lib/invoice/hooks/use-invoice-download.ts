import moment from 'moment';
import { createBlobObj, handleDownload } from '../../helper';
import {
  ErrorVariants,
  Invoice,
  PublishMessagePayload,
  dispatch,
  getSelectedItems,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
  usePublishMessageMutation,
} from '@zonofi/zono-money-store';
import { useCallback, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MessageType } from '@zonofi/common';

export const useInvoiceDownload = (id?: string) => {
  const selectedInvoicesMap = useAppSelector(getSelectedItems);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [sendInvoiceApi, sendInvoiceApiResponse] = usePublishMessageMutation();

  const [invoiceDocBlob, setInvoiceDocBlob] = useState<Blob | null | undefined>(
    null
  );
  const [showSendInvoiceSuccessModal, setShowSendInvoiceSuccessModal] =
    useState<boolean>(false);

  const [fetchInvoiceApi, fetchInvoiceApiResponse] =
    useLazyGetInvoiceDetailsQuery();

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
    console.log('handleSendBulkInvoice called', selectedInvoicesMap);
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

  const updateBlobStateAndGetInvoiceBlob = useCallback(
    async (id: string) => {
      try {
        const invoice = await fetchInvoiceApi({
          invoiceId: id,
          workspaceId: sellerWorkspaceId,
        })?.unwrap();

        let documentUrl;

        if (
          invoice?.docs &&
          Array.isArray(invoice.docs) &&
          invoice.docs.length > 0
        ) {
          const selectedDoc =
            invoice.docs.length > 1
              ? invoice.docs.find((doc) => doc?.subtype === 'official')
              : invoice.docs[0];

          if (selectedDoc?.url) {
            documentUrl = selectedDoc.url;
          }
        }

        if (!documentUrl) {
          return undefined;
        }

        const blob = await createBlobObj(documentUrl);
        setInvoiceDocBlob(blob);
        return blob;
      } catch (error) {
        console.error('Failed to fetch invoice or create blob:', error);
        return undefined;
      }
    },
    [sellerWorkspaceId]
  );

  useEffect(() => {
    if (id) {
      updateBlobStateAndGetInvoiceBlob(id);
    }
  }, [id, sellerWorkspaceId]);

  return {
    invoiceDocBlob,
    handleInvoiceDownload,
    sendInvoiceLoading: sendInvoiceApiResponse?.isLoading,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
    handleSendBulkInvoice,
    updateBlobStateAndGetInvoiceBlob,
  };
};
