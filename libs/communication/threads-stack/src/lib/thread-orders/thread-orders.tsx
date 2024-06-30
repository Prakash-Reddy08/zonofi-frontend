import {
  ListOrderRequest,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';

interface ThreadOrdersProps {
  customerId: string
}

export const ThreadOrders: React.FC<ThreadOrdersProps> = ({
    customerId
}) => {
  const [fetch, response] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const { theme } = React.useContext(ThemeContext);
  useEffect(() => {
    const params: ListOrderRequest = {
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        pageNo: 1,
        skip: 0,
        pageSize: 100,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeCustomer: true,
        includeSummary: true,
        includeInvoice: true,
        includeStatus: true,
        startDate: moment(new Date(moment().subtract(365, 'days').format()))
          .format()
          .toString(),
        endDate: moment(new Date(moment().format())).format().toString(),
        searchKeyword: '',
        filterModel: {
          customerIds: [customerId],
        },
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
      },
      dispatchFilters: false,
    };

    fetch(params);
  }, []);


  useEffect(() => {
     if (response?.data?.order) {
       
     }
  },[response])

  return null;
};
