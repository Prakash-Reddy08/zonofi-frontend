import { useEffect, useState } from 'react';
import { GroupDetails } from '../components';
import {
  getWorkspaceId,
  GroupSubTypeEnum,
  GroupTypeEnum,
  useAppSelector,
  useCreateGroupThreadMutation,
} from '@zonofi/seller-rtk-store';

const groupDetailsInitialState = {
  groupName: '',
  channelType: null,
  description: '',
};

interface useCreateGroupThreadDrawerProps {
  drawerOpen: boolean;
  groupCustomers: any[];
  groupTeamMembers: any[];
  onClose: () => void;
  setGroupCreationToast: (val: { display: boolean; message: string }) => void;
  resetDrawerState: boolean;
}

export const useCreateGroupThreadDrawer = ({
  drawerOpen,
  groupCustomers,
  groupTeamMembers,
  onClose,
  setGroupCreationToast,
  resetDrawerState,
}: useCreateGroupThreadDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [groupDetails, setGroupDetails] = useState<GroupDetails>(
    groupDetailsInitialState
  );
  const [createGroupReq, createGroupRes] = useCreateGroupThreadMutation();

  const onUpdateValue = <K extends keyof GroupDetails>(
    key: K,
    value: GroupDetails[K]
  ) => {
    setGroupDetails((prev) => ({ ...prev, [key]: value }));
  };

  const onCreateGroupClick = () => {
    createGroupReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        channelName: groupDetails.groupName,
        channelType: groupDetails.channelType || GroupTypeEnum.WAGR,
        ...(groupDetails.channelSubType && {
          channelSubType: groupDetails.channelSubType,
        }),
        description: groupDetails.description,
        groupMembers: {
          members: [
            ...groupTeamMembers?.map((teamMember) => ({
              role: teamMember?.teamMemberRole?.[0]?.title,
              displayName: teamMember?.name,
              teamMemberId: teamMember?.id,
              mobile: teamMember?.mobile,
            })),
            ...groupCustomers?.map((customer) => ({
              role: 'Customer',
              customerId: customer?.id,
              displayName: customer?.displayName,
              mobile: customer?.mobile,
            })),
          ],
        },
      },
    });
  };

  useEffect(() => {
    if (!drawerOpen) {
      setGroupDetails(groupDetailsInitialState);
    }
  }, [drawerOpen]);

  useEffect(() => {
    if (createGroupRes.isSuccess) {
      setGroupCreationToast({
        display: true,
        message: 'Group created successfully',
      });
      onClose();
    }
  }, [createGroupRes]);

  useEffect(() => {
    if (resetDrawerState) {
      setGroupDetails(groupDetailsInitialState);
    }
  }, [resetDrawerState]);

  return {
    groupDetails,
    isLoading: createGroupRes?.isLoading,
    onCreateGroupClick,
    onUpdateValue,
  };
};
