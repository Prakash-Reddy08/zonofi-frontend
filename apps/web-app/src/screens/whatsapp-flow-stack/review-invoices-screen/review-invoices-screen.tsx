import { colors } from '@zonofi/shared';
import { UserDetails } from '@zonofi/zono-money-whatsapp-stack';
import React, { useEffect } from 'react';
import '../whatsapp-flow.scss';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import {
  getCustomerInvite,
  useGetAllInvoiceMutation,
} from '@zonofi/zono-money-store';

export const ReviewInvoicesScreen: React.FC = () => {
  const invoiceIds = [
    '90e0eafc-1a9b-40fc-a645-decb78999aaa',
    '213772dc-52a8-4b25-ad78-746966391a3d',
  ];

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [fetch, response] = useGetAllInvoiceMutation();

  useEffect(() => {
    fetch({
      workspaceId: seller.workspaceId,
      inviteId,
      body: { invoiceIds: invoiceIds },
    });
  }, []);

  return (
    <div className="screen" style={{ background: colors.cultured.color }}>
      <div className="container" style={{ height: '100%' }}>
        <UserDetails variant="invoice" />
      </div>
    </div>
  );
};
