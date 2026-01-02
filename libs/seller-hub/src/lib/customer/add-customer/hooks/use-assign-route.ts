import { useCallback, useEffect, useState } from 'react';
import {
  dispatch,
  ErrorVariants,
  getExtraDetails,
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
import { isEmpty } from 'lodash';

export const useAssignRoutes = () => {
  const navigate = useNavigate();

  const customerDetails = useAppSelector(getExtraDetails);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const workspace = useAppSelector(getWorkspace);
  const selectedRouteId = useAppSelector(getSelectedItemIds);
  const searchKey = useAppSelector(getSearchKey);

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
    if (
      assignRouteToCustomerResponse.isSuccess &&
      assignRouteToCustomerResponse.data
    ) {
      if (
        assignRouteToCustomerResponse.data?.customerGroup &&
        isEmpty(assignRouteToCustomerResponse.data?.errorCustomers)
      ) {
        dispatch(
          updateExtraDetails({
            ...customerDetails,
            routeCustomerGroup: {
              routeId: assignRouteToCustomerResponse?.data?.customerGroup?.id,
              routeName:
                assignRouteToCustomerResponse?.data?.customerGroup?.name,
              customerGroupMembersCount:
                assignRouteToCustomerResponse?.data?.customerGroup
                  ?.CustomerGroupMembers.length || 0,
            },
          })
        );
        navigate(FIELD_OPS_ROUTES.ASSIGN_BEAT_PLAN);
        return;
      } else {
        dispatch(
          showToast({
            message: 'This customer is already assigned to another route',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );

        setTimeout(() => {
          navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST);
        }, 200);
      }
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

  return {
    routeData,
    isPageLoading,
    showSearch,
    setShowSearch,
    handleAssignRouteById,
    isLoading: assignRouteToCustomerResponse.isLoading,
    customerName: workspace?.spaceName,
    selectedRouteId,
  };
};
