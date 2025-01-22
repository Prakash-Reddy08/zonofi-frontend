import {
  ListFilterKeys,
  MobileSiftScreen,
  PaymentList,
  getMobileAppliedFilterByScreen,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCustomerPaymentsMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import React from 'react';
import { isEmpty } from 'lodash';
import { DateRangeInString, FilterSelectionItemOptions } from '../../types';
import moment from 'moment';
import { getSelectedMobileFilterIds } from '../../smart-filter';

interface PaymentsParams {
  dateRange: DateRangeInString;
  setDatesChanged?: (val: boolean) => void;
  datesChanged?: boolean;
}
export const useGetPayment = (params: PaymentsParams) => {
  const { dateRange, setDatesChanged, datesChanged } = params;
  // redux state
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.PAYMENTS)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  //    hook
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  // local State & variables
  const [data, setData] = React.useState<PaymentList[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);

  /* api */
  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();

  //   handlers
  const getPaymentsData = (searchKey?: string) => {
    const getSelectedIds = (key: FilterSelectionItemOptions) =>
      getSelectedMobileFilterIds(appliedFilters, key);
    const status = getSelectedIds(ListFilterKeys.PaymentStatus)[0];
    const requestObj = {
      endDate: `${moment(dateRange?.endDate).format('YYYY-MM-DD')} 23:59:59`,
      startDate: `${moment(dateRange?.startDate).format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      pageNo: pageNo,
      pageSize: 20,
      sellerWorkspaceId: isDistributor
        ? selectedPrincipal?.principalWorkspaceId
        : workspaceId,
      ...(status ? { status } : {}),
      ...(selectedPrincipal?.inviteId
        ? { inviteId: selectedPrincipal.inviteId }
        : {}),
      ...(searchKey ? { searchKey } : {}),
      includeSettlement: true,
    };

    fetchPayments(requestObj);
  };

  const handleEndReached = () => {
    if (!isEmpty(paymentsResponse?.data?.payments)) {
      nextPage();
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  // side effects
  React.useEffect(() => {
    paginate(paymentsResponse, paymentsResponse?.data?.payments, () => {});
  }, [paymentsResponse]);

  React.useEffect(() => {
    if (pageNo !== 1 && searchKey?.length > 2) {
      resetPageNo();
    }
  }, [searchKey]);

  React.useEffect(() => {
    if (refreshing) {
      if (pageNo === 1) getPaymentsData();
      else resetPageNo();
    }
  }, [pageNo, refreshing]);

  React.useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters, datesChanged]);

  React.useEffect(() => {
    if (searchKey && searchKey?.length > 2) {
      getPaymentsData(searchKey);
    } else {
      getPaymentsData();
    }
    setDatesChanged?.(false);
  }, [
    searchKey,
    appliedFilters,
    pageNo,
    dateRange?.startDate,
    dateRange?.endDate,
  ]);

  React.useEffect(() => {
    if (!config.loading && !config.paginatedLoading && paymentsResponse?.data) {
      if (pageNo === 1) {
        setData(paymentsResponse?.data?.payments);
      } else {
        setData((prevData) => [
          ...prevData,
          ...(paymentsResponse?.data?.payments || []),
        ]);
      }
    }
  }, [paymentsResponse, config]);

  return {
    // data
    data,
    refreshing,
    isLoading: config.loading,

    //   methods
    handleEndReached,
    onRefresh,
  };
};
