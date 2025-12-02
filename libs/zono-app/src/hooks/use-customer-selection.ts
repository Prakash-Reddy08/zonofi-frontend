import { useEffect, useMemo, useState } from 'react';
import {
  CustomerData,
  MobileSiftScreen,
  useAppSelector,
  useLazyGetCustomerListQuery,
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
  getUserData,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../helpers';
import { getSelectedFilterIds } from '../smart-filter';
import { isEmpty } from 'lodash';

const pageSize = 20;

export const useCustomerSelection = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [DATA, setDATA] = useState<CustomerData[]>([]);

  const { inviteId } = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMERS)
  );

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();

  const filtersKey = useMemo(
    () => JSON.stringify({ appliedFilters, inviteId, workspaceId }),
    [appliedFilters, inviteId, workspaceId]
  );

  useEffect(() => {
    resetPageNo();
    setDATA([]);
  }, [filtersKey]);

  useEffect(() => {
    const selectedDivisions = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.Divisions
    );

    const customerStatusArr = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.CustomerStatus
    ).filter((x) => x !== '');

    const onboardingStatus = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.OnboardingStatus
    );

    let payload: any = {
      workspaceId,
      pageNo,
      pageSize,
    };

    if (customerStatusArr.length > 0) {
      payload.isActive = Number(customerStatusArr[0]);
    }

    if (selectedDivisions.length > 0) {
      payload.divisionIds = selectedDivisions;
    }

    if (onboardingStatus.length > 0) {
      payload.onboardingStatus = onboardingStatus[0];
    }

    fetchCustomers(payload);
  }, [pageNo, filtersKey]);

  useEffect(() => {
    paginate(
      fetchCustomersResponse,
      fetchCustomersResponse?.data?.customers,
      () => {}
    );
  }, [fetchCustomersResponse]);

  useEffect(() => {
    if (!fetchCustomersResponse?.data?.customers) return;
    if (fetchCustomersResponse.isFetching) return;

    const currentPage = fetchCustomersResponse.originalArgs?.pageNo;
    const customers = fetchCustomersResponse.data.customers;

    const responseKey = JSON.stringify({
      appliedFilters,
      inviteId,
      workspaceId,
    });

    if (responseKey !== filtersKey) return;

    setRefreshing(false);

    setDATA((prev) =>
      currentPage === 1 ? customers : [...prev, ...customers]
    );
  }, [fetchCustomersResponse, filtersKey]);

  const handleEndReached = () => {
    const customers = fetchCustomersResponse?.data?.customers ?? [];

    if (config.loading || config.paginatedLoading) return;
    if (isEmpty(customers)) return;
    if (customers.length < pageSize) return;

    nextPage();
  };

  return {
    DATA,
    isLoading: pageNo === 1 && config.loading,
    isPagination: pageNo !== 1 && config.paginatedLoading,
    refreshing,
    setRefreshing,
    handleEndReached,
  };
};
