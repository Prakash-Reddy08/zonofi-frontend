import {
  ChannelTypeEnum,
  User,
  getAllChannelsAndThreads,
  getUserData,
  store,
} from '@zonofi/seller-rtk-store';
import { usePublishMessage } from './publish-message';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { isUndefined } from 'lodash';
import {
  Media,
  MessageEnvelope,
  MessagePayload,
  MessageType,
} from '@zonofi/common';

const updateMessage = (
  envelope: MessageEnvelope,
  user: User,
  text?: string,
  channel?: string
) => {
  const env = { ...envelope };
  const { message } = envelope || {};
  if (message?.media?.length) {
    const updatedMedia: Media[] = (env.message.media || [])?.map((x) => ({
      ...x,
      path: undefined,
    }));
    env.message = { ...message, media: updatedMedia };
  }
  const msg = {
    _id: uuid.v4() as string,
    text,
    type: MessageType.FORWARD,
    sId: user.id,
    cId: channel || '',
    cAt: moment().valueOf(),
    user: {
      name: user?.firstName,
      lName: user?.lastName,
      fName: user?.firstName,
      mbl: user?.mobile,
      email: user?.email,
      id: user?.id,
    },
    chnType: 'M',
    _v: 2,
    data: env,
  } as unknown as MessagePayload;
  if (isUndefined(channel)) {
    msg.template = message?.template;
    if (message?.type === MessageType.FORWARD) {
      msg.data = message?.data;
    }
  }
  return msg;
};

export const useForwardMessage = (
  envelope: MessageEnvelope,
  selectedIds: string[],
  onClose: () => void,
  text?: string
) => {
  const { channel } = envelope || {};
  const currentChannel = getAllChannelsAndThreads(store.getState())?.[channel];
  const user = getUserData(store.getState());

  const { type: channelType } = currentChannel || {};
  const { publishMessage } = usePublishMessage();
  const message = updateMessage(envelope, user, text);

  const forwardMessage = async (channel: string) => {
    const msg = updateMessage(envelope, user, text, channel);
    await publishMessage(channel, msg, user?.id);
  };

  const onForwardMessage = () => {
    if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
      publishMessage(channel, message, user.id, selectedIds);
    } else {
      selectedIds.map((id) => forwardMessage(id));
    }
    onClose();
  };

  return { onForwardMessage };
};
