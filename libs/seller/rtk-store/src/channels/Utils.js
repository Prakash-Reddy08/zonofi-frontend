import _isEmpty from 'lodash/isEmpty';

export const initializeChannel = (channel, oldChannel) => {
  try {
    let isChannelExists = !_isEmpty(oldChannel);
    console.log(
      'initializeChannel before utilsss',
      oldChannel,
      channel,
      isChannelExists
    );
    let channelObj = {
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
      membersCount: channel?.membersCount?.count
        ? channel?.membersCount?.count
        : channel?.membersCount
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
    console.log('initializeChannel', channelObj);

    return channelObj;
  } catch (error) {
    console.log(error, 'errrorororoor');
  }
};
