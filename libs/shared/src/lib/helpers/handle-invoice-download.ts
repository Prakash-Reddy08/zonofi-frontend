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
    if (fetchInvoiceApiResponse?.data && fetchInvoiceApiResponse?.data?.docs) {
      const { docs } = fetchInvoiceApiResponse?.data;
      if (docs && Array.isArray(docs) && docs.length > 0) {
        const selectedDoc =
          docs.length > 1
            ? (docs.find((doc) => doc?.subtype === 'official') ?? docs[0])
            : docs[0];

        if (selectedDoc?.url) {
          createBlob(selectedDoc.url);
        }
      }
    }
  }, [fetchInvoiceApiResponse]);

  const handleInvoiceDownload = async () => {
    if (!invoiceId) return;

    // 1. Fetch invoice details
    const response = await fetchInvoiceApi({
      inviteId: invoiceId,
      workspaceId,
    });

    const docs = response?.data?.docs;

    const docsArray = Array.isArray(docs) ? docs : [];

    if (docsArray.length === 0) return;

    const selectedDoc =
      docsArray.length > 1
        ? (docsArray.find((doc) => doc?.subtype === 'official') ?? docsArray[0])
        : docsArray[0];

    if (!selectedDoc?.url) return;

    // 3. Fetch the PDF blob
    const blobResponse = await fetch(selectedDoc?.url);
    const blob = await blobResponse.blob();

    // 4. Download the PDF
    handleDownload(
      blob,
      `invoice-${response?.data?.docNumber}-${moment(Date.now()).format('DD-MM-YYYY')}.${blob.type.split('/')[1]}`,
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
