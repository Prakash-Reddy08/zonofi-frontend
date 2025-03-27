import {
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetWebVisitsQuery,
  VisitResponse,
} from '@zonofi/seller-rtk-store';
import React, { useCallback } from 'react';
import { DateRangeInString } from '../../types';
import moment from 'moment';
interface Params {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  customerId?: string;
  teamMemberId?: string;
}

export const useCustomerCheckinList = ({
  dateRange,
  isRefetch,
  customerId,
  teamMemberId,
}: Params) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const isSeller = useGetLoggedInUserType() === 'principal';
  const [fetch, response] = useLazyGetWebVisitsQuery();
  const [data, setData] = React.useState<VisitResponse[]>([]);
  const getData = useCallback(() => {
    fetch({
      ...(customerId ? { customerId } : {}),
      ...(teamMemberId ? { teamMemberId } : {}),
      sellerWorkspaceId,
      isSeller,
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
    });
  }, [dateRange, customerId, teamMemberId]);

  React.useEffect(() => {
    if (response.isSuccess) {
      const temp = response?.data.flatMap(({ visits }) => visits) ?? [];
      setData(temp);
    }
  }, [response]);
  React.useEffect(() => getData(), []);
  React.useEffect(() => {
    if (isRefetch) getData();
  }, [isRefetch]);

  return {
    response,
    isLoading:
      response.isUninitialized || response.isFetching || response.isLoading,
    sortedData: data,
  };
};
