//@ts-nocheck
import { ChannelAccessType, ThreadTypesEnum } from '@zonofi/shared';
import _ from 'lodash';
import {
  AddChannelMembersResponse,
  OldChannel,
  CreateChannelResponse,
  CreateCustomerChannel,
  EditChannel,
} from './model';
import { getChannelById } from '@zonofi/seller-rtk-store';

export const channelParser = (
  channel: OldChannel,
  existingChannel?: OldChannel
) => {
  return initializeChannel(channel, existingChannel);
};

export const initializeChannel = (
  channel: OldChannel,
  oldChannel?: OldChannel
) => {
  const isChannelExists = !_.isUndefined(oldChannel);
  const oldChannelName = oldChannel?.channelName ?? 'Unknown';

  const channelObj: OldChannel = {
    accessType: channel?.accessType ?? '',
    id: channel?.id ?? '',
    appChannelIds: channel?.appChannelIds ?? null,
    channelName: channel?.channelName ? channel?.channelName : oldChannelName,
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
  const response: OldChannel = {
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

  if (addChannelMembersResponse.members) {
    const members = [
      ...(channelData?.members || []),
      ...addChannelMembersResponse.members,
    ];
    const teamMembers = _.uniqBy(members, 'id');

    if (channelData) {
      const channel: OldChannel = {
        ...channelData,
        members: teamMembers,
        membersCount: teamMembers?.length,
        id: addChannelMembersResponse.channelId,
      };
      return channel;
    } else {
      const channel: OldChannel = {
        members: teamMembers,
        membersCount: teamMembers?.length,
        id: addChannelMembersResponse.channelId,
      };
      return channel;
    }
  }
  return channelData;
};
export const parseChangeAccessTypeData = (
  accessType: string,
  channelId: string
) => {
  const channelData = getChannelById(channelId);
  if (channelData) {
    const channel: OldChannel = {
      ...channelData,
      accessType: accessType,
    };
    return channel;
  }
  return channelData;
};
export const parseCreateCustomerChannelData = (
  createCustomerChannel: CreateCustomerChannel
) => {
  const response: OldChannel = {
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

  if (editChannel && channelData) {
    const channel: OldChannel = {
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
    return !member.hasLeft;
  });

  if (channelData) {
    const channel: OldChannel = {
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
    if (!_.isUndefined(member.isRemoved)) {
      return member.user.id !== userId && !member.isRemoved;
    } else {
      return member.user.id !== userId;
    }
  });
  if (channelData) {
    const channel: OldChannel = {
      ...channelData,
      id: channelData?.id,
      members: modifiedMembers,
      membersCount: modifiedMembers?.length || 0,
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
  const selectedMember =
    members?.findIndex((member) => member?.user?.id === userId) ?? -1;
  const modifiedMembers = [...(members ?? [])];
  modifiedMembers[selectedMember] = {
    ...modifiedMembers[selectedMember],
    role: 'admin',
  };

  if (channelData) {
    const channel: OldChannel = {
      ...channelData,
      id: channelData?.id ?? '',
      members: modifiedMembers,
    };
    return channel;
  }
  return channelData;
};
