import {
  addCatalogDownloadItems,
  CustomerGroupMember,
  dispatch,
  getSearchKey,
  getWorkspaceId,
  updateSelectedItemIds,
  useAppSelector,
  useLazyGetGroupMembersQuery,
} from '@zonofi/zono-money-store';
import { FIELD_OPS_ROUTES } from '../../constants';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLoadAllApiData } from '../../hooks';

export const useCustomerRouteDetails = () => {
  const navigate = useNavigate();
  const { routeId } = useParams();
  const groupId = routeId;

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const [getRouteCustomerListAPI, getRouteCustomerListResponse] =
    useLazyGetGroupMembersQuery();

  const [showCheckboxes, setShowCheckboxes] = useState(false);

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; maxPageSize: number; refresh?: boolean }) => {
      getRouteCustomerListAPI({
        sellerWorkspaceId: sellerWorkspaceId,
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.maxPageSize,
        groupId: groupId || '',
      });
    },
    []
  );

  const memoizedCustomersList = useMemo(
    () => getRouteCustomerListResponse?.data?.customerGroupMembers ?? [],
    [getRouteCustomerListResponse?.data?.customerGroupMembers]
  );

  const totalCustomers = useMemo(
    () => getRouteCustomerListResponse?.data?.totalCount ?? 0,
    [getRouteCustomerListResponse?.data?.totalCount]
  );

  const {
    data: fieldOpsCustomer,
    completed,
    resetAll,
    isPageLoading,
  } = useLoadAllApiData<CustomerGroupMember>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData: memoizedCustomersList,
    isLoading: getRouteCustomerListResponse.isLoading,
    isError: getRouteCustomerListResponse.isError,
    maxPageSize: 100,
    uniqueKey: 'id',
    dependencies: [],
    paginationMeta: {
      startRecord: getRouteCustomerListResponse?.data?.startRecord || 0,
      endRecord: getRouteCustomerListResponse?.data?.endRecord || 0,
      totalCount: getRouteCustomerListResponse?.data?.totalCount || 0,
    },
    searchText: searchKey,
    searchPaths: ['name'],
  });

  const onSelectItem = (id: string) => {
    dispatch(updateSelectedItemIds(id));
  };

  const onClickCustomer = (customerId: string) => {
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', customerId)}`
    );
  };

  useEffect(() => {
    if (fieldOpsCustomer.length > 0 && completed) {
      dispatch(
        addCatalogDownloadItems(
          fieldOpsCustomer.map((customer) => customer.customerId)
        )
      );
    }
  }, [fieldOpsCustomer]);

  return {
    fieldOpsCustomer,
    onSelectItem,
    onClickCustomer,
    resetAll,
    isPageLoading,
    showCheckboxes,
    setShowCheckboxes,
    getRouteCustomerListResponse,
  };
};
