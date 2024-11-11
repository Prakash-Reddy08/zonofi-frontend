import {
  useAddChannelMemberMutation,
  useChangeChannelMemberRoleMutation,
  useLazyGetChannelDetailsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCommonThreadsQuery,
  useLazyGetInvoiceListQuery,
  useLazyTeamsSearchQuery,
  useLeaveChannelMutation,
  useListOrdersMutation,
  useRemoveChannelMemberMutation,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';

export const useThreadApiCalls = () => {
  const [getChannelDetails, getChannelDetailsResponse] =
    useLazyGetChannelDetailsQuery();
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
  const [updateIssueRoleToMember, updateIssueRoleToMemberResponse] =
    useAddChannelMemberMutation();
  const [getCommonThreadsApi] = useLazyGetCommonThreadsQuery();
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const [fetchOrders, fetchOrdersResponse] = useListOrdersMutation();
  const [fetchAddTeamMember] = useLazyTeamsSearchQuery();
  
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
    fetchInvoice,
    fetchInvoiceResponse,
    fetchOrders,
    fetchOrdersResponse,
    updateIssueRoleToMember,
    updateIssueRoleToMemberResponse,
    fetchAddTeamMember
  };
};
