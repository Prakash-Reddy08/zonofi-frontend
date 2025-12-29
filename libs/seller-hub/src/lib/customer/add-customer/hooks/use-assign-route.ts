import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  dispatch,
  ErrorVariants,
  getExtraDetails,
  getNonPeriodicBeatPlanInfo,
  getSearchKey,
  getSelectedItemIds,
  getUserData,
  getWorkspace,
  RouteScheduleResponse,
  showToast,
  updateExtraDetails,
  useAppSelector,
  useAssignRouteToCustomerMutation,
  useLazyGetRouteScheduleQuery,
} from '@zonofi/zono-money-store';
import { FIELD_OPS_ROUTES } from '../../../constants';
import { useNavigate } from 'react-router-dom';
import { useLoadAllApiData } from '../../../hooks';

export const useAssignRoutes = () => {
  const navigate = useNavigate();

  const customerDetails = useAppSelector(getExtraDetails);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const workspace = useAppSelector(getWorkspace);
  const selectedRouteId = useAppSelector(getSelectedItemIds);
  const searchKey = useAppSelector(getSearchKey);
  const beatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const [showSearch, setShowSearch] = useState(false);

  const [getFieldOpsRouteListAPI, getFieldOpsRouteListAPIResponse] =
    useLazyGetRouteScheduleQuery();
  const [assignRouteToCustomer, assignRouteToCustomerResponse] =
    useAssignRouteToCustomerMutation();

  const fetchFieldOpsRouteList = useCallback(
    (params: { pageNo: number; maxPageSize: number; refresh?: boolean }) => {
      if (workspace?.id) {
        getFieldOpsRouteListAPI({
          sellerWorkspaceId: workspace?.id,
          teamMemberId: teamMemberId ?? '',
          pageNo: params.refresh ? 1 : params.pageNo,
          pageSize: params.maxPageSize,
        });
      }
    },
    []
  );

  const { data: routeData, isPageLoading } =
    useLoadAllApiData<RouteScheduleResponse>({
      fetchDataApiCall: fetchFieldOpsRouteList,
      apiResponseData: getFieldOpsRouteListAPIResponse?.data ?? [],
      isLoading: getFieldOpsRouteListAPIResponse.isLoading,
      isError: getFieldOpsRouteListAPIResponse.isError,
      uniqueKey: 'routeId',
      maxPageSize: 100,
      dependencies: [searchKey],
      paginationMeta: undefined,
      searchText: searchKey,
      searchPaths: ['route.name'],
    });

  const handleAssignRouteById = () => {
    if (
      !selectedRouteId?.length ||
      !customerDetails?.customerId ||
      !workspace?.id
    )
      return;

    assignRouteToCustomer({
      body: {
        customerIds: [customerDetails.customerId],
      },
      groupId: selectedRouteId[0],
      sellerWorkspaceId: workspace?.id,
    });
  };

  useEffect(() => {
    if (assignRouteToCustomerResponse.isSuccess) {
      dispatch(
        updateExtraDetails({
          ...customerDetails,
          routeCustomerGroup: {
            routeId: assignRouteToCustomerResponse?.data?.customerGroup?.id,
            routeName: assignRouteToCustomerResponse?.data?.customerGroup?.name,
            customerGroupMembersCount:
              assignRouteToCustomerResponse?.data?.customerGroup
                ?.CustomerGroupMembers.length || 0,
          },
        })
      );
      navigate(FIELD_OPS_ROUTES.ASSIGN_BEAT_PLAN);
      return;
    }

    if (assignRouteToCustomerResponse.isError) {
      dispatch(
        showToast({
          message: 'Failed to assign routes',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [assignRouteToCustomerResponse]);

  const assignedRouteIds = useMemo(
    () =>
      beatPlanInfo?.beatPlanScheduleRoutes?.map((item) => item.routeId) ?? [],
    [beatPlanInfo]
  );

  return {
    routeData,
    isPageLoading,
    showSearch,
    setShowSearch,
    handleAssignRouteById,
    isLoading: assignRouteToCustomerResponse.isLoading,
    customerName: workspace?.spaceName,
    selectedRouteId,
    assignedRouteIds,
  };
};
