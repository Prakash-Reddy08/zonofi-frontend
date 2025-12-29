import {
  addCatalogDownloadItems,
  clearSelectedItemIds,
  CustomerGroupMember,
  dispatch,
  getIsSelectedAll,
  getSearchKey,
  getWorkspaceId,
  updateIsSelectedAll,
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
  const isSelectedAll = useAppSelector(getIsSelectedAll);

  const [getRouteCustomerListAPI, getRouteCustomerListResponse] =
    useLazyGetGroupMembersQuery();

  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [showSearch, setShowSearch] = useState<boolean>(false);

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; maxPageSize: number }) => {
      getRouteCustomerListAPI({
        sellerWorkspaceId,
        pageNo: params.pageNo,
        pageSize: params.maxPageSize,
        groupId: groupId || '',
      });
    },
    [sellerWorkspaceId, groupId]
  );

  const paginationMeta = useMemo(
    () => ({
      startRecord: getRouteCustomerListResponse?.data?.startRecord || 0,
      endRecord: getRouteCustomerListResponse?.data?.endRecord || 0,
      totalCount: getRouteCustomerListResponse?.data?.totalCount || 0,
    }),
    [
      getRouteCustomerListResponse?.data?.startRecord,
      getRouteCustomerListResponse?.data?.endRecord,
      getRouteCustomerListResponse?.data?.totalCount,
    ]
  );

  const {
    data: fieldOpsCustomer,
    completed,
    resetAll,
    isPageLoading,
  } = useLoadAllApiData<CustomerGroupMember>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData:
      getRouteCustomerListResponse?.data?.customerGroupMembers ?? [],
    isLoading: getRouteCustomerListResponse.isLoading,
    isError: getRouteCustomerListResponse.isError,
    maxPageSize: 100,
    dependencies: [],
    uniqueKey: 'id',
    paginationMeta,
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

  const handleToggleSelectAll = useCallback(() => {
    const next = !isSelectedAll;
    dispatch(updateIsSelectedAll(next));
    if (next) {
      const allCustomerIds =
        fieldOpsCustomer?.map((customer) => customer?.customerId) ?? [];
      dispatch(updateSelectedItemIds(allCustomerIds));
    } else {
      dispatch(clearSelectedItemIds());
    }
  }, [fieldOpsCustomer, completed, isSelectedAll]);

  const handleClearSelection = () => {
    dispatch(clearSelectedItemIds());
    setShowCheckboxes(false);
  };

  const customerIds = useMemo(
    () => fieldOpsCustomer.map((c) => c.customerId),
    [fieldOpsCustomer]
  );

  useEffect(() => {
    if (!completed || customerIds.length === 0) return;

    dispatch(addCatalogDownloadItems(customerIds));
  }, [completed, customerIds]);

  return {
    fieldOpsCustomer,
    onSelectItem,
    onClickCustomer,
    resetAll,
    isPageLoading,
    showCheckboxes,
    setShowCheckboxes,
    getRouteCustomerListResponse,
    showSearch,
    setShowSearch,
    handleToggleSelectAll,
    handleClearSelection,
  };
};
