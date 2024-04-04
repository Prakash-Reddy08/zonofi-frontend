import { colors } from '@zonofi/shared';
import {
  InvoiceList,
  ReviewInvoiceSummary,
  UserDetails,
} from '@zonofi/zono-money-whatsapp-stack';
import React, { useEffect } from 'react';
import '../whatsapp-flow.scss';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import {
  getCustomerInvite,
  useGetAllInvoiceMutation,
} from '@zonofi/zono-money-store';

export const ReviewInvoicesScreen: React.FC = () => {
  const docNumbers = ['7654654', '698987'];

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [fetch, response] = useGetAllInvoiceMutation();

  useEffect(() => {
    fetch({
      workspaceId: seller.workspaceId,
      inviteId,
      body: { docNumbers: docNumbers },
    });
  }, []);

  return (
    <div className="screen" style={{ background: colors.cultured.color }}>
      <div className="container" style={{ height: '100%' }}>
        <UserDetails variant="invoice" />
        <ReviewInvoiceSummary />
        <InvoiceList invoices={response?.data?.invoices || []} />
      </div>
    </div>
  );
};
