import {
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/zono-money-store';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

export const useInvoiceDetails = () => {
  const params = useParams();

  const { invoiceId } = params;

  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const [fetchInvoiceApi, fetchInvoiceApiResponse] =
    useLazyGetInvoiceDetailsQuery();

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
  };
};
