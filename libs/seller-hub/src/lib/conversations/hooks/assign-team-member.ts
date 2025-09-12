import { useMemo, useCallback, useEffect, useState } from 'react';
import {
  ConversationAssignee,
  ConversationData,
  getSearchKey,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetTeamSearchQuery,
  UserType,
  useUpdateAssigneeMutation,
} from '@zonofi/zono-money-store';
import { ToastMessageProps } from '@zonofi/zo-components/toast/zo-toast';

interface AssignTeamMembersPayload {
  assigned: ConversationAssignee[];
  open: boolean;
  updateConversations: (item: ConversationData) => void;
  toast?: ToastMessageProps;
  setToast?: React.Dispatch<React.SetStateAction<ToastMessageProps>>;
}

export const useAssignTeamMember = ({
  assigned,
  open,
  updateConversations,
  toast = {} as ToastMessageProps,
  setToast = () => {},
}: AssignTeamMembersPayload) => {
  const [fetchTeamMembers, teamMembersResponse] = useLazyGetTeamSearchQuery();
  const workspaceId = useAppSelector(getSellerWorkspaceId);
  const [updateAssignee, updateAssigneeResponse] = useUpdateAssigneeMutation();
  const searchKey = useAppSelector(getSearchKey);

  const assignedTeamMembers = useMemo(
    () => assigned.map(({ teamMemberId }) => teamMemberId),
    [assigned]
  );

  const getTeamMembers = useCallback(() => {
    fetchTeamMembers({
      sellerWorkspaceId: workspaceId,
      page: 1,
      pageSize: 50,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: false,
      userType: [UserType.CFA, UserType.MEMBER, UserType.OWNER],
      searchKey,
    });
  }, [searchKey, workspaceId]);

  useEffect(() => {
    if (open) getTeamMembers();
  }, [open, searchKey, workspaceId]);

  const teamMemberData = useMemo(
    () =>
      teamMembersResponse.data?.data.filter(
        (x) => !assignedTeamMembers.includes(x.id)
      ) ?? [],
    [teamMembersResponse.data, assignedTeamMembers]
  );

  const onUpdateAssignee = ({
    teamMemberId,
    conversationId,
  }: {
    teamMemberId: string;
    conversationId: string;
  }) => {
    updateAssignee({
      conversationId,
      sellerWorkspaceId: workspaceId,
      teamMemberId,
    })?.then(() => {
      setToast((prev) => ({
        ...prev,
        toastMessage: 'Assigned team member successfully',
        displayToast: true,
        type: 'success',
      }));
    });
  };

  useEffect(() => {
    if (updateAssigneeResponse.isSuccess && updateAssigneeResponse.data?.data) {
      updateConversations(updateAssigneeResponse.data?.data);
    }
  }, [updateAssigneeResponse]);

  return {
    teamMemberData,
    onUpdateAssignee,
    toast,
  };
};
