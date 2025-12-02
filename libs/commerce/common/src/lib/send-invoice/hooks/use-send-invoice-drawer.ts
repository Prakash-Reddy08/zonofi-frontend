import { MessageType } from '@zonofi/common';
import {
  getWorkspace,
  getWorkspaceId,
  PublishMessagePayload,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useLazyGetInvoiceDetailsQuery,
  usePublishMessageMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { LineItems, SendInvoice } from '../common/interface';

enum DownloadType {
  IL = 'IL',
  AIOCD = 'AIOCD',
}

interface useSendInvoiceDrawerProps {
  invoiceId: string;
  drawerOpen: boolean;
  onClose: () => void;
  setToast: (val: { toastMessage: string; displayToast: boolean }) => void;
  toast: { toastMessage: string; displayToast: boolean };
}

export enum ToastType {
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
  DANGER = 'DANGER',
}

interface ToastMsg {
  toast: boolean;
  msg: string;
  title: string;
  toastType: ToastType;
}

export const useSendInvoiceDrawer = ({
  invoiceId,
  drawerOpen,
  onClose,
  setToast,
  toast,
}: useSendInvoiceDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const [invoice, setInvoice] = useState<SendInvoice>({
    id: '',
    inviteId: '',
    invoiceAmount: 0,
    receivedAmount: 0,
    balanceAmount: 0,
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
  const [lineItems, setLineItems] = useState<LineItems[]>([]);
  const [toastMsg, setToastMsg] = useState<ToastMsg>({
    toast: false,
    msg: '',
    title: '',
    toastType: ToastType.SUCCESS,
  });
  const [downLoadOptions, setDownloadOptions] = useState<any>();
  const [getPaymentInvoiceByIdReq, getPaymentInvoiceByIdRes] =
    useLazyGetInvoiceDetailsQuery();
  const [downloadInvoice, downloadInvoiceResponse] =
    useDownloadOrderInvoiceMutation();
  const [sendInvoiceReq, sendInvoiceRes] = usePublishMessageMutation();

  const sendInvoiceClick = () => {
    const messageId = uuidv4() as string;
    const inviteIds = [];
    inviteIds.push(invoice?.inviteId);
    const newData = [];
    newData.push({
      id: invoice.id,
      docNumber: invoice?.docNumber,
      dueDate: invoice?.dueDate,
      invoiceAmount: Number(invoice?.invoiceAmount),
      docs: [...invoice.docs],
      invoiceDate: invoice.invoiceDate,
    });
    const payload: PublishMessagePayload = {
      inviteIds: inviteIds,
      sellerWorkspaceId: workspaceId,
      message: {
        type: MessageType.INVOICE_LIST,
        sId: workspaceId,
        _id: messageId,
        user: {
          id: workspaceData?.userId || '',
        },
        cAt: moment().valueOf().toString(),
        chnType: 'C',
        _v: 2,
        source: 'system',
        data: newData,
      },
    };
    sendInvoiceReq(payload);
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
    setToast({
      toastMessage: toast.toastMessage,
      displayToast: false,
    });
    if (!drawerOpen) {
      setInvoice({
        id: '',
        inviteId: '',
        invoiceAmount: 0,
        receivedAmount: 0,
        balanceAmount: 0,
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
      setLineItems([]);
    }
  }, [drawerOpen]);

  useEffect(() => {
    if (drawerOpen) {
      getPaymentInvoiceByIdReq({
        workspaceId: workspaceId,
        inviteId: invoiceId,
      });
    }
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
      const selectedDoc =
        Array.isArray(data?.docs) && data?.docs.length > 1
          ? data?.docs.find((doc) => doc?.subtype === 'official')
          : data?.docs?.[0];
      const invoice = {
        id: data?.id,
        inviteId: data?.inviteId,
        invoiceAmount: data?.invoiceAmount,
        receivedAmount: data?.paidAmount,
        balanceAmount: data?.outStandingAmount,
        invoiceRaisedBy: '',
        lrNumber: data?.LRNumber || '-',
        docNumber: data?.docNumber || '-',
        dueDate: data?.dueDate || '-',
        docs: selectedDoc?.url || '',
        invoiceDate: data?.invoiceDate || '',
        invoiceStatus: data?.invoiceStatus || '',
        customerName: data?.customerName || '',
        raisedBy: workspaceData?.businessDetails?.legalName || '',
      };
      setInvoice(invoice);
      const lineItems = data?.lines?.map((item, index) => ({
        sNo: index + 1,
        skuCode: item?.sku || '',
        productTitle: item?.productTitle || '',
        orderedQty: item?.orderedQuantity || 0,
        invoiceAmount: item?.InvoiceMRP || 0,
      }));
      setLineItems(lineItems);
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

  useEffect(() => {
    if (sendInvoiceRes?.isSuccess) {
      setToast({
        toastMessage: `Invoice ${invoice.docNumber} Sent to ${invoice.customerName}`,
        displayToast: true,
      });
      onClose();
    } else if (sendInvoiceRes?.isError) {
      setToastMsg({
        toast: true,
        msg: 'Failed to send inovoice',
        title: 'ERROR',
        toastType: ToastType.ERROR,
      });
    }
  }, [sendInvoiceRes]);

  return {
    invoice,
    sendInvoiceClick,
    fetchDownload,
    toastMsg,
    setToastMsg,
    lineItems,
    isLoading: getPaymentInvoiceByIdRes?.isFetching,
  };
};
