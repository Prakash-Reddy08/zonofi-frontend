import {
  CustomerGroupType,
  DynamicSegmentRule,
  InputItem,
  ListInputItemOptions,
  MultiToastType,
  StringInputItemOptions,
  TreeInputItemOptions,
  dispatch,
  getActionToastData,
  getAppliedFilters,
  getNavigateFunctions,
  getPaginationKey,
  getSearchKey,
  getWorkspaceId,
  updateActionToastData,
  updateActionToastDataVisibility,
  useAddGroupMemberMutation,
  useAppSelector,
  useCreateGroupFolderMutation,
  useCreateGroupMutation,
  useLazyGetAllGroupsQuery,
  useLazyGetCustomerFilterQuery,
  useLazyGetCustomerListQuery,
  useUpdateGroupMutation,
  TreeInput,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { searchAddCustomersConfig } from '../configs/search-add-customers';
import _ from 'lodash';
import { useLocation } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const useGroups = () => {
  const [selectedTab, setSelectedTab] = useState(1);

  const location = useLocation();
  const lastPath = location?.pathname.split('/').filter(Boolean).pop();
  const tabs = [
    {
      tabName: 'Customers',
      tabIcon: SHARED_SVGS.CustomersTabIconComponent,
      tabWidth: 145,
    },
    {
      tabName: 'Groups',
      tabIcon: SHARED_SVGS.GroupTabIconComponent,
      tabWidth: 110,
    },
    {
      tabName: 'Dynamic Segments',
      tabIcon: SHARED_SVGS.dynamicSegment,
      tabWidth: 195,
    },
  ];
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const [selectedGroupId, setSelectedGroupId] = useState<string>('');
  const [selectedMember, setSelectedMember] = useState<{
    id: string;
    emojiId: string;
    name: string;
    isAutomatic: boolean;
  }>();
  const [selectedCustomerGroupType, setSelectedCustomerGroupType] =
    useState<CustomerGroupType>('ROUTE');
  const [createGroup, createGroupResponse] = useCreateGroupMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [getAllGroups, allGroupsResponse] = useLazyGetAllGroupsQuery();
  const [createFolder, createFolderRes] = useCreateGroupFolderMutation();
  const [searchSelectCustomerDrawer, setSearchSelectCustomerDrawer] =
    useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [customerFilter] = useLazyGetCustomerFilterQuery();
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [searchAddPageSize, setSearchAddPageSize] = useState(pagination);
  const [searchAddPageNo, setSearchAddPageNo] = useState(1);
  const [addGroupMember, addGroupMemberResponse] = useAddGroupMemberMutation();
  const actionToastData = useAppSelector(getActionToastData);
  const [updateGroup, updateGroupResponse] = useUpdateGroupMutation();
  const [openWorkflowDrawer, setOpenWorkflowDrawer] = useState({
    open: false,
    id: '',
  });

  const [FetchCustomerList, customersListResponse] =
    useLazyGetCustomerListQuery();

  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });

  const workspaceId = useAppSelector(getWorkspaceId);

  const [createGroupDrawerState, setCreateGroupDrawerState] = useState<{
    open: boolean;
    type: CustomerGroupType;
    groupId: string;
    isEdit: boolean;
  }>({
    open: false,
    type: 'ROUTE',
    groupId: '',
    isEdit: true,
  });
  const getSelectedPaths = (data: TreeInput[], parentPath = ''): string[] => {
    const results: string[] = [];

    data.forEach((item) => {
      const currentPath = parentPath
        ? `${parentPath}#${item.value}`
        : item.value;

      if (item.selected && (!item.TreeData || item.TreeData.length === 0)) {
        results.push(currentPath);
      }

      if (item.TreeData && item.TreeData.length > 0) {
        results.push(...getSelectedPaths(item.TreeData, currentPath));
      }
    });

    return results;
  };

  const goToCustomers = () => {
    navigateFunctions.navigateToCustomers();
  };
  const goToSegments = () => {
    return navigateFunctions.navigateToSegments();
  };

  const customerLifeCycleFolders =
    allGroupsResponse?.data
      ?.find((x) => x?.groupType === 'CUSTOMER_LIFE_CYCLE')
      ?.folders?.map((data) => ({
        ...data,
        customerGroupType: 'CUSTOMER_LIFE_CYCLE' as CustomerGroupType,
      })) ?? [];

  const segments =
    allGroupsResponse?.data
      ?.find((x) => x?.groupType === 'SEGMENT')
      ?.folders?.map((data) => ({
        ...data,
        customerGroupType: 'SEGMENT' as CustomerGroupType,
      })) ?? [];
  const routes =
    allGroupsResponse?.data
      ?.find((x) => x?.groupType === 'ROUTE')
      ?.folders?.map((data) => ({
        ...data,
        customerGroupType: 'ROUTE' as CustomerGroupType,
      })) ?? [];

  const flattenSelectedTreeData = (treeData: any, parentId = null) => {
    const selectedItems = [];

    for (const item of treeData) {
      if (item.selected) {
        selectedItems.push({
          ...item,
          parentId,
        });
      }

      // If the item has nested TreeData, recurse into it
      if (item.TreeData) {
        selectedItems.push(...flattenSelectedTreeData(item.TreeData, item.id));
      }
    }

    return selectedItems;
  };

  const selectRoutes =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes] || []
      )) ||
    [];
  const selectDynamicSegments =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadDynamicSegments
        ] || []
      )) ||
    [];

  const selectedSegment =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[TreeInputItemOptions.threadSegments] || []
      )) ||
    [];
  const customerLifecycle =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadCustomerLifeCycleGroups
        ] || []
      )) ||
    [];

  const statusCode: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.customerStatus]?.filter(
      (x) => x.selected
    );
  let isActive;
  let statusArray: boolean[] = [];
  statusCode?.forEach((x) => {
    if (x.value === 'Unlocked') {
      statusArray = [...statusArray, true];
    } else if (x.value === 'Locked') {
      statusArray = [...statusArray, false];
    }
  });

  if (statusArray?.length > 0) {
    const regexPattern = new RegExp('true');
    isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
  }

  const customerCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];

  const mobileNumber =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

  const buildData = async (searchText?: string) => {
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: searchAddPageNo,
      pageSize: searchAddPageSize,
      ...(!_.isUndefined(searchText)
        ? {}
        : !_.isEmpty(searchKey)
        ? { searchKey }
        : {}),
    };

    const selectedCustomers: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
        (x) => x.selected
      );
    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );

    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (customerLifecycle?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerLifeCycleGroups: customerLifecycle,
      };
    }
    if (selectRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        routes: selectRoutes,
      };
    }
    if (selectDynamicSegments?.length > 0) {
      payloadObj = {
        ...payloadObj,
        dynamicSegments: selectDynamicSegments,
      };
    }
    if (selectedSegment?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customer_segment: selectedSegment,
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }

    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }

    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }

    const getOnBoardingStatus = () => {
      const onBoardingStatus: InputItem[] =
        appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[
          ListInputItemOptions.onboardingStatus
        ]?.filter((x) => x.selected);

      const status = onBoardingStatus?.map((x) => {
        if (x.value === 'Not Invited') {
          return 'N';
        } else if (x.value === 'Invited') {
          return 'P';
        } else if (x.value === 'Accepted') {
          return 'A';
        }
        return '';
      });

      return status;
    };

    const onboardingStatus = getOnBoardingStatus();
    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }

    customerFilter({
      sellerWorkspaceId: workspaceId,
    });

    await FetchCustomerList(payloadObj);
  };

  const fetchAllGroups = () => {
    getAllGroups({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes:
        lastPath === 'routes' ? ['ROUTE'] : ['CUSTOMER_LIFE_CYCLE', 'SEGMENT'],
    });
  };

  useEffect(() => {
    if (searchSelectCustomerDrawer) {
      buildData();
    }
  }, [
    searchAddPageNo,
    searchAddPageSize,
    searchSelectCustomerDrawer,
    searchSelectCustomerDrawer
      ? Object.keys(appliedFilters)?.length && appliedFilters
      : null,
  ]);

  useEffect(() => {
    fetchAllGroups();
  }, [createGroupDrawerState]);

  useEffect(() => {
    if (selectedTab === 0) {
      dispatch(updateActionToastDataVisibility(false));
      goToCustomers();
    } else if (selectedTab === 2) {
      dispatch(updateActionToastDataVisibility(false));
      goToSegments();
    }
  }, [selectedTab]);

  const onCreateFolder = (payload: {
    name: string;
    parentId: string;
    type: CustomerGroupType;
  }) => {
    createFolder({
      sellerWorkspaceId: workspaceId,
      body: {
        name: payload?.name,
        parentId: payload?.parentId,
        workspaceId,
        type: payload?.type,
      },
    });
  };

  useEffect(() => {
    if (createFolderRes?.isSuccess) {
      fetchAllGroups();
    }
  }, [createFolderRes]);

  useEffect(() => {
    fetchAllGroups();
    setSelectedCustomerGroupType(
      lastPath === 'routes' ? 'ROUTE' : 'CUSTOMER_LIFE_CYCLE'
    );
  }, []);

  useEffect(() => {
    if (addGroupMemberResponse?.isSuccess) {
      fetchAllGroups();
      setSearchSelectCustomerDrawer(false);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${
            selectedIds?.length > 1
              ? `${selectedIds?.length} Customers`
              : `1 Customer`
          } Assigned`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
      setSelectedIds([]);
    } else if (addGroupMemberResponse?.isError) {
      setSearchSelectCustomerDrawer(false);
      setSelectedIds([]);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to Assign customers`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [addGroupMemberResponse]);

  const folders =
    selectedCustomerGroupType === 'ROUTE'
      ? routes
      : selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'
      ? customerLifeCycleFolders
      : segments;

  const onCreateGroup = (payload: {
    name: string;
    description: string;
    emojiId: string;
    customerGroupType: CustomerGroupType;
    segmentRules?: DynamicSegmentRule[];
    isAutomatic?: boolean;
  }) => {
    createGroup({
      sellerWorkspaceId: workspaceId,
      body: {
        isActive: true,
        isAutomatic: payload?.isAutomatic || false,
        isDefaultLifeCycle: false,
        name: payload.name,
        parentId:
          selectedGroupId && !_.isEmpty(selectedGroupId)
            ? selectedGroupId
            : folders?.[0]?.id,
        description: payload.description,
        emojiId: payload.emojiId,
        customerGroupType: payload.customerGroupType,
        customerGroupRules: payload.segmentRules ?? [],
      },
    });
  };

  const onUpdateGroup = (payload: {
    name: string;
    description: string;
    emojiId: string;
    customerGroupType: CustomerGroupType;
    groupId: string;
    segmentRules?: DynamicSegmentRule[];
    isAutomatic?: boolean;
  }) => {
    updateGroup({
      sellerWorkspaceId: workspaceId,
      groupId: payload?.groupId,
      body: {
        name: payload?.name,
        description: payload?.description,
        isActive: true,
        emojiId: payload?.emojiId,
        isDefaultLifeCycle: false,
        isAutomatic: payload?.isAutomatic ?? false,
        customerGroupType: payload.customerGroupType,
        parentId:
          selectedGroupId && !_.isEmpty(selectedGroupId) ? selectedGroupId : '',
        customerGroupRules:
          payload?.segmentRules?.map((item, index) => ({
            ...(item?.id ? { id: item?.id } : {}),
            segmentId: payload?.groupId,
            metricPeriod: item?.metricPeriod,
            operator: item?.operator,
            metricValue:
              item?.metricValue && !_.isEmpty(item?.metricValue)
                ? item?.metricValue
                : `${item?.valueFrom},${item?.valueTo}`,
            sequence: index + 1,
            groupOperator:
              payload?.segmentRules?.length === index + 1
                ? payload?.segmentRules[index - 1]?.groupOperator
                : item?.groupOperator ?? 'AND',
            metricId: item?.metricId,
          })) ?? [],
      },
    });
  };

  const checkboxData = {
    checkboxIcon: (() => {
      if (!selectedIds?.length) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      const currentPageIds =
        customersListResponse?.data?.customers
          ?.filter(
            (x) =>
              !(x?.isActive === 0) &&
              !(
                selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                x?.customerLifeCycleGroups?.length > 0
              )
          )
          ?.map((item) => item.id) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        selectedIds?.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds =
        customersListResponse?.data?.customers
          ?.filter(
            (x) =>
              !(x?.isActive === 0) &&
              !(
                selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                x?.customerLifeCycleGroups?.length > 0
              )
          )
          ?.map((item) => item.id) || [];
      if (currentPageIds?.every((id) => selectedIds?.includes(id))) {
        const newSelectedIds = selectedIds?.filter(
          (id) => !currentPageIds?.includes(id)
        );
        setSelectedIds(newSelectedIds);
      } else {
        const newSelectedIds = [...(selectedIds ?? []), ...currentPageIds];

        setSelectedIds(newSelectedIds);
      }
    },
  };
  const columns = useReactTableCell(
    searchAddCustomersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const onSearchSelectEnter = () => {
    buildData();
  };

  const onAddGroupMember = (payload: { customerIds: string[] }) => {
    addGroupMember({
      sellerWorkspaceId: workspaceId,
      groupId: selectedMember?.id,
      body: {
        customerIds: payload?.customerIds,
      },
    });
  };

  const searchAddCustomers = () => {
    onAddGroupMember({
      customerIds: selectedIds,
    });
  };

  const handleSearchSelectCancelSearch = () => {
    buildData('');
  };

  useEffect(() => {
    if (createGroupResponse?.isSuccess) {
      setCreateGroupDrawerState({
        open: false,
        type: 'ROUTE',
        groupId: '',
        isEdit: true,
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${
            selectedCustomerGroupType === 'ROUTE'
              ? 'Route'
              : selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'
              ? 'Group'
              : 'Segment'
          } created successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (createGroupResponse?.isError) {
      setCreateGroupDrawerState({
        open: false,
        type: 'ROUTE',
        groupId: '',
        isEdit: true,
      });

      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to Create ${
            selectedCustomerGroupType === 'ROUTE'
              ? 'Route'
              : selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'
              ? 'Group'
              : 'Segment'
          }`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    }
  }, [createGroupResponse]);

  useEffect(() => {
    if (updateGroupResponse?.isSuccess) {
      setCreateGroupDrawerState({
        open: false,
        type: 'ROUTE',
        groupId: '',
        isEdit: true,
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${
            updateGroupResponse?.data?.customerGroupType === 'ROUTE'
              ? 'Route'
              : updateGroupResponse?.data?.customerGroupType ===
                'CUSTOMER_LIFE_CYCLE'
              ? 'Group'
              : 'Segment'
          } updated successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateGroupResponse?.isError) {
      setCreateGroupDrawerState({
        open: false,
        type: 'ROUTE',
        groupId: '',
        isEdit: true,
      });

      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to update ${
            updateGroupResponse?.data?.customerGroupType === 'ROUTE'
              ? 'Route'
              : updateGroupResponse?.data?.customerGroupType ===
                'CUSTOMER_LIFE_CYCLE'
              ? 'Group'
              : 'Segment'
          }`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    }
  }, [updateGroupResponse]);

  const foldersData = {
    data: [...customerLifeCycleFolders, ...segments, ...routes],
    isLoading: allGroupsResponse?.isLoading,
    isError: allGroupsResponse?.isError,
  };

  return {
    tabs,
    selectedTab,
    setSelectedTab,
    createGroupDrawerState,
    setCreateGroupDrawerState,
    selectedGroupId,
    setSelectedGroupId,
    selectedCustomerGroupType,
    setSelectedCustomerGroupType,
    onCreateGroup,
    onUpdateGroup,
    createGroupResponse,
    folders: folders,
    foldersData,
    onCreateFolder,
    selectedMember,
    setSelectedMember,
    searchSelectCustomerDrawer,
    setSearchSelectCustomerDrawer,
    customersListResponse,
    selectedIds,
    setSelectedIds,
    columns,
    searchAddPageNo,
    searchAddPageSize,
    setSearchAddPageSize,
    setSearchAddPageNo,
    searchAddCustomers,
    onSearchSelectEnter,
    handleSearchSelectCancelSearch,
    onAddGroupMember,
    addGroupMemberResponse,
    warningModal,
    setWarningModal,
    actionToastData,
    fetchAllGroups,
    lastPath,
    openWorkflowDrawer,
    setOpenWorkflowDrawer,
  };
};
