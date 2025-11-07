import moment from 'moment';
import { handleDownload } from '../../helper';
import { ErrorVariants, dispatch, showToast } from '@zonofi/zono-money-store';
import { useState } from 'react';

export const useInvoiceDownload = (id: string) => {
  const [invoiceDocBlob, setInvoiceDocBlob] = useState<Blob | null>(null);
  const handleInvoiceDownload = () => {
    if (!invoiceDocBlob) return;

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
  return {
    invoiceDocBlob,
    setInvoiceDocBlob,
    handleInvoiceDownload,
  };
};
