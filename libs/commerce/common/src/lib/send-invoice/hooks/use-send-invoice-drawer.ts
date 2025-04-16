import { getFormattedAmount } from '@zonofi/common';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

interface useSendInvoiceDrawerProps {
  invoiceId: string;
}

interface SendInvoice {
  invoiceAmount: string;
  receivedAmount: string;
  balanceAmount: string;
  invoiceRaisedBy: string;
  lrNumber: string;
}

export const useSendInvoiceDrawer = ({
  invoiceId,
}: useSendInvoiceDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const [invoice, setInvoice] = useState<SendInvoice>({
    invoiceAmount: '',
    receivedAmount: '',
    balanceAmount: '',
    invoiceRaisedBy: '',
    lrNumber: '',
  });
  const [getPaymentInvoiceByIdReq, getPaymentInvoiceByIdRes] =
    useLazyGetInvoiceDetailsQuery();

  useEffect(() => {
    getPaymentInvoiceByIdReq({
      workspaceId: workspaceId,
      inviteId: invoiceId,
    });
  }, [invoiceId]);

  useEffect(() => {
    if (getPaymentInvoiceByIdRes?.isSuccess) {
      const data = getPaymentInvoiceByIdRes?.data;
      setOpenDrawer(true);
      const invoice = {
        invoiceAmount: getFormattedAmount(data?.invoiceAmount),
        receivedAmount: '',
        balanceAmount: getFormattedAmount(data?.outStandingAmount),
        invoiceRaisedBy: '',
        lrNumber: data?.LRNumber,
      };
      setInvoice(invoice);
    }
  }, [getPaymentInvoiceByIdRes]);
  return {
    openDrawer,
    invoice,
  };
};
