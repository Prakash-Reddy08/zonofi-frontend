import React, { useCallback } from 'react';
import {
  ListFilterKeys,
  MobileSiftScreen,
  PaymentList,
  getMobileAppliedFilterByScreen,
  getMobileSearchByScreen,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCustomerPaymentsMutation,
  useGetLoggedInUserType,
  useGetPaymentFilterMutation,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import { isEmpty } from 'lodash';
import { FilterSelectionItemOptions } from '../../types';
import moment from 'moment';
import { getSelectedFilterIds } from '../../smart-filter';
import { DEFAULT_DATE_RANGE_MAP } from '../../constants';
import { useFocusEffect } from '@react-navigation/native';

export const useGetPayment = (isSearchModal?: boolean) => {
  // redux state
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.PAYMENTS)
  );
  const dateRange = React.useMemo(
    () =>
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.PAYMENTS],
    [appliedFilters?.dateRange]
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const mobileSearch = useAppSelector(
    getMobileSearchByScreen(MobileSiftScreen.PAYMENTS)
  );
  //    hook
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  // local State & variables
  const [data, setData] = React.useState<PaymentList[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);

  /* api */
  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();
  const [fetchPaymentFilters] = useGetPaymentFilterMutation();

  //   handlers
  const getPaymentsData = () => {
    const getSelectedIds = (key: FilterSelectionItemOptions) =>
      getSelectedFilterIds(appliedFilters, key);
    const status = getSelectedIds(ListFilterKeys.PaymentStatus);
    const paymentMode = getSelectedIds(ListFilterKeys.PaymentMode);
    const doctype = getSelectedIds(ListFilterKeys.PaymentType);

    const requestObj = {
      endDate: `${moment(dateRange?.endDate).format('YYYY-MM-DD')} 23:59:59`,
      startDate: `${moment(dateRange?.startDate).format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      pageNo: pageNo,
      pageSize: 20,
      sellerWorkspaceId: isDistributor
        ? selectedPrincipal?.principalWorkspaceId || ''
        : workspaceId,
      ...(status ? { status } : []),
      ...(paymentMode ? { paymentMode } : []),
      ...(doctype ? { doctype } : []),
      ...(selectedPrincipal?.inviteId
        ? { inviteId: selectedPrincipal.inviteId }
        : {}),
      ...(isSearchModal && searchKey && searchKey?.length > 2
        ? { searchKey }
        : {}),
      ...(mobileSearch?.active && mobileSearch?.searchKey?.length > 2
        ? { searchKey: mobileSearch?.searchKey }
        : {}),
      includeSettlement: true,
    };

    fetchPayments(requestObj);
  };

  const handlePaymentPage = () => {
    if (pageNo === 1) getPaymentsData();
    else resetPageNo();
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
    if (searchKey && searchKey?.length > 2) handlePaymentPage();
  }, [searchKey]);

  React.useEffect(() => {
    // case 1: active but search is empty (may be previously search was there)
    if (mobileSearch?.active && !mobileSearch?.searchKey?.length) {
      handlePaymentPage();
      // case 2: not active and search is also non empty (cancelling without clearing)
    } else if (!mobileSearch?.active && mobileSearch?.searchKey?.length) {
      handlePaymentPage();
      // case 3: active and search length > 2 (actively searching)
    } else if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2) {
      handlePaymentPage();
    }
  }, [mobileSearch]);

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
  }, [appliedFilters]);

  React.useEffect(() => {
    getPaymentsData();
  }, [appliedFilters, pageNo]);

  useFocusEffect(
    useCallback(() => {
      fetchPaymentFilters({
        sellerWorkspaceId: isDistributor
          ? selectedPrincipal?.principalWorkspaceId || ''
          : workspaceId,
      });
    }, [])
  );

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
