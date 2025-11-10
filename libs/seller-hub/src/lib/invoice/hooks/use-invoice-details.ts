import {
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/zono-money-store';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { handleDownload } from '../../helper';
import moment from 'moment';

export const useInvoiceDetails = ({
  invoiceDocBlob = null,
  setInvoiceDocBlob = () => {},
}: {
  invoiceDocBlob?: Blob | null;
  setInvoiceDocBlob?: (blob: Blob) => void;
}) => {
  const params = useParams();

  const { invoiceId } = params;

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchInvoiceApi, fetchInvoiceApiResponse] =
    useLazyGetInvoiceDetailsQuery();

  const createBlob = async (url: string) => {
    const response = await fetch(url);
    const blob = await response.blob();
    setInvoiceDocBlob(blob);
  };

  useEffect(() => {
    if (invoiceId) {
      fetchInvoiceApi({
        invoiceId,
        workspaceId,
      });
    }
  }, [invoiceId, workspaceId]);

  useEffect(() => {
    if (fetchInvoiceApiResponse?.data && fetchInvoiceApiResponse?.data?.docs) {
      const { docs } = fetchInvoiceApiResponse?.data;

      if (docs && Array.isArray(docs) && docs.length > 0) {
        const selectedDoc =
          docs.length > 1
            ? docs.find((doc) => doc?.subtype === 'official')
            : docs[0];

        if (selectedDoc?.url) {
          createBlob(selectedDoc.url);
        }
      }
    }
  }, [fetchInvoiceApiResponse]);

  return {
    invoiceDetailsRes: fetchInvoiceApiResponse,
    invoiceDetails: fetchInvoiceApiResponse?.data,
    invoiceDetailsLoading: fetchInvoiceApiResponse?.isLoading,
    invoiceDetailsError: fetchInvoiceApiResponse?.error,
  };
};
