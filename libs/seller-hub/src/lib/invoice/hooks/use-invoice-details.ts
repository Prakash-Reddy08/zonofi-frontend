import {
  getSellerWorkspaceId,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

export const useInvoiceDetails = () => {
  const params = useParams();

  const { invoiceId } = params;

  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const [fetchInvoiceApi, fetchInvoiceApiResponse] =
    useLazyGetInvoiceDetailsQuery();
  const [donwloadInvoiceApi] = useDownloadOrderInvoiceMutation();

  const handleDownloadInvoice = (invoiceId: string) => {
    donwloadInvoiceApi({
      workspaceId,
      body: {
        invoiceIds: [invoiceId],
        downloadType: 'AIOCD',
        downloadFormat: 'text/csv',
        includePayment: true,
        startDate: '',
        endDate: '',
        includeHeaders: false,
      },
    }).then((res) => {
      if ('data' in res && res?.data) {
        const blob = new Blob([res?.data], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice-${invoiceId}-${moment(Date.now()).format(
          'DD-MM-YYYY'
        )}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      }
    });
  };

  useEffect(() => {
    if (invoiceId) {
      fetchInvoiceApi({
        invoiceId,
        workspaceId,
      });
    }
  }, [invoiceId, workspaceId]);

  return {
    invoiceDetailsRes: fetchInvoiceApiResponse,
    invoiceDetails: fetchInvoiceApiResponse?.data,
    invoiceDetailsLoading: fetchInvoiceApiResponse?.isLoading,
    invoiceDetailsError: fetchInvoiceApiResponse?.error,
    handleDownloadInvoice,
  };
};
