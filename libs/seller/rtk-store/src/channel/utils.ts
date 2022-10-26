import isNil from 'lodash/isNil';
import _isEmpty from 'lodash/isEmpty';
import { channelModel } from './model';

export const initializeChannel = (
  channel: channelModel,
  oldChannel?: channelModel
) => {
  const isChannelExists = !_isEmpty(oldChannel) && !isNil(oldChannel);
  console.log(
    'initializeChannel before utilsss',
    oldChannel,
    channel,
    isChannelExists
  );
  const channelObj: channelModel = {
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
    membersCount: channel?.membersCount
      ? channel?.membersCount
      : oldChannel?.membersCount
      ? oldChannel?.membersCount
      : 0,
    ownerId: channel?.ownerId ?? '',
    unreadMessageCount: isChannelExists ? oldChannel?.unreadMessageCount : 0,
    updatedBy: channel?.updatedBy ?? null,
    updatedDate: channel?.updatedDate ?? new Date(),
    workspaceId: channel?.workspaceId ?? '',
    customerGroupId: channel?.customerGroupId ?? '',
    parentChannelId: channel?.parentChannelId ?? '',
    appId: channel?.appId ?? '',
    channelType: channel?.channelType,
  };

  return channelObj;
};
