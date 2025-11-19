import React, { useEffect, useState } from 'react';
import './invoice-screen.scss';
import {
  getCustomerInvite,
  useAppSelector,
  useLazyGetDocumentsQuery,
} from '@zonofi/zono-money-store';
import { useParams, useSearchParams } from 'react-router-dom';

export const InvoiceScreen: React.FC = () => {
  const params = useParams();
  const [searchParams] = useSearchParams();

  const subFolder = searchParams?.get('subFolder');
  const docNumber = searchParams?.get('docNumber');
  const { invoiceId } = params;

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller } = inviteDetails;

  const [pdfURL, setPdfURL] = useState<string>();

  const [getPDFUrlAPI, getPDFUrlAPIResponse] = useLazyGetDocumentsQuery();

  useEffect(() => {
    getPDFUrlAPI({
      workspaceId: seller?.workspaceId,
      documentType: 'invoice',
      entityId: invoiceId,
      subType: subFolder,
    });
  }, []);

  useEffect(() => {
    if (getPDFUrlAPIResponse?.isSuccess) {
      let res = getPDFUrlAPIResponse?.data;
      if (res?.length !== 0) {
        let src = res?.filter((i) => i?.subType === 'official')?.[0]?.url;
        if (src) {
          setPdfURL(src);
        }
      }
    }
  }, [getPDFUrlAPIResponse]);

  return (
    <div className="invoice-screen">
      <div className="invoice-screen-header">
        <span className=" font-primary-semibold">Invoice - {docNumber}</span>
      </div>
      <div className="invoice-screen-body">
        <iframe src={pdfURL} width="100%" height="100%" title="PDF Viewer" />
      </div>
    </div>
  );
};
