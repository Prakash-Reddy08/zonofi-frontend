import {
  useAddChannelMemberMutation,
  useChangeChannelMemberRoleMutation,
  useLazyGetChannelDetailsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCommonThreadsQuery,
  useLeaveChannelMutation,
  useRemoveChannelMemberMutation,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';

export const useThreadApiCalls = () => {
  const [getChannelDetails, getChannelDetailsResponse] = useLazyGetChannelDetailsQuery();
  const [leaveChannel, leaveChannelResponse] = useLeaveChannelMutation();
  const [removeChannelMember, removeChannelMemberResponse] =
    useRemoveChannelMemberMutation();
  const [changeMemberCustomerRole, changeMemberCustomerRoleResponse] =
    useChangeChannelMemberRoleMutation();
  const [archiveChannelThread, archiveChannelThreadResponse] =
    useUpdateThreadStateMutation();
  const [fetchChannelMembers] = useLazyGetChannelMembersSentInviteQuery();
  const [addChannelMembers, addChannelMembersResponse] =
    useAddChannelMemberMutation();
  const [getCommonThreadsApi] = useLazyGetCommonThreadsQuery();

  return {
    getChannelDetails,
    getChannelDetailsResponse,
    leaveChannel,
    leaveChannelResponse,
    removeChannelMember,
    removeChannelMemberResponse,
    changeMemberCustomerRole,
    changeMemberCustomerRoleResponse,
    archiveChannelThread,
    archiveChannelThreadResponse,
    fetchChannelMembers,
    addChannelMembers,
    addChannelMembersResponse,
    getCommonThreadsApi,
  };
};
