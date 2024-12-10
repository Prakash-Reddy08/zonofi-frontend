import {
  ChannelDetails,
  ChannelTypeEnum,
  getUserId,
  store,
} from '@zonofi/seller-rtk-store';

export const isOwnMessage = (uuid: string, channel?: ChannelDetails) => {
  const userId = getUserId(store.getState());
  const memberIds: string[] = [];
  if (channel && channel.type === ChannelTypeEnum.CUSTOMERTHREAD) {
    (channel.teamMembers || []).forEach((x) => memberIds.push(x?.userId || ''));
  }
  return userId === uuid || memberIds.includes(uuid);
};
