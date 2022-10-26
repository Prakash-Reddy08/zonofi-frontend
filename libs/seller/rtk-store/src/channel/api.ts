import { Api } from '../api';
import { channelModel, channelMember, channelAccessType } from './model';
// TODO: Akshay all any needs to be remved
export const channelApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createChannel: builder.mutation<any, channelModel>({
      query(channelModel: channelModel) {
        return {
          url: 'channel',
          method: 'POST',
          body: channelModel,
        };
      },
    }),
    createCustomerChannel: builder.mutation<any, channelModel>({
      query(channelModel: channelModel) {
        return {
          url: 'channels/customerchannel',
          method: 'POST',
          body: channelModel,
        };
      },
    }),
    editChannel: builder.mutation<any, channelModel>({
      query(channelModel: channelModel) {
        return {
          url: 'channel',
          method: 'POST',
          body: channelModel,
        };
      },
    }),
    getChannelMembers: builder.mutation<any, channelModel>({
      query(channelModel: channelModel) {
        return {
          url: `channel/${channelModel.id}`,
          method: 'GET',
        };
      },
    }),
    addChannelMembers: builder.mutation<any, channelModel>({
      query(channelModel: channelModel) {
        return {
          url: 'channel/addMember',
          method: 'POST',
          body: channelModel,
        };
      },
    }),
    removeChannelMember: builder.mutation<any, channelMember>({
      query(channelMember: channelMember) {
        return {
          url: `channelmember/remove/${channelMember.userId}?channelId=${channelMember.channelId}`,
          method: 'DELETE',
        };
      },
    }),
    makeMemberAsAdmin: builder.mutation<any, channelMember>({
      query(channelMember: channelMember) {
        return {
          url: 'channelmember/role',
          method: 'POST',
          body: channelMember,
        };
      },
    }),
    changeChannelAccessType: builder.mutation<any, channelAccessType>({
      query(channelAccessType: channelAccessType) {
        return {
          url: `channels/access/${channelAccessType.channelId}/${channelAccessType.accessType}`,
          method: 'POST',
        };
      },
    }),
    leaveChannel: builder.mutation<any, channelMember>({
      query(channelMember: channelMember) {
        return {
          url: `channels/member/leaveChannel/${channelMember.channelId}/${channelMember.userId}`,
          method: 'POST',
        };
      },
    }),
  }),
});

export const {
  useCreateChannelMutation,
  useCreateCustomerChannelMutation,
  useEditChannelMutation,
  useGetChannelMembersMutation,
  useAddChannelMembersMutation,
  useRemoveChannelMemberMutation,
  useMakeMemberAsAdminMutation,
  useChangeChannelAccessTypeMutation,
  useLeaveChannelMutation,
} = channelApi;
