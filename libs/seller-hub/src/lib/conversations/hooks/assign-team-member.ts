import { useMemo, useCallback, useEffect } from 'react';
import {
  ConversationAssignee,
  ConversationData,
  dispatch,
  ErrorVariants,
  getSearchKey,
  getSellerWorkspaceId,
  showToast,
  UpdateConversationAssigneeType,
  useAppSelector,
  useLazyGetTeamSearchQuery,
  useRemoveAssigneeMutation,
  UserType,
  useUpdateAssigneeMutation,
} from '@zonofi/zono-money-store';

interface AssignTeamMembersPayload {
  assigned: ConversationAssignee[];
  open: boolean;
  updateConversations: (item: ConversationData) => void;
}

export const useAssignTeamMember = ({
  assigned,
  open,
  updateConversations,
}: AssignTeamMembersPayload) => {
  const [fetchTeamMembers, teamMembersResponse] = useLazyGetTeamSearchQuery();
  const workspaceId = useAppSelector(getSellerWorkspaceId);
  const [updateAssignee, updateAssigneeResponse] = useUpdateAssigneeMutation();
  const [removeAssignee, removeAssigneeResponse] = useRemoveAssigneeMutation();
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
      type: UpdateConversationAssigneeType.ASSIGN,
    })?.then(() => {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Assigned team member successfully',
          type: ErrorVariants.SUCCESS,
          responseStatus: 'success',
        })
      );
    });
  };

  const onRemoveAssignee = ({
    teamMemberId,
    conversationId,
  }: {
    teamMemberId: string;
    conversationId: string;
  }) => {
    removeAssignee({
      conversationId,
      sellerWorkspaceId: workspaceId,
      teamMemberId,
    })?.then(() => {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Assigned team member removed successfully',
          type: ErrorVariants.SUCCESS,
          responseStatus: 'success',
        })
      );
    });
  };

  useEffect(() => {
    if (
      (updateAssigneeResponse.isSuccess && updateAssigneeResponse.data?.data) ||
      (removeAssigneeResponse.isSuccess && removeAssigneeResponse.data?.data)
    ) {
      const updatedConversation =
        updateAssigneeResponse.data?.data ?? removeAssigneeResponse.data?.data;
      if (updatedConversation) updateConversations(updatedConversation);
      updateAssigneeResponse.reset();
      removeAssigneeResponse.reset();
    }
  }, [updateAssigneeResponse, removeAssigneeResponse]);

  return {
    teamMemberData,
    onUpdateAssignee,
    onRemoveAssignee,
  };
};
