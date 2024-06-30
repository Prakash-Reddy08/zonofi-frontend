import {
  PaymentInvoicesPayloadProps,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';

interface ThreadInvoiceProps {
  customerId: string;
}

export const ThreadInvoices: React.FC<ThreadInvoiceProps> = ({
  customerId,
}) => {
  const [fetchInvoices, invoicesResponse] = useLazyGetInvoiceListQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const { theme } = React.useContext(ThemeContext);

  useEffect(() => {
    const requestObject: PaymentInvoicesPayloadProps = {
      startDate: moment(new Date(moment().subtract(365, 'days').format()))
        .format()
        .toString(),
      endDate: moment(new Date(moment().format())).format().toString(),
      pageNo: 0,
      pageSize: 100,
      sortBy: 'orderDate',
      sortDirection: 'DESC',
      workspaceId: selectedPrincipal.sellerId,
      inviteId: customerId,
    };
    fetchInvoices(requestObject);
  }, []);
  return null;
};
