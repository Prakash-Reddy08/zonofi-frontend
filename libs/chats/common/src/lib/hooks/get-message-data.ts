import {
  dispatch,
  getChannelMessages,
  getAllIssueThreads,
  store,
  updateChatActionDrawer,
  updateSelectedMessage,
  useLazyGetWaGroupMessagesQuery,
  useAppSelector,
  getWorkspaceId,
  updateWaGroupMessagesInfo,
  updateWaGroupMessagesLoading,
  updateWaGroupMessageData,
  getChannelById,
  RedingtonMediaRequest,
} from '@zonofi/seller-rtk-store';
import {
  ActionData,
  ChatActionType,
  GenerateLinkParams,
  MessageActionType,
  MessageActionValue,
  MessageEnvelope,
  MessageType,
  OrderMessage,
  PaymentMessage,
  TemplateKeys,
  displayDateTime,
  hash,
  theme,
  titleTruncate,
} from '@zonofi/common';
import {
  camelCase,
  isEmpty,
  isPlainObject,
  isUndefined,
  startCase,
} from 'lodash';
import { useGetTemplateFromData } from './get-template';
import {
  generateMediaParams,
  getCampaignStatus,
  getMessageActionsData,
  getValidUnifiedId,
  isOwnMessage,
  parsePhoneFromVCard,
} from '../functions';
import { useGetMessageActionsMap } from './get-message-actions';
import { MessageActionKeys, MessageVariant, ReactionList } from '../components';
import { useGetCurrentChannelData } from './get-current-channel-data';
import { useEffect, useMemo, useRef } from 'react';
import { ThreadInfo } from '../types';
import { useLocation } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';

interface TextActionButtons {
  text: string;
  onPress: () => void;
  color: 'default' | 'green';
}

const getMessageVariant = (
  uuid: string,
  channelId?: string
): MessageVariant => {
  let isOwn = false;
  if (channelId) {
    const channel = getChannelById(channelId)(store.getState());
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

const getThreadInfo = (threadsActions: MessageActionValue): ThreadInfo => {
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

const processReactions = (reaction: MessageActionValue): ReactionList[] => {
  if (isEmpty(reaction)) {
    return [];
  }

  // Create maps for tracking user reactions and counts
  const reactionMap = new Map<string, number>();
  const userReactionMap = new Map<string, string>();

  // Process all reactions to get latest reaction per user
  Object.entries(reaction).forEach(([emoji, reactions]) => {
    const unifiedEmoji = getValidUnifiedId(emoji);

    // Get all reactions for this emoji, sorted by timestamp
    const sortedReactions = reactions
      .slice()
      .sort(
        (a: ActionData, b: ActionData) =>
          Number(b.actionTimetoken) - Number(a.actionTimetoken)
      );

    // Store only the latest reaction per user
    sortedReactions.forEach(({ uuid, actionTimetoken }) => {
      const existingReaction = userReactionMap.get(uuid);

      // Only update if this is a new reaction or a more recent one
      if (
        (!existingReaction ||
          Number(actionTimetoken) > Number(existingReaction.split('|')[1])) &&
        unifiedEmoji?.length !== 0
      ) {
        userReactionMap.set(uuid, `${unifiedEmoji}|${actionTimetoken}`);
      }
    });
  });

  // Count reactions from the user reaction map
  userReactionMap.forEach((value) => {
    const emoji = value.split('|')[0];
    reactionMap.set(emoji, (reactionMap.get(emoji) || 0) + 1);
  });

  // Convert map to array format and return
  return Array.from(reactionMap, ([emoji, count]) => ({ emoji, count }));
};

const MSG_ACTIONS_QUICK: MessageActionKeys[] = ['reply', 'forward'];

export const useGetMessageData = (envelope: MessageEnvelope) => {
  const {
    channel,
    message,
    uuid = '',
    publisher = '',
    actions,
    timetoken = 0,
    isInternalNote = false,
  } = envelope || {};
  const {
    _id: msgId,
    rFor,
    user,
    source,
    type: msgType,
    text,
    userDetails,
    data,
    sId,
    intent,
    waConfig,
    waGroup,
    media = [],
    actionBy,
    reply,
    chnType,
  } = message || {};

  const type =
    (msgType === MessageType.TYPEBOT ? intent : msgType) || MessageType.TEXT;

  const { customerId } = useGetCurrentChannelData();
  const channelMessagesSelector = getChannelMessages(channel);
  const messages = channelMessagesSelector(store.getState());
  const repliedForMessage = messages?.find(
    (x) => !isUndefined(rFor) && !isEmpty(rFor) && x.message._id === rFor
  ) as MessageEnvelope;
  const repliedForMessageData = message?.replyData;
  const { msgActions, actionsLoading, messageTag } =
    useGetMessageActionsMap(envelope);

  const actionsSection1 = Object.entries(msgActions)
    .filter(
      ([key, value]) =>
        MSG_ACTIONS_QUICK.includes(key as MessageActionKeys) && value.condition
    )
    .map(([_, v]) => v);
  const actionsSection2 = Object.entries(msgActions)
    .filter(
      ([key, value]) =>
        !MSG_ACTIONS_QUICK.includes(key as MessageActionKeys) && value.condition
    )
    .map(([_, v]) => v);

  const tagValue = useMemo(
    () =>
      messageTag?.tag && messageTag?.tag !== 'personal'
        ? messageTag?.tag
        : undefined,
    [messageTag?.tag]
  );

  const subTagValue = useMemo(
    () =>
      messageTag?.sub_tag &&
      messageTag?.sub_tag !== 'unknown' &&
      messageTag?.sub_tag !== 'null'
        ? messageTag?.sub_tag
        : undefined,
    [messageTag?.sub_tag]
  );

  const {
    id: userId = '',
    fName,
    firstName,
    mobile,
  } = actionBy || user || userDetails || data?.user || data?.userDetails || {};
  const userNameColor = getUserNameColor(userId);
  const userName = fName || firstName || mobile || '-';
  const isBot = userName === 'bot';
  const isWhatsapp = source === 'whatsapp';

  const { template, buttons, systemButtons } = useGetTemplateFromData(envelope);
  // console.log(timetoken, template, buttons, systemButtons);
  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  const reactions = actions?.['reaction'] || {};
  const reactionList = processReactions(reactions);

  const statusActions = actions?.['status'] || {};
  const delivered =
    statusActions?.['delivered']?.map((val) => val.uuid).length || 0;
  const seen = statusActions?.['seen']?.map((val) => val.uuid).length || 0;

  const userStatusMap = getMessageActionsData(actions, 'status');
  const orderStatusMap = getMessageActionsData(actions, 'orderStatus');
  const statusMap = { ...orderStatusMap, ...userStatusMap };

  let failedToSend = null;
  if (isPlainObject(actions?.['failure'])) {
    const errorKey = Object.keys(actions?.['failure'])?.[0];
    if (!errorKey.includes('Skipped sending message for mock customer'))
      failedToSend = errorKey;
  }
  const acceptCustomer = !isUndefined(actions?.['acceptCustomer']);

  const threadsActions = actions?.['thread'] || {};
  const connectedThread = getThreadInfo(threadsActions);

  const msgTime = displayDateTime(String(timetoken), 'time');
  const shortText = titleTruncate(startCase(text || type), 50);

  const isForwarded = type === MessageType.FORWARD;
  const isIssue = type === MessageType.ISSUE;
  const variant = isInternalNote
    ? 'sender'
    : isIssue
      ? 'receiver'
      : getMessageVariant(sId || uuid || publisher, channel);

  let label = '';

  if (
    type === MessageType.ORDER &&
    (data as OrderMessage)?.userType === 'Sales'
  ) {
    label = `Order Created By ${userName} - Sales Rep`;
  } else if (
    type === MessageType.PAYMENT &&
    (data as PaymentMessage)?.userType === 'Sales'
  ) {
    label = `Payment Collected By ${userName} - Sales Rep`;
  }

  const onButtonPress = (type: string) => {
    dispatch(
      updateSelectedMessage({
        action: type as MessageActionType,
        envelope,
      })
    );
    const pathName = useLocation().pathname;
    const isGroupThread = pathName === ALL_ROUTES.THREAD_GROUPS_ROUTE.path;
    dispatch(
      updateChatActionDrawer({
        open: isGroupThread ? false : true,
        openCustomerSelectionDrawer: isGroupThread ? true : false,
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

  const getWarningVarName = (val: string) => {
    const varName = val?.toLowerCase()?.includes('ledger')
      ? 'Legder balance'
      : val?.toLowerCase()?.includes('invoice')
        ? 'Invoice records'
        : 'Outstanding records';

    console.log('varName : ', varName);

    return varName;
  };

  const getPaymentErpNudgeButtonWarningText = (val: string) => {
    const varName = getWarningVarName(val);

    console.log('varName : ', varName);

    return `${varName} unavailable as it’s not integrated. Integrate your ERP to view it.`;
  };

  const isTextMessage = Object.keys(template)?.[0] === 'text';
  const templateName = Object.keys(template)?.[0] as TemplateKeys;
  const bannerData = getCampaignStatus(templateName, statusMap);

  const waConfigName = startCase(
    camelCase(waConfig?.displayName || waConfig?.whatsappPhoneNo || '')
  );
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getWaGroupMessages, getWaGroupMessagesResponse] =
    useLazyGetWaGroupMessagesQuery();
  const handleGetWaGroupMessages = async () => {
    const params = {
      sessionId: waConfig?.id || '',
      messageId: waGroup?.id || '',
      sellerWorkspaceId: workspaceId,
      timestamp: waGroup?.timestamp || 0,
      limit: 10,
      // lte: String(timetoken),
    };

    console.log(params);

    dispatch(
      updateWaGroupMessageData({
        sessionId: params.sessionId,
        messageId: params.messageId,
        timestamp: params.timestamp,
      })
    );

    try {
      const res = await getWaGroupMessages(params).unwrap();

      console.log('getwagroup', res);

      if (res && res?.groupInfo && res?.messages) {
        dispatch(updateWaGroupMessagesInfo(res));
      }

      return res;
    } catch (error) {
      console.error('Error fetching WA group messages:', error);
      return undefined;
    }
  };

  useEffect(() => {
    getWaGroupMessagesResponse?.data &&
      dispatch(updateWaGroupMessagesInfo(getWaGroupMessagesResponse?.data));
  }, [getWaGroupMessagesResponse?.data]);

  useEffect(() => {
    dispatch(
      updateWaGroupMessagesLoading(getWaGroupMessagesResponse?.isLoading)
    );
  }, [getWaGroupMessagesResponse?.isLoading]);

  const lastActionTimetokens = useRef(new Map<string, string>());

  function getLastActionTimetokenForSubTag(subTag: string): string | undefined {
    return lastActionTimetokens.current.get(subTag);
  }

  function updateLastActionTimetoken(subTag: string, newToken: string): void {
    lastActionTimetokens.current.set(subTag, newToken);
  }

  function getLatestActionTimetokenForTag(
    tags: Record<string, any>,
    tagKey: string
  ): string | undefined {
    const tagActions = tags?.[tagKey] || [];

    if (!tagActions.length) {
      return undefined; // No actions exist for this tag, return undefined
    }

    return (
      tagActions.reduce(
        (latest, action) =>
          Number(action?.actionTimetoken) > Number(latest)
            ? action?.actionTimetoken?.toString()
            : latest,
        '0'
      ) || undefined
    ); // Ensure we never return "0"
  }

  const generateFileUrlPayload = (
    mimeType: 'image' | 'document'
  ): GenerateLinkParams => {
    if (msgType === MessageType.MEDIA && media?.[0]?.provider === 'redington') {
      return {
        id: media?.[0]?._id,
        waConfigId: media?.[0]?.waConfigId || waConfig?.id,
      } as RedingtonMediaRequest;
    }
    const payload = generateMediaParams(
      msgType,
      data,
      mimeType,
      media[0],
      msgId
    );
    return payload;
  };

  const locationData = message?.location
    ? {
        thumbnail: message.location.thumbnail,
        latitude: message.location.latitude,
        longitude: message.location.longitude,
      }
    : undefined;

  // Handle both single contact and array of contacts
  // Support two structures:
  // 1. message.contact.contacts (array) - WhatsApp format
  // 2. message.contact (single object or array) - legacy format
  const contactData = message?.contact
    ? (() => {
        const contactObj = message.contact as any;
        // Check if contacts array exists (WhatsApp format: message.contact.contacts)
        if (contactObj.contacts && Array.isArray(contactObj.contacts)) {
          return contactObj.contacts.map((item: any) => ({
            displayName: item.displayName,
            vcard: item.vcard,
            phoneNumber: parsePhoneFromVCard(item.vcard || ''),
          }));
        }
        // Fallback to legacy format: message.contact (single or array)
        const contacts = Array.isArray(contactObj) ? contactObj : [contactObj];
        return contacts.map((item: any) => ({
          displayName: item.displayName,
          vcard: item.vcard,
          phoneNumber: parsePhoneFromVCard(item.vcard || ''),
        }));
      })()
    : undefined;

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
    systemButtons,
    shortText,
    template,
    isForwarded,
    isIssue,
    msgActions: { actionsSection1, actionsSection2 },
    actionsLoading,
    connectedThread,
    msgId,
    repliedForMessage,
    repliedForMessageData,
    label,
    actionButton: isWhatsapp
      ? TextActions?.[acceptCustomer ? 'acceptCustomer' : type]
      : undefined,
    isTextMessage,
    msgType: type,
    chnType,
    text,
    timetoken: String(timetoken),
    bannerData,
    messageTag,
    tagValue,
    subTagValue,
    waConfigName,
    waGroup,
    waConfig,
    handleGetWaGroupMessages,
    waGroupMessages: getWaGroupMessagesResponse,
    getLastActionTimetokenForSubTag,
    getLatestActionTimetokenForTag,
    updateLastActionTimetoken,
    reactions: reactionList,
    channelId: channel,
    generateFileUrlPayload,
    customerId,
    intent,
    reply,
    getPaymentErpNudgeButtonWarningText,
    getWarningVarName,
    isInternalNote,
    locationData,
    contactData,
  };
};
