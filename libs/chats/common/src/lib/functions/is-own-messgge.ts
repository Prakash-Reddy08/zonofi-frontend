import {
  ChannelDetails,
  ChannelTypeEnum,
  getUserId,
  getWorkspaceId,
  store,
} from '@zonofi/seller-rtk-store';

export const isOwnMessage = (uuid: string, channel?: ChannelDetails) => {
  const userId = getUserId(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const memberIds: string[] = [];
  if (channel && channel.type === ChannelTypeEnum.CUSTOMERTHREAD) {
    (channel.teamMembers || []).forEach((x) => memberIds.push(x?.userId || ''));
  }
  const allIds = [userId, workspaceId, ...memberIds];
  return allIds.includes(uuid);
};
