import { useMemo, useCallback, useEffect, useState } from 'react';
import {
  ConversationData,
  getSearchKey,
  getWorkspaceId,
  UpdateConversationAssigneeType,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useRemoveAssigneeMutation,
  UserTypeZoGrow,
  useUpdateAssigneeMutation,
} from '@zonofi/seller-rtk-store';
import { ToastMessageProps } from '@zonofi/zo-components/toast/zo-toast';
import { ConversationModalState } from '../types';

interface AssignTeamMembersPayload {
  updateConversations: (item: ConversationData) => void;
  setToast?: React.Dispatch<React.SetStateAction<ToastMessageProps>>;
  modalState?: ConversationModalState;
  setLoading?: (val: boolean) => void;
}

export const useAssignTeamMember = ({
  updateConversations,
  modalState = {} as ConversationModalState,
  setToast = () => {},
  setLoading = () => {},
}: AssignTeamMembersPayload) => {
  const { conversation, open } = modalState;

  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [updateAssignee, updateAssigneeResponse] = useUpdateAssigneeMutation();
  const [removeAssignee, removeAssigneeResponse] = useRemoveAssigneeMutation();

  const [selectedTeamMember, setSelectedTeamMember] = useState<{
    id: string;
    title: string;
  }>({ id: '', title: '' });
  const [selectedTeamMemberType, setSelectedTeamMemberType] = useState<{
    id: string;
    type: UpdateConversationAssigneeType;
  }>();

  const onUpdateAssignee = ({
    teamMemberId,
    conversationId,
    teamMemberName,
    status = 'add',
    exec = () => {},
    type = undefined,
  }: {
    teamMemberId: string;
    conversationId: string;
    teamMemberName: string;
    status?: 'add' | 'remove';
    exec?: () => void;
    type?: UpdateConversationAssigneeType;
  }) => {
    setLoading(true);
    if (status === 'add')
      updateAssignee({
        conversationId,
        workspaceId,
        teamMemberId,
        ...(type && { type: type }),
      })?.then((res) => {
        setLoading(false);
        setToast((prev) => ({
          ...prev,
          toastMessage: `${teamMemberName} has been assgined as a team member successfully`,
          displayToast: true,
          type: 'success',
        }));
      });
    else
      removeAssignee({
        conversationId,
        workspaceId,
        teamMemberId,
      })?.then((res) => {
        setLoading(false);
        exec?.();
        setToast((prev) => ({
          ...prev,
          toastMessage: `${teamMemberName} has been removed from team member successfully`,
          displayToast: true,
          type: 'success',
        }));
      });
  };

  const assignedTeamMembers = useMemo(() => {
    return conversation?.metadata?.assignedTo ?? [];
  }, [conversation?.metadata?.assignedTo]);

  const assigned = useMemo(() => {
    return assignedTeamMembers?.map(({ teamMemberId }) => teamMemberId) ?? [];
  }, [assignedTeamMembers]);

  const teamMemberData = useMemo(
    () =>
      teamMembersResponse.data?.data.filter((x) => !assigned.includes(x.id)) ??
      [],
    [teamMembersResponse.data, assigned]
  );

  const getTeamMembers = useCallback(() => {
    fetchTeamMembers({
      sellerWorkspaceId: workspaceId,
      page: 1,
      pageSize: 50,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: false,
      userType: [
        UserTypeZoGrow.CFA,
        UserTypeZoGrow.MEMBER,
        UserTypeZoGrow.OWNER,
      ],
      searchKey,
    });
  }, [searchKey, workspaceId]);

  useEffect(() => {
    if (open) getTeamMembers();
  }, [open, searchKey, workspaceId]);

  // useEffect(() => {
  //   if (teamMemberData && teamMemberData?.length > 0) {
  //     setSelectedTeamMember({
  //       id: teamMemberData?.[0]?.id,
  //       title: teamMemberData?.[0]?.name,
  //     });
  //     console.log('teamMemberData : ', teamMemberData);
  //   }
  // }, [teamMemberData]);

  useEffect(() => {
    if (updateAssigneeResponse.isSuccess && updateAssigneeResponse.data?.data) {
      updateConversations(updateAssigneeResponse.data?.data);
    }
  }, [updateAssigneeResponse]);

  useEffect(() => {
    if (removeAssigneeResponse.isSuccess && removeAssigneeResponse.data?.data) {
      updateConversations(removeAssigneeResponse.data?.data);
    }
  }, [removeAssigneeResponse]);

  return {
    teamMemberData,
    onUpdateAssignee,
    assignedTeamMembers,
    selectedTeamMember,
    setSelectedTeamMember,
    selectedTeamMemberType,
    setSelectedTeamMemberType,
  };
};
