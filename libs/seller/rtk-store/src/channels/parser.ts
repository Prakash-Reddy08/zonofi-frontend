import { ChannelAccessType } from '@zonofi/shared';
import _ from 'lodash';
import {
  AddChannelMembersResponse,
  Channel,
  CreateChannelResponse,
  CreateCustomerChannel,
  EditChannel,
} from './model';
import { getChannelById } from './Selectors';

export const channelParser = (channel: Channel, existingChannel?: Channel) => {
  return initializeChannel(channel, existingChannel);
};

export const initializeChannel = (channel: Channel, oldChannel?: Channel) => {
  const isChannelExists = !_.isUndefined(oldChannel);
  const channelObj: Channel = {
    accessType: channel?.accessType ?? '',
    id: channel?.id ?? '',
    appChannelIds: channel?.appChannelIds ?? null,
    channelName: channel?.channelName,
    createdDate: channel?.createdDate ?? new Date(),
    description: channel?.description ?? '',
    isDefault: channel?.isDefault ?? false,
    latestMessageId: isChannelExists ? oldChannel?.latestMessageId : '',
    latestMessageTime: isChannelExists ? oldChannel?.latestMessageTime : '',
    linkedWorkspaceId: channel?.linkedWorkspaceId ?? '',
    membersCount: channel?.membersCount,
    members: channel?.members || [],
    ownerId: channel?.ownerId ?? '',
    unreadMessageCount: isChannelExists ? oldChannel?.unreadMessageCount : 0,
    updatedBy: channel?.updatedBy ?? null,
    updatedDate: channel?.updatedDate ?? new Date(),
    workspaceId: channel?.workspaceId ?? '',
    customerGroupId: channel?.customerGroupId ?? '',
    parentChannelId: channel?.parentChannelId ?? '',
    appId: channel?.appId ?? '',
    channelType: channel?.channelType,
    profilePic: `${channel.id}.${channel?.contentType?.split('/')[1]}`,
  };

  return channelObj;
};

export const parseCreateChannelData = (
  createChannelResponse: CreateChannelResponse
) => {
  const response: Channel = {
    ...createChannelResponse,
    linkedWorkspaceId: '',
    membersCount: 0,
    unreadMessageCount: 0,
    updatedBy: null,
    customerGroupId: '',
    parentChannelId: null,
    appId: '',
  };
  return channelParser(response);
};
export const parseAddChannelMembersResponse = (
  addChannelMembersResponse: AddChannelMembersResponse,
  channelId: string
) => {
  const channelData = getChannelById(addChannelMembersResponse.channelId);
  const members = [
    ...(channelData?.members || []),
    ...addChannelMembersResponse.members,
  ];
  const channel: Channel = {
    id: channelId,
    members,
    membersCount: addChannelMembersResponse.membersCount.count,
    accessType: '',
    channelName: '',
    createdDate: '',
    description: '',
    isDefault: false,
    linkedWorkspaceId: '',
    ownerId: '',
    unreadMessageCount: 0,
    updatedBy: null,
    updatedDate: '',
    workspaceId: '',
    customerGroupId: '',
    parentChannelId: null,
    appId: '',
    channelType: '',
  };
  return channel;
};
export const parseChangeAccessTypeData = (
  accessType: string,
  channelId: string,
  response: Channel
) => {
  if (accessType === ChannelAccessType.Private) {
    const channel: Channel = {
      id: channelId,
      members: response?.members,
      membersCount: response?.membersCount,
      accessType: 'PVT',
      channelName: '',
      createdDate: '',
      description: '',
      isDefault: false,
      linkedWorkspaceId: '',
      ownerId: '',
      unreadMessageCount: 0,
      updatedBy: null,
      updatedDate: '',
      workspaceId: '',
      customerGroupId: '',
      parentChannelId: null,
      appId: '',
      channelType: '',
    };
    return channel;
  } else {
    const channel: Channel = {
      id: channelId,
      members: [],
      membersCount: 0,
      accessType: 'ALL',
      channelName: '',
      createdDate: '',
      description: '',
      isDefault: false,
      linkedWorkspaceId: '',
      ownerId: '',
      unreadMessageCount: 0,
      updatedBy: null,
      updatedDate: '',
      workspaceId: '',
      customerGroupId: '',
      parentChannelId: null,
      appId: '',
      channelType: '',
    };
    return channel;
  }
};
export const parseCreateCustomerChannelData = (
  createCustomerChannel: CreateCustomerChannel
) => {
  const response: Channel = {
    ...createCustomerChannel,
    accessType: '',
    id: '',
    createdDate: '',
    isDefault: false,
    linkedWorkspaceId: '',
    membersCount: 0,
    ownerId: '',
    unreadMessageCount: 0,
    updatedBy: null,
    updatedDate: '',
    parentChannelId: null,
    appId: '',
    channelType: '',
  };
  return [channelParser(response)];
};
export const parseEditChannelData = (editChannel: EditChannel) => {
  const channelData = getChannelById(editChannel.channelId);
  console.log(channelData, 'kokokoko 67');

  if (editChannel && channelData) {
    const channel: Channel = {
      ...channelData,
      id: editChannel?.channelId ?? channelData?.id,
      channelName: editChannel.channelName,
      description: editChannel.description,
    };
    return channel;
  }
  return channelData;
};

export const parseLeaveChannelMemberData = (
  channelId: string,
  userId: string
) => {
  const channelData = getChannelById(channelId);
  const members = channelData?.members;
  const modifiedMembers = members?.filter((member) => {
    return member.user.id !== userId;
  });

  const modifiedMembers2 = modifiedMembers?.filter((member) => {
    // @ts-ignore
    return !member.hasLeft;
  });

  if (channelData) {
    const channel: Channel = {
      ...channelData,
      id: channelData?.id,
      members: modifiedMembers2,
      membersCount: modifiedMembers2?.length || 0,
    };
    return channel;
  }
  return channelData;
};

export const parseRemoveChannelMemberData = (
  channelId: string,
  userId: string
) => {
  const channelData = getChannelById(channelId);
  const members = channelData?.members;

  const modifiedMembers = members?.filter((member) => {
    return member.user.id !== userId;
  });

  const modifiedMembers2 = modifiedMembers?.filter((member) => {
    // @ts-ignore
    return !member.isRemoved;
  });

  if (channelData) {
    const channel: Channel = {
      ...channelData,
      id: channelData?.id,
      members: modifiedMembers2,
      membersCount: modifiedMembers2?.length || 0,
    };
    return channel;
  }
  return channelData;
};

export const parseMakeMemberAsAdminData = (
  channelId: string,
  userId: string
) => {
  const channelData = getChannelById(channelId);
  const members = channelData?.members;
  const selectedMember = members?.findIndex(
    (member) => member?.user?.id === userId
  );
  const modifiedMembers = [...(members ?? [])];
  modifiedMembers[selectedMember] = {
    ...modifiedMembers[selectedMember],
    role: 'admin',
  };

  if (channelData) {
    const channel: Channel = {
      ...channelData,
      id: channelData?.id ?? '',
      members: modifiedMembers,
    };
    return channel;
  }
  return channelData;
};
