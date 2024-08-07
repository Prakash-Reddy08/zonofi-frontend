import {
  getAllChannelsAndThreads,
  getAllMessages,
  getAllThreads,
  getUserData,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  MessageEnvelope,
  MessageType,
  OrderMessage,
  displayDateTime,
  hash,
  theme,
  titleTruncate,
} from '@zonofi/common';
import { startCase } from 'lodash';
import { useGetTemplateFromData } from './get-template';
import { isOwnMessage } from '../functions';
import { useGetMessageActionsMap } from './get-message-actions';
import { MessageVariant } from '../components';

const getMessageVariant = (
  uuid: string,
  channelId?: string
): MessageVariant => {
  let isOwn = false;
  if (channelId) {
    const channel = getAllChannelsAndThreads(store.getState())?.[channelId];
    isOwn = isOwnMessage(uuid, channel);
  } else {
    isOwn = isOwnMessage(uuid);
  }
  return isOwn ? 'sender' : 'receiver';
};

const getUserNameColor = (title: string) => {
  const colors = theme.nameColors;
  const color = colors[hash(title, colors.length)];
  return color;
};

const findThreadByUuid = (
  uuid: string,
  threadsActions: Record<
    string,
    {
      uuid?: string;
      actionTimetoken?: string | number;
    }[]
  >
) => {
  const allThreads = getAllThreads(store.getState());
  for (const threadId in threadsActions) {
    const thread = threadsActions[threadId];
    const found = thread?.find((item) => item.uuid === uuid);

    if (found) {
      const timetoken = found.actionTimetoken as string;
      const current = allThreads?.[threadId];
      const latestMessageTimeToken =
        current?.latestMessageTimeToken || timetoken;
      return { threadId, timetoken, latestMessageTimeToken };
    }
  }
  return undefined;
};

export const useGetMessageData = (envelope: MessageEnvelope) => {
  const {
    channel,
    message,
    uuid = '',
    publisher = '',
    actions,
    timetoken = 0,
  } = envelope || {};
  const {
    _id: msgId,
    rFor = '',
    user,
    source,
    type = MessageType.TEXT,
    text,
    userDetails,
    data,
  } = message || {};

  const loggedInUserId = getUserData(store.getState()).id;
  const repliedForMessage = useAppSelector(getAllMessages)?.[
    channel || ''
  ]?.find((x) => x.message._id === rFor) as MessageEnvelope;

  const { msgActions, actionsLoading } = useGetMessageActionsMap(envelope);

  const { id: userId = '', fName, firstName, mobile } = user || {};
  const userNameColor = getUserNameColor(userId);
  const userName =
    fName || firstName || userDetails?.firstName || mobile?.slice(3) || '-';
  const isBot = userName === 'bot';
  const isWhatsapp = source === 'whatsapp';

  const { template, buttons } = useGetTemplateFromData(
    message,
    timetoken as string
  );
  // console.log(timetoken, template, buttons);
  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;

  const delivered =
    actions?.['status']?.['delivered']?.map((val) => val.uuid).length || 0;
  const seen =
    actions?.['status']?.['seen']?.map((val) => val.uuid).length || 0;
  const threadsActions = actions?.['thread'] || {};
  const connectedThread = findThreadByUuid(loggedInUserId, threadsActions);

  const msgTime = displayDateTime(String(timetoken), 'time');
  const shortText = titleTruncate(startCase(text || type), 50);

  const isForwarded = type === MessageType.FORWARD;
  const isIssue = type === MessageType.ISSUE;
  const variant = isIssue
    ? 'receiver'
    : getMessageVariant(uuid || publisher, channel);

  let tag = '';

  if ((data as OrderMessage)?.userType === 'Sales') {
    tag = `Order Created By ${
      data?.user?.firstName || data?.userDetails?.firstName
    } - Sales Rep`;
  }

  return {
    deleted,
    variant,
    userId,
    userName,
    avatarVariant: isBot ? 'bot' : isWhatsapp ? 'whatsapp' : 'user',
    userNameColor,
    delivered,
    seen,
    msgTime,
    buttons,
    shortText,
    template,
    isForwarded,
    isIssue,
    msgActions: Object.values(msgActions).filter((x) => x.condition),
    actionsLoading,
    connectedThread,
    msgId,
    repliedForMessage,
    tag,
  };
};
