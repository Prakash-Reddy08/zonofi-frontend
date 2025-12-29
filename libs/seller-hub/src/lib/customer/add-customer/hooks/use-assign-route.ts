import { useEffect, useMemo, useState } from 'react';
import {
  dispatch,
  ErrorVariants,
  getExtraDetails,
  getNonPeriodicBeatPlanInfo,
  getSearchKey,
  getSelectedItemIds,
  getTreeMappingFilters,
  getWorkspace,
  showToast,
  TreeFilterKeys,
  TreeFilterMap,
  TreeInputData,
  updateExtraDetails,
  useAppSelector,
  useAssignRouteToCustomerMutation,
  useLazyGetAllGroupsQuery,
} from '@zonofi/zono-money-store';
import { FIELD_OPS_ROUTES } from '../../../constants';
import { useNavigate } from 'react-router-dom';

export const useAssignRoutes = () => {
  const navigate = useNavigate();

  const customerDetails = useAppSelector(getExtraDetails);
  const workspace = useAppSelector(getWorkspace);
  const selectedRouteId = useAppSelector(getSelectedItemIds);
  const searchKey = useAppSelector(getSearchKey);
  const beatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const assignedRouteIds = useMemo(
    () =>
      beatPlanInfo?.beatPlanScheduleRoutes?.map((item) => item.routeId) ?? [],
    [beatPlanInfo]
  );

  const [showSearch, setShowSearch] = useState(false);
  const [routesData, setRoutesData] = useState<Partial<TreeFilterMap>>();

  const [getAllRoutes, allRoutesResponse] = useLazyGetAllGroupsQuery();
  const [assignRouteToCustomer, assignRouteToCustomerResponse] =
    useAssignRouteToCustomerMutation();

  useEffect(() => {
    if (workspace?.id) {
      getAllRoutes({
        sellerWorkspaceId: workspace?.id,
        customerGroupTypes: ['ROUTE'],
        ...(searchKey && searchKey.length > 2 ? { searchKey } : {}),
      });
    }
  }, [searchKey]);

  useEffect(() => {
    if (allRoutesResponse.isSuccess && allRoutesResponse.data) {
      const data = getTreeMappingFilters({
        routes: allRoutesResponse.data?.[0]?.folders,
      });
      setRoutesData(data?.treeFilter);
    }
  }, [allRoutesResponse]);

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

  const onFilterTreeItemPress = (filterKey: TreeFilterKeys, itemId: string) => {
    const filters = routesData?.[filterKey];
    if (!filters?.value) return;

    const updateTree = (nodes: TreeInputData[]): TreeInputData[] => {
      return nodes.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            selected: !item.selected,
          };
        } else if (item.data?.length) {
          return {
            ...item,
            data: updateTree(item.data),
          };
        }
        return item;
      });
    };

    const updatedTree = updateTree(filters.value);
    const updatedTreeFilters: Partial<TreeFilterMap> = {
      ...routesData,
      [filterKey]: {
        ...filters,
        value: updatedTree,
      },
    };
    setRoutesData(updatedTreeFilters);
  };

  return {
    routesData,
    showSearch,
    setShowSearch,
    handleAssignRouteById,
    isPageLoading: allRoutesResponse.isLoading || allRoutesResponse.isFetching,
    isLoading: assignRouteToCustomerResponse.isLoading,
    customerName: workspace?.spaceName,
    selectedRouteId,
    onFilterTreeItemPress,
  };
};
