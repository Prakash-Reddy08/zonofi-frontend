import { usePublishMessage } from '@zonofi/chats-common';
import { getFormattedAmount, MessageType } from '@zonofi/common';
import {
  getWorkspace,
  getWorkspaceId,
  SendInvoiceRequest,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useLazyGetInvoiceDetailsQuery,
  useSendInvoiceMutation,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { usePubNub } from 'pubnub-react';
import { useEffect, useMemo, useState } from 'react';
import uuid from 'react-native-uuid';
import { SendInvoice } from '../common/interface';

enum DownloadType {
  IL = 'IL',
  AIOCD = 'AIOCD',
}

interface useSendInvoiceDrawerProps {
  invoiceId: string;
  drawerOpen: boolean;
  onClose: () => void;
}

export const useSendInvoiceDrawer = ({
  invoiceId,
  drawerOpen,
  onClose,
}: useSendInvoiceDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const [invoice, setInvoice] = useState<SendInvoice>({
    id: '',
    inviteId: '',
    invoiceAmount: '',
    receivedAmount: '',
    balanceAmount: '',
    invoiceRaisedBy: '',
    lrNumber: '',
    docNumber: '',
    dueDate: '',
    docs: '',
    invoiceDate: '',
    invoiceStatus: '',
    customerName: '',
    raisedBy: '',
  });
  const [downLoadOptions, setDownloadOptions] = useState<any>();
  const [getPaymentInvoiceByIdReq, getPaymentInvoiceByIdRes] =
    useLazyGetInvoiceDetailsQuery();
  const [downloadInvoice, downloadInvoiceResponse] =
    useDownloadOrderInvoiceMutation();
  const [sendInvoiceReq, sendInvoiceRes] = useSendInvoiceMutation();
  const [trackEventAPI] = useTrackEventMutation();

  const messageData = useMemo(() => {
    const { id, docNumber, dueDate, invoiceAmount, docs, invoiceDate } =
      invoice;

    return {
      id,
      docNumber,
      dueDate,
      invoiceAmount,
      docs,
      invoiceDate,
    };
  }, [invoice]);

  const sendInvoiceClick = () => {
    const messageId = uuid.v4() as string;
    const payload: SendInvoiceRequest = {
      inviteId: invoice?.inviteId,
      sellerWorkspaceId: workspaceId,
      message: {
        type: MessageType.INVOICE_LIST,
        _id: messageId,
        cAt: moment().valueOf().toString(),
        chnType: 'C',
        _v: 2,
        text: '',
        source: 'system',
        data: {
          id: invoice.id,
          docNumber: invoice?.docNumber,
          dueDate: invoice?.dueDate,
          invoiceAmount: Number(invoice?.invoiceAmount),
          docs: [...invoice.docs],
          invoiceDate: invoice.invoiceDate,
        },
      },
      fileUrl: invoice.docs || '',
    };
    sendInvoiceReq(payload);
    onClose();
  };

  const fetchDownload = () => {
    downLoadOptions &&
      downloadInvoice({
        workspaceId: workspaceId,
        body: {
          ...downLoadOptions,
          downloadType: DownloadType.AIOCD,
          includeHeaders: false,
        },
      });
  };

  useEffect(() => {
    getPaymentInvoiceByIdReq({
      workspaceId: workspaceId,
      inviteId: invoiceId,
    });
  }, [drawerOpen, invoiceId, workspaceId]);

  useEffect(() => {
    if (getPaymentInvoiceByIdRes?.isSuccess) {
      const data = getPaymentInvoiceByIdRes?.data;
      const downloadOptions = {
        invoiceIds: [data?.id],
        downloadType: 'IL',
        downloadFormat: 'text/csv',
        includePayment: true,
        startDate: '',
        endDate: '',
      };
      setDownloadOptions(downloadOptions);
      const invoice = {
        id: data?.id,
        inviteId: data?.inviteId,
        invoiceAmount: getFormattedAmount(data?.invoiceAmount),
        receivedAmount: getFormattedAmount(data?.paidAmount),
        balanceAmount: getFormattedAmount(data?.outStandingAmount),
        invoiceRaisedBy: '',
        lrNumber: data?.LRNumber,
        docNumber: data?.docNumber || '',
        dueDate: data?.dueDate || '',
        docs: data?.docs || '',
        invoiceDate: data?.invoiceDate || '',
        invoiceStatus: data?.invoiceStatus || '',
        customerName: data?.customerName || '',
        raisedBy: workspaceData?.businessDetails?.legalName || '',
      };
      setInvoice(invoice);
    }
  }, [getPaymentInvoiceByIdRes]);

  useEffect(() => {
    if (downloadInvoiceResponse?.isSuccess && downloadInvoiceResponse?.data) {
      const blob = new Blob([downloadInvoiceResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${invoice.docNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceResponse.data]);

  return {
    invoice,
    sendInvoiceClick,
    fetchDownload,
  };
};
