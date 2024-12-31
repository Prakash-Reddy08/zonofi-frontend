import {
  dispatch,
  getAllChannelsAndThreads,
  getChannelMessages,
  getAllIssueThreads,
  store,
  updateChatActionDrawer,
  updateSelectedMessage,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  MessageActionType,
  MessageEnvelope,
  MessageType,
  OrderMessage,
  PaymentMessage,
  displayDateTime,
  hash,
  theme,
  titleTruncate,
} from '@zonofi/common';
import { isPlainObject, isUndefined, startCase } from 'lodash';
import { useGetTemplateFromData } from './get-template';
import { isOwnMessage } from '../functions';
import { useGetMessageActionsMap } from './get-message-actions';
import { MessageVariant } from '../components';
import { useGetCurrentChannelData } from './get-current-channel-data';
import { useEffect } from 'react';
import { useSetMessageStatus } from './set-message-status';
import { BannerTypeKeys, TemplateKeys, ThreadInfo } from '../types';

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

const getThreadInfo = (
  threadsActions: Record<
    string,
    {
      uuid?: string;
      actionTimetoken?: string | number;
    }[]
  >
): ThreadInfo => {
  const allIssues = getAllIssueThreads(store.getState());
  const threadDetails = Object.entries(threadsActions || {})?.[0];
  const threadId = threadDetails?.[0];
  if (threadId) {
    const timetoken = threadDetails?.[1]?.[0]?.actionTimetoken as string;
    const current = allIssues?.[threadId];
    const latestMessageTimeToken = current?.latestMessageTimeToken || timetoken;
    return { threadId, timetoken, latestMessageTimeToken };
  }
  return undefined;
};

interface TextActionButtons {
  text: string;
  onPress: () => void;
  color: 'default' | 'green';
}

const getBannerInfo = (
  type: TemplateKeys,
  actions: Record<string, string>,
  timetoken: string
): { type: BannerTypeKeys; timetoken: string } | null => {

  if(timetoken === '17356363165821797'){
    console.log(actions,type, timetoken,  'actions 6767676 =========================>');
  }
  if(type === 'campaign' && actions?.['SubmittedByCustomer']){ 
    return {
      type: 'SubmittedByCustomer',
      timetoken: actions?.['SubmittedByCustomer']
    }
  }if(timetoken === '17356364548262720'){
    console.log(bannerData,  type,'bannerData finaleee element 986 =========================>');
  }
  for (const action in actions) {
    const timetoken = actions[action];
    switch (type) {
      case 'campaign':
        if (action === 'SubmittedByCustomer') {
          console.log(action, 'I am there =========================>');
          return {
            type: 'SubmittedByCustomer',
            timetoken: timetoken,
          };
        } else if (action === 'EX_MESSAGE_SEEN') {
          return {
            type: 'impression',
            timetoken: timetoken,
          };
        } else if (action === 'EX_MESSAGE_ENGAGED') {
          return {
            type: 'engaged',
            timetoken: timetoken,
          };
        }  
        return null;
      default:
        return null;
    }
  }
  return null;
};

const getUserStatusActions = (
  actions: Record<
    string,
    {
      uuid?: string;
      actionTimetoken?: string | number;
    }[]
  >
): Record<string, string> => {
  const data = Object.entries(actions).map(([key, value]) => {
    const timetoken = value?.[0]?.actionTimetoken as string;
    return [key, timetoken];
  });
  const sortedData = data.sort((a, b) => Number(b[1]) - Number(a[1]));
  return Object.fromEntries(sortedData);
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
    rFor,
    user,
    source,
    type = MessageType.TEXT,
    text,
    userDetails,
    data,
    sId,
  } = message || {};

  const { customerId, channelId } = useGetCurrentChannelData();
  const channelMessagesSelector = getChannelMessages(channel);
  const messages = channelMessagesSelector(store.getState());
  const repliedForMessage = messages?.find(
    (x) => !isUndefined(rFor) && x.message._id === rFor
  ) as MessageEnvelope;
  const { msgActions, actionsLoading } = useGetMessageActionsMap(envelope);
  const { setMessageSeen } = useSetMessageStatus();

  useEffect(() => {
    setMessageSeen(envelope, channelId);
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

  const statusActions = actions?.['status'] || {};
  const orderStatusActions = actions?.['orderStatus'] || {};
  const delivered =
    statusActions?.['delivered']?.map((val) => val.uuid).length || 0;
  const seen = statusActions?.['seen']?.map((val) => val.uuid).length || 0;

  const userStatusMap = getUserStatusActions(statusActions);
  const userOrderStatusMap = getUserStatusActions(orderStatusActions);

  let failedToSend = null;
  if (isPlainObject(actions?.['failure'])) {
    const errorKey = Object.keys(actions?.['failure'])?.[0];
    failedToSend = errorKey;
  }
  const acceptCustomer = !isUndefined(actions?.['acceptCustomer']);

  const threadsActions = actions?.['thread'] || {};
  const connectedThread = getThreadInfo(threadsActions);

  const msgTime = displayDateTime(String(timetoken), 'time');
  const shortText = titleTruncate(startCase(text || type), 50);

  const isForwarded = type === MessageType.FORWARD;
  const isIssue = type === MessageType.ISSUE;
  const variant = isIssue
    ? 'receiver'
    : getMessageVariant(sId || uuid || publisher, channel);

  let tag = '';

  if (
    type === MessageType.ORDER &&
    (data as OrderMessage)?.userType === 'Sales'
  ) {
    tag = `Order Created By ${userName} - Sales Rep`;
  } else if (
    type === MessageType.PAYMENT &&
    (data as PaymentMessage)?.userType === 'Sales'
  ) {
    tag = `Payment Collected By ${userName} - Sales Rep`;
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
  const templateName = Object.keys(template)?.[0] as TemplateKeys;
  const bannerData = getBannerInfo(templateName, { ...userStatusMap, ...userOrderStatusMap }, String(envelope?.timetoken));

 
  return {
    deleted,
    variant,
    userId,
    userName,
    avatarVariant: isBot ? 'bot' : isWhatsapp ? 'whatsapp' : 'user',
    userNameColor,
    delivered,
    seen,
    failedToSend,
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
    timetoken: String(timetoken),
    bannerData,
  };
};
