import {
  dispatch,
  getAllChannelsAndThreads,
  getAllMessages,
  getAllThreads,
  getUserData,
  store,
  updateChatActionDrawer,
  updateSelectedMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  MessageActionType,
  MessageEnvelope,
  MessageType,
  OrderMessage,
  displayDateTime,
  hash,
  theme,
  titleTruncate,
} from '@zonofi/common';
import { isUndefined, startCase } from 'lodash';
import { useGetTemplateFromData } from './get-template';
import { isOwnMessage } from '../functions';
import { useGetMessageActionsMap } from './get-message-actions';
import { MessageVariant } from '../components';
import { useGetCurrentChannelData } from './get-current-channel-data';
import { useEffect } from 'react';
import { useSetMessageStatus } from './set-message-status';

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

interface TextActionButtons {
  text: string;
  onPress: () => void;
  color: 'default' | 'green';
}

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
    rFor,
    user,
    source,
    type = MessageType.TEXT,
    text,
    userDetails,
    data,
  } = message || {};

  const { customerId } = useGetCurrentChannelData();
  const loggedInUserId = getUserData(store.getState()).id;
  const repliedForMessage = useAppSelector(getAllMessages)?.[
    channel || ''
  ]?.find(
    (x) => !isUndefined(rFor) && x.message._id === rFor
  ) as MessageEnvelope;
  const { msgActions, actionsLoading } = useGetMessageActionsMap(envelope);
  const { setMessageSeen } = useSetMessageStatus();

  useEffect(() => {
    setMessageSeen(envelope);
  }, []);

  const {
    id: userId = '',
    fName,
    firstName,
    mobile,
  } = user || userDetails || data?.user || data?.userDetails || {};
  const userNameColor = getUserNameColor(userId);
  const userName = fName || firstName || mobile?.slice(3) || '-';
  const isBot = userName === 'bot';
  const isWhatsapp = source === 'whatsapp';

  const { template, buttons } = useGetTemplateFromData(envelope);
  // console.log(timetoken, template, buttons);
  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;

  const delivered =
    actions?.['status']?.['delivered']?.map((val) => val.uuid).length || 0;
  const seen =
    actions?.['status']?.['seen']?.map((val) => val.uuid).length || 0;
  const acceptCustomer = !isUndefined(actions?.['acceptCustomer']);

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
    tag = `Order Created By ${userName} - Sales Rep`;
  }

  const onButtonPress = (type: string) => {
    dispatch(
      updateSelectedMessage({
        action: type as MessageActionType,
        envelope,
      })
    );
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: type as ChatActionType,
        customerId,
      })
    );
  };

  const TextActions: Record<string, TextActionButtons> = {
    [MessageType.PRICE_LIST]: {
      text: 'Send Price List',
      onPress: () => onButtonPress(ChatActionType.SEND_PRICE_LIST),
      color: 'default',
    },
    [MessageType.CUSTOMER_NOT_FOUND]: {
      text: 'Accept and create Customer',
      onPress: () => onButtonPress(ChatActionType.ACCEPT_CUSTOMER),
      color: 'default',
    },
    acceptCustomer: {
      text: 'User Created',
      onPress: () => {},
      color: 'green',
    },
  };

  const isTextMessage = Object.keys(template)?.[0] === 'text';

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
    actionButton: isWhatsapp
      ? TextActions?.[acceptCustomer ? 'acceptCustomer' : type]
      : undefined,
    isTextMessage,
    msgType: type,
    text,
  };
};
