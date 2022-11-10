import _ from 'lodash';
import { channel } from './model';

export const channelParser = (channel: channel, existingChannel: channel) => {
  return initializeChannel(channel, existingChannel);
};

export const initializeChannel = (channel: channel, oldChannel?: channel) => {
  const isChannelExists = !_.isUndefined(oldChannel);
  const channelObj = {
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
  console.log('initializeChannel', channelObj);

  return channelObj;
};
