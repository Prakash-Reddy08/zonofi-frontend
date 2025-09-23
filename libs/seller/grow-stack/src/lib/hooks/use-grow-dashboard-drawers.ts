import {
  CustomerFunnelResponse,
  CustomerGroupType,
  DynamicSegmentRule,
  getWorkspaceId,
  useAppSelector,
  useCreateGroupFolderMutation,
  useCreateGroupMutation,
  useDeleteGroupMutation,
  useLazyGetAllGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
  useUpdateGroupMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { KebabMenuCampaignProps, KebabMenuProps } from '@zonofi/zo-components';
import _ from 'lodash';
import { triggerToastMessage } from '../utils/toast-utils';

export interface CreateGroupDrawerState {
  open: boolean;
  type: CustomerGroupType;
  groupId: string;
  isEdit: boolean;
}
interface UseGrowDashboardDrawersProps {
  funnelId: string;
  funnelsData?: CustomerFunnelResponse['data']['funnels'];
  fetchGroups?: () => void;
  addNewGroupAPIResponse?: any;
}
export interface CustomerGroupKebabMenuOptions {
  text: string;
  onClick?: () => void;
  icon: string;
  fontColor?: string;
  children?: {
    text: string;
    subText: string;
    onClick: () => void;
  }[];
}
export type GetCustomerGroupKebabMenuOptions = (
  groupId: string
) => CustomerGroupKebabMenuOptions[];
export const useGrowDashboardDrawers = ({
  funnelId,
  funnelsData,
  fetchGroups,
  addNewGroupAPIResponse,
}: UseGrowDashboardDrawersProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getAllGroups, allGroupsResponse] = useLazyGetAllGroupsQuery();
  const [createFolder, createFolderRes] = useCreateGroupFolderMutation();
  const [createGroup, createGroupResponse] = useCreateGroupMutation();
  const [updateGroup, updateGroupResponse] = useUpdateGroupMutation();
  const [removeGroup, removeGroupRes] = useUpdateCustomerFunnelGroupMutation();
  const [moveGroupToDifferentFunnelAPI, moveGroupToDifferentFunnelAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();

  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    variant: '',
  });
  const [workFlowDrawerData, setWorkFlowDrawerData] = useState<{
    open: boolean;
    id: string;
  }>({
    open: false,
    id: '',
  });
  const [addGroupDrawerData, setAddGroupDrawerData] = useState<{
    open: boolean;
    id: string;
  }>({
    open: false,
    id: '',
  });
  const [selectedParentFolderId, setSelectedParentFolderId] =
    useState<string>('');
  const [createGroupDrawerState, setCreateGroupDrawerState] = useState<{
    open: boolean;
    type: CustomerGroupType;
    groupId: string;
    isEdit: boolean;
  }>({
    open: false,
    type: 'CUSTOMER_LIFE_CYCLE',
    groupId: '',
    isEdit: true,
  });
  const folders = useMemo(() => {
    return allGroupsResponse?.data?.[0]?.folders ?? [];
  }, [allGroupsResponse]);
  const currentFunnelData = useMemo(() => {
    return funnelsData?.find((funnel) => funnel.id === funnelId);
  }, [funnelsData, funnelId]);
  const getKebabMenuOptions: GetCustomerGroupKebabMenuOptions = (
    groupId: string
  ): CustomerGroupKebabMenuOptions[] => {
    return [
      {
        text: 'View Group Details',
        onClick: () => {
          setCreateGroupDrawerState({
            open: true,
            type: 'CUSTOMER_LIFE_CYCLE',
            groupId: groupId,
            isEdit: false,
          });
        },
        icon: SHARED_SVGS.ViewEye,
      },
      {
        text: 'Edit Group',
        onClick: () => {
          setCreateGroupDrawerState({
            open: true,
            type: 'CUSTOMER_LIFE_CYCLE',
            groupId: groupId,
            isEdit: true,
          });
        },
        icon: SHARED_SVGS.EditIconBlack,
      },
      {
        text: 'Edit Workflow',
        onClick: () => {
          setWorkFlowDrawerData({
            open: true,
            id: groupId,
          });
        },
        icon: SHARED_SVGS.WorkFlow,
      },
      {
        text: `Move To`,
        children:
          funnelsData
            ?.filter(
              (funnel) =>
                funnel.type !== 'conversation' && funnel.id !== funnelId
            )
            ?.map((funnel) => ({
              text: funnel.name,
              subText: `${funnel.group_count} groups`,
              onClick: () => {
                console.log('moved to different funnel');
                onMoveGroupToDifferentFunnel(groupId, funnel.id);
              },
            })) || [],
        icon: SHARED_SVGS.Move,
      },
      {
        text: 'Remove Group',
        onClick: () => {
          onDeleteGroup(groupId);
        },
        fontColor: '#DD360C',
        icon: SHARED_SVGS.RemoveMinusRedIcon,
      },
    ];
  };
  const onMoveGroupToDifferentFunnel = (
    groupId: string,
    toFunnelId: string
  ) => {
    moveGroupToDifferentFunnelAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        action: 'move_group',
        data: {
          groupId: groupId,
          fromFunnelId: funnelId,
          toFunnelId,
        },
      },
    });
  };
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
  const onDeleteGroup = (groupId: string) => {
    setWarningModal({
      open: true,
      heading: `Remove Group from ${currentFunnelData?.name}`,
      description: 'Are you sure you want to remove this group?',
      onClick: () => {
        removeGroup({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            action: 'remove_group',
            data: {
              funnelId: funnelId,
              groupId: groupId,
            },
          },
        });
      },
      variant: 'delete',
    });
    // setToastType('deleteGroup');
  };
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
          selectedParentFolderId && !_.isEmpty(selectedParentFolderId)
            ? selectedParentFolderId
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
        isDefaultLifeCycle: false,
        isAutomatic: payload?.isAutomatic ?? false,
        customerGroupType: payload.customerGroupType,
        emojiId: payload.emojiId,
        parentId:
          selectedParentFolderId && !_.isEmpty(selectedParentFolderId)
            ? selectedParentFolderId
            : '',
        customerGroupRules:
          payload?.segmentRules?.map((item) => ({
            ...(item?.id ? { id: item?.id } : {}),
            segmentId: payload?.groupId,
            metricPeriod: item?.metricPeriod,
            operator: item?.operator,
            metricValue:
              item?.metricValue && !_.isEmpty(item?.metricValue)
                ? item?.metricValue
                : `${item?.valueFrom},${item?.valueTo}`,
            sequence: item?.sequence,
            groupOperator: item?.groupOperator ?? 'AND',
            metricId: item?.metricId,
          })) ?? [],
      },
    });
  };
  const onCreateNewGroup = () => {
    setAddGroupDrawerData((prev) => ({
      open: false,
      id: prev.id,
    }));
    setCreateGroupDrawerState({
      open: true,
      type: 'CUSTOMER_LIFE_CYCLE',
      groupId: '',
      isEdit: true,
    });
  };
  useEffect(() => {
    if (createGroupDrawerState?.open || workFlowDrawerData?.open) {
      getAllGroups({
        sellerWorkspaceId: workspaceId,
        customerGroupTypes: ['CUSTOMER_LIFE_CYCLE'],
      });
    }
  }, [createGroupDrawerState, workFlowDrawerData]);

  useEffect(() => {
    setSelectedParentFolderId(folders?.[0]?.id || '');
  }, [folders]);
  useEffect(() => {
    if (moveGroupToDifferentFunnelAPIResponse.isSuccess) {
      triggerToastMessage({
        message: 'Group moved successfully',
        type: 'success',
      });
      fetchGroups?.();
    } else if (moveGroupToDifferentFunnelAPIResponse.isError) {
      triggerToastMessage({
        message: 'Failed to move group',
        type: 'error',
      });
    }
  }, [moveGroupToDifferentFunnelAPIResponse]);
  useEffect(() => {
    if (updateGroupResponse.isSuccess) {
      triggerToastMessage({
        message: 'Group Updated successfully',
        type: 'success',
      });
      setCreateGroupDrawerState({
        open: false,
        type: 'CUSTOMER_LIFE_CYCLE',
        groupId: '',
        isEdit: false,
      });
      fetchGroups?.();
    } else if (updateGroupResponse.isError) {
      triggerToastMessage({
        message: 'Failed to update group',
        type: 'error',
      });
    }
  }, [updateGroupResponse]);
  useEffect(() => {
    if (removeGroupRes.isSuccess) {
      triggerToastMessage({
        message: 'Group Removed successfully',
        type: 'success',
      });
      fetchGroups?.();
    } else if (removeGroupRes.isError) {
      triggerToastMessage({
        message: 'Failed to remove group',
        type: 'error',
      });
    }
  }, [removeGroupRes]);

  useEffect(() => {
    if (addNewGroupAPIResponse?.isSuccess) {
      setAddGroupDrawerData({ open: false, id: '' });
      fetchGroups?.();
    }
  }, [addNewGroupAPIResponse]);
  useEffect(() => {
    if (createGroupResponse.isSuccess) {
      triggerToastMessage({
        message: `Group Created successfully`,
        type: 'success',
      });
      setAddGroupDrawerData((prev) => ({
        open: true,
        id: prev.id,
      }));
      setCreateGroupDrawerState({
        open: false,
        groupId: '',
        type: 'CUSTOMER_LIFE_CYCLE',
        isEdit: false,
      });
      getAllGroups({
        sellerWorkspaceId: workspaceId,
        customerGroupTypes: ['CUSTOMER_LIFE_CYCLE'],
      });
    }
  }, [createGroupResponse]);
  return {
    createGroupDrawerState,
    setCreateGroupDrawerState,
    folders,
    selectedParentFolderId,
    setSelectedParentFolderId,
    onCreateFolder,
    onCreateGroup,
    onUpdateGroup,
    workFlowDrawerData,
    setWorkFlowDrawerData,
    getKebabMenuOptions,
    setWarningModal,
    warningModal,
    addGroupDrawerData,
    setAddGroupDrawerData,
    onCreateNewGroup,
    currentFunnelData,
    allGroupsResponse,
  };
};
