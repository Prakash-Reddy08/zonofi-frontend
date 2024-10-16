import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyCustomerVisitQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { DateRange } from '../../types';
import moment from 'moment';

export const useCustomerCheckinList = (
  dateRange: DateRange,
  isRefetch: boolean,
  customerId?: string
) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const isSeller = useGetLoggedInUserType() === 'principal';
  const teamMemberId = useAppSelector(getUserData)?.inviteId;
  const [fetch, response] = useLazyCustomerVisitQuery();

  const getData = () => {
    fetch({
      ...(customerId ? { customerId } : {}),
      // ...(isSeller ? {} : { teamMemberId }),
      sellerWorkspaceId,
      isSeller,
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
    });
  };

  React.useEffect(() => getData(), [dateRange]);
  React.useEffect(() => {
    if (isRefetch) getData();
  }, [isRefetch]);

  return {
    response,
    isLoading:
      response.isUninitialized || response.isFetching || response.isLoading,
  };
};
