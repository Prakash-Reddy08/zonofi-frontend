import { useEffect, useMemo, useState } from 'react';
import { usePagination } from '../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import {
  dispatch,
  ErrorVariants,
  getAssignedMembers,
  getSearchKey,
  getWorkspaceId,
  showToast,
  TeamMember,
  updateAlreadyAssignedMembers,
  UpdateConversationAssigneeType,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useRemoveAssigneeMutation,
  UserType,
  useUpdateAssigneeMutation,
} from '@zonofi/seller-rtk-store';

interface UseAssignTeamMembersProps {
  conversationId: string;
  onClose?: () => void;
}

export const useAssignTeamMembers = ({
  conversationId,
  onClose,
}: UseAssignTeamMembersProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const alreadyAssignedMembers = useAppSelector(getAssignedMembers);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [updateAssigneeApi, updateAssigneeApiResponse] =
    useUpdateAssigneeMutation();
  const [removeAssigneeApi, removeAssigneeApiResponse] =
    useRemoveAssigneeMutation();

  const [assignTeamMembersData, setAssignTeamMembersData] = useState<
    TeamMember[]
  >([]);
  const [loadingMemberId, setLoadingMemberId] = useState<string | null>(null);

  /** Fetch Team Members */
  useEffect(() => {
    if (conversationId) {
      fetchTeamMembers({
        sellerWorkspaceId: workspaceId,
        page: pageNo,
        pageSize: 20,
        includeInactive: true,
        includePendingInvites: true,
        includeTeamCustomersMapping: false,
        userType: [UserType.CFA, UserType.MEMBER_S, UserType.OWNER],
        ...(searchKey ? { searchKey } : {}),
      });
    }
  }, [conversationId, searchKey, pageNo]);

  useEffect(() => {
    if (
      !config.loading &&
      fetchTeamMembersResponse.isSuccess &&
      fetchTeamMembersResponse.data?.data
    ) {
      const teamMembers = fetchTeamMembersResponse.data.data;
      setAssignTeamMembersData((prev) => {
        const merged = pageNo === 1 ? teamMembers : [...prev, ...teamMembers];
        return uniqBy(merged, 'id');
      });
    }
  }, [fetchTeamMembersResponse, pageNo, config]);

  /** Assigned & Suggested member */
  const { assignedMembers, suggestedMembers } = useMemo(() => {
    const assigned: TeamMember[] = [];
    const suggested: TeamMember[] = [];

    assignTeamMembersData.forEach((member) => {
      if (alreadyAssignedMembers.some((a) => a.teamMemberId === member.id)) {
        assigned.push(member);
      } else {
        suggested.push(member);
      }
    });
    return { assignedMembers: assigned, suggestedMembers: suggested };
  }, [assignTeamMembersData, alreadyAssignedMembers]);

  useEffect(() => {
    paginate(
      fetchTeamMembersResponse,
      fetchTeamMembersResponse?.data?.data,
      () => {}
    );
  }, [fetchTeamMembersResponse]);

  const handleEndReached = () => {
    if (
      !isEmpty(fetchTeamMembersResponse?.data?.data) &&
      !config.paginatedLoading
    ) {
      nextPage();
    }
  };

  const handleClose = () => {
    resetPageNo();
    setAssignTeamMembersData([]);
    dispatch(updateAlreadyAssignedMembers([]));
    setLoadingMemberId(null);
    onClose?.();
  };

  useEffect(() => {
    resetPageNo();
    setAssignTeamMembersData([]);
  }, [searchKey]);

  /** Assign member */
  const onTeamMemberPress = (item: TeamMember) => {
    setLoadingMemberId(item.id);
    updateAssigneeApi({
      conversationId,
      workspaceId,
      teamMemberId: item?.id,
      type: UpdateConversationAssigneeType.ASSIGN,
    });
  };

  useEffect(() => {
    if (
      updateAssigneeApiResponse.isSuccess &&
      updateAssigneeApiResponse.data?.data
    ) {
      dispatch(updateCurrentConversation(updateAssigneeApiResponse.data?.data));
      handleClose();
      setTimeout(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: updateAssigneeApiResponse.data?.message,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }, 100);
    }
    if (updateAssigneeApiResponse.isError) {
      setLoadingMemberId(null);
    }
  }, [updateAssigneeApiResponse]);

  /** Remove member */
  const onRemovePress = (item: TeamMember) => {
    setLoadingMemberId(item.id);
    removeAssigneeApi({
      conversationId,
      workspaceId,
      teamMemberId: item?.id,
    });
  };

  useEffect(() => {
    if (
      removeAssigneeApiResponse.isSuccess &&
      removeAssigneeApiResponse.data?.data
    ) {
      dispatch(updateCurrentConversation(removeAssigneeApiResponse.data?.data));
      handleClose();
      setTimeout(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: removeAssigneeApiResponse.data?.message,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }, 100);
    }
    if (removeAssigneeApiResponse.isError) {
      setLoadingMemberId(null);
    }
  }, [removeAssigneeApiResponse]);

  return {
    assignedMembers,
    suggestedMembers,
    loadingMemberId,
    handleEndReached,
    handleClose,
    onTeamMemberPress,
    onRemovePress,
    isLoading: pageNo === 1 && config.loading,
    pageLoading: config.paginatedLoading,
  };
};
