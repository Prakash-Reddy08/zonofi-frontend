import {
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyCustomerVisitQuery,
  VisitResponse,
} from '@zonofi/seller-rtk-store';
import React from 'react';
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
  const [fetch, response] = useLazyCustomerVisitQuery();
  const [data, setData] = React.useState<VisitResponse[]>([]);
  const getData = () => {
    fetch({
      ...(customerId ? { customerId } : {}),
      ...(teamMemberId ? { teamMemberId } : {}),
      sellerWorkspaceId,
      isSeller,
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
    });
  };

  React.useEffect(() => {
    if (response.isSuccess) {
      const temp = [...(response.data?.visits || [])].sort((a, b) =>
        moment(a.visitedDateTime).diff(moment(b.visitedDateTime))
      );
      setData(temp);
    }
  }, [response]);
  React.useEffect(() => getData(), [dateRange]);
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
