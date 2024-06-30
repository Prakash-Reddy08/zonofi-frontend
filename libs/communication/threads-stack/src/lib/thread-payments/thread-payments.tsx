import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';

interface ThreadPaymentProps {
  customerId: string;
}

export const ThreadPayments: React.FC<ThreadPaymentProps> = ({
  customerId,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();
  // const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    const requestObject = {
      startDate: moment(new Date(moment().subtract(365, 'days').format()))
        .format()
        .toString(),
      endDate: moment(new Date(moment().format())).format().toString(),
      pageNo: 1,
      pageSize: 100,
      sellerWorkspaceId: selectedPrincipal.sellerId,
      inviteId: customerId,
      includeSettlement: true,
    };
    fetchPayments(requestObject);
  }, []);
  

  return null;
};
