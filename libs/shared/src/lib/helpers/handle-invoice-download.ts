import { useEffect, useState } from 'react';

import moment from 'moment';
import {
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { handleDownload } from './handle-download-pdf-invoice';

export const useHandleInvoiceDownload = ({
  invoiceId,
}: {
  invoiceId: string;
}) => {
  const name = invoiceId;

  const workspaceId = useAppSelector(getWorkspaceId);

  const [invoiceDocBlob, setInvoiceDocBlob] = useState<Blob | null>(null);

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
        inviteId: invoiceId,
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

  const handleInvoiceDownload = () => {
    if (!invoiceDocBlob) return;

    handleDownload(
      invoiceDocBlob,
      `invoice-${fetchInvoiceApiResponse?.data?.id}-${moment(Date.now()).format(
        'DD-MM-YYYY'
      )}.${invoiceDocBlob?.type.split('/')[1]}`,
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

  return {
    invoiceDetailsRes: fetchInvoiceApiResponse,
    invoiceDetails: fetchInvoiceApiResponse?.data,
    invoiceDetailsLoading: fetchInvoiceApiResponse?.isLoading,
    invoiceDetailsError: fetchInvoiceApiResponse?.error,
    handleInvoiceDownload,
  };
};
