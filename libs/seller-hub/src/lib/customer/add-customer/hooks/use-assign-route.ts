import { useEffect, useMemo, useState } from 'react';
import {
  clearSelectedItemIds,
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
  updateSelectedItemSingleSelection,
  useAppSelector,
  useAssignRouteToCustomerMutation,
  useLazyGetAllGroupsQuery,
} from '@zonofi/zono-money-store';
import { FIELD_OPS_ROUTES } from '../../../constants';
import { useNavigate } from 'react-router-dom';
import { initializeTreeData, searchTreeDataByLabel } from '../../helper';

export const useAssignRoutes = () => {
  const navigate = useNavigate();

  const customerDetails = useAppSelector(getExtraDetails);
  const workspace = useAppSelector(getWorkspace);
  const searchKey = useAppSelector(getSearchKey);
  const beatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const assignedRouteIds = useMemo(
    () =>
      beatPlanInfo?.beatPlanScheduleRoutes
        ?.map((item) => item.routeId)
        .filter((id): id is string => id !== undefined) ?? [],
    [beatPlanInfo]
  );
  const selectedRouteId = useAppSelector(getSelectedItemIds);

  const [showSearch, setShowSearch] = useState(false);
  const [routesData, setRoutesData] = useState<Partial<TreeFilterMap>>();
  const [copyRoutesData, setCopyRoutesData] =
    useState<Partial<TreeFilterMap>>();

  const [getAllRoutes, allRoutesResponse] = useLazyGetAllGroupsQuery();
  const [assignRouteToCustomer, assignRouteToCustomerResponse] =
    useAssignRouteToCustomerMutation();

  useEffect(() => {
    if (workspace?.id) {
      getAllRoutes({
        sellerWorkspaceId: workspace?.id,
        customerGroupTypes: ['ROUTE'],
      });
    }
  }, []);

  useEffect(() => {
    if (allRoutesResponse.isSuccess && allRoutesResponse.data) {
      const data = getTreeMappingFilters({
        routes: allRoutesResponse.data?.[0]?.folders,
      });
      const updatedRoutesTree = initializeTreeData(
        data?.treeFilter?.Routes,
        assignedRouteIds,
        selectedRouteId
      );

      const updatedTree = {
        ...data?.treeFilter,
        Routes: updatedRoutesTree,
      };

      setRoutesData(updatedTree);
      setCopyRoutesData(updatedTree);
    }
  }, [allRoutesResponse]);

  useEffect(() => {
    if (!copyRoutesData?.Routes?.value) return;
    if (!searchKey || searchKey.length < 3) {
      const updatedRoutesTree = initializeTreeData(
        copyRoutesData?.Routes,
        assignedRouteIds,
        selectedRouteId
      );

      setRoutesData({
        ...copyRoutesData,
        Routes: updatedRoutesTree,
      });
      return;
    }

    const filteredTree = searchTreeDataByLabel(
      copyRoutesData.Routes.value,
      searchKey
    );

    setRoutesData({
      ...copyRoutesData,
      Routes: {
        ...copyRoutesData.Routes,
        value: filteredTree,
      },
    });
  }, [searchKey, copyRoutesData]);

  const handleAssignRouteById = () => {
    if (
      !customerDetails?.customerId ||
      !workspace?.id ||
      !selectedRouteId?.length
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

  const onFilterTreeItemPress = (
    filterKey: TreeFilterKeys,
    itemId: string,
    hasChildren?: boolean
  ) => {
    const filters = routesData?.[filterKey];
    if (!filters?.value) return;

    const updateTree = (value: TreeInputData[]): TreeInputData[] => {
      return value.map((item) => {
        if (item.id === itemId && hasChildren) {
          dispatch(clearSelectedItemIds());
          return {
            ...item,
            selected: !item.selected,
          };
        }
        if (!item.data?.length) {
          if (item.isDisable) return item;
          dispatch(updateSelectedItemSingleSelection(itemId));
          return {
            ...item,
            selected: item.id === itemId,
          };
        }

        return {
          ...item,
          data: updateTree(item?.data as TreeInputData[]),
        };
      });
    };

    setRoutesData({
      ...routesData,
      [filterKey]: {
        ...filters,
        value: updateTree(filters.value),
      },
    });
  };

  return {
    routesData,
    showSearch,
    setShowSearch,
    handleAssignRouteById,
    isPageLoading: allRoutesResponse.isLoading || allRoutesResponse.isFetching,
    isLoading: assignRouteToCustomerResponse.isLoading,
    customerName: workspace?.spaceName,
    onFilterTreeItemPress,
    selectedRouteId,
  };
};
