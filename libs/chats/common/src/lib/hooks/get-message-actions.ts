import {
  ChatActionType,
  ImageFileExtentions,
  isWeb,
  MessageActionValue,
  MessageEnvelope,
  MessageType,
} from '@zonofi/common';
import {
  ChannelTypeEnum,
  dispatch,
  ErrorVariants,
  getAllChannelsAndThreads,
  getWorkspaceId,
  MultiToastType,
  showToast,
  store,
  updateActionToastData,
  updateChatActionDrawer,
  updateSelectedMessage,
} from '@zonofi/seller-rtk-store';
import { isOwnMessage } from '../functions';
import { MessageActionsData } from '../components';
import Clipboard from '@react-native-clipboard/clipboard';
import { useParseFile } from './parse-file';
import { MessageTagData } from '../types';
import { isArray } from 'lodash';

const handleCopy = async (text: string) => {
  Clipboard.setString(text);
};

interface MsgActionToast {
  message: string;
  title: string;
  status: 'success' | 'danger';
}

const showToastMessage = (toast: MsgActionToast) => {
  const { message, status, title } = toast;

  if (isWeb()) {
    dispatch(
      updateActionToastData({
        visibility: true,
        description: message,
        title: title,
        type:
          status === 'success' ? MultiToastType.SUCCESS : MultiToastType.ERROR,
      })
    );
  } else {
    dispatch(
      showToast({
        canDisplay: true,
        message: message,
        responseStatus: status?.toUpperCase(),
        type:
          status === 'success' ? ErrorVariants.SUCCESS : ErrorVariants.DANGER,
      })
    );
  }
};

export const EMOJI_LIST = isWeb()
  ? ['1f44d', '2764-fe0f', '1f602', '1f632']
  : ['1f44d', '2764-fe0f', '1f606', '1f62e', '1f632', '1f62f'];

const getLatestTagForMessage = (
  tags: MessageActionValue
): MessageTagData | undefined => {
  const latestTag = Object.entries(tags)
    .map(([key, action]) => ({
      key,
      timetoken: action[0]?.actionTimetoken || 0,
    }))
    .sort((a, b) => Number(b.timetoken) - Number(a.timetoken))[0]?.key;
  if (!latestTag) return undefined;
  try {
    return JSON.parse(latestTag) as MessageTagData;
  } catch (error) {
    console.log('Error parsing tag: ', error);
    return { tag: 'business', sub_tag: 'unknown' };
  }
};

export const useGetMessageActionsMap = (envelope: MessageEnvelope) => {
  const {
    message,
    actions,
    channel,
    uuid = '',
    publisher = '',
  } = envelope || {};
  const { text, type, sType, sId, media = [], fileUrl } = message || {};
  const messageType = type === MessageType.ISSUE ? sType || type : type;
  const currentChannel = getAllChannelsAndThreads(store.getState())?.[
    channel || ''
  ];
  const workspaceId = getWorkspaceId(store.getState());

  const {
    type: channelType,
    status = false,
    sellerWorkspaceId,
  } = currentChannel || {};

  const isOwn = isOwnMessage(sId || uuid || publisher, currentChannel);

  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const msgThreads = Object.values(actions?.['thread'] || {});
  const hasThread = msgThreads.length > 0;
  const tags = actions?.['tags'] || {};

  const { onParseFile, fileParseLoading } = useParseFile(
    sellerWorkspaceId || workspaceId
  );

  const fileSource = fileUrl || media[0]?.path || media[0]?.cUrl || '';
  const contentType = media[0]?.cntType
    ? media[0]?.cntType.includes('/')
      ? media[0]?.cntType
      : media[0]?.cntType === 'pdf'
      ? 'application/pdf'
      : `image/${media[0]?.cntType}`
    : '';

  const onParseFileSuccess = (text: string) => {
    handleCopy(text);
    showToastMessage({
      title: 'File parsed',
      message: 'File has been successfully parsed',
      status: 'success',
    });
  };

  const messageTag = getLatestTagForMessage(tags);
  const hasTags =
    messageTag &&
    (messageTag?.tag !== 'personal' || messageTag?.sub_tag !== 'null');

  const msgActions: MessageActionsData = {
    reply: {
      title: 'Reply',
      icon: 'Reply',
      condition: channelType !== ChannelTypeEnum.PRINCIPAL,
      onPress: () =>
        dispatch(updateSelectedMessage({ action: 'reply', envelope })),
    },
    forward: {
      title: 'Forward',
      icon: 'Forward',
      condition:
        channelType === ChannelTypeEnum.CUSTOMERTHREAD
          ? ![
              MessageType.ORDER,
              MessageType.INVOICE,
              MessageType.PAYMENT,
              MessageType.ISSUE,
              MessageType.INVOICE_LIST,
            ].includes(messageType)
          : ([ChannelTypeEnum.PRINCIPAL] as string[]).includes(channelType),
      onPress: () =>
        dispatch(updateSelectedMessage({ action: 'forward', envelope })),
    },
    addTag: {
      title: 'Add Tag',
      icon: 'Tag',
      condition: !messageTag && !isOwn && !isWeb(),
      onPress: () => {
        if (isWeb()) {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.TAG_MANAGEMENT,
              msgEnvolope: envelope,
            })
          );
        } else {
          dispatch(updateSelectedMessage({ action: 'modify_tags', envelope }));
        }
      },
    },
    modifyTag: {
      title: 'Modify Tags',
      icon: 'Tag',
      condition: hasTags && !isOwn,
      onPress: () => {
        if (isWeb()) {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.TAG_MANAGEMENT,
              msgEnvolope: envelope,
            })
          );
        } else {
          dispatch(updateSelectedMessage({ action: 'modify_tags', envelope }));
        }
      },
    },
    issue: {
      title: 'Issue',
      icon: 'Issue',
      condition:
        channelType !== ChannelTypeEnum.ISSUETHREAD &&
        channelType === ChannelTypeEnum.CUSTOMERTHREAD &&
        status &&
        !hasThread,
      onPress: () =>
        dispatch(updateSelectedMessage({ action: 'issue', envelope })),
    },
    copy: {
      title: 'Copy',
      icon: 'Copy',
      condition:
        Boolean(editedText || text) && (editedText || text)?.length !== 0,
      onPress: () =>
        handleCopy(editedText || text || '').then(() => {
          showToastMessage({
            title: 'Message copied',
            message: 'Message has been successfully copied to clipboard',
            status: 'success',
          });
        }),
    },
    parse: {
      title: 'Parse',
      icon: fileParseLoading ? 'Spinner' : 'Copy',
      condition:
        isArray(media) &&
        media.some(
          (x) =>
            x.cntType.includes('image') ||
            x.cntType.includes('pdf') ||
            ImageFileExtentions.includes(x.cntType)
        ),
      onPress: () => onParseFile(fileSource, contentType, onParseFileSuccess),
    },
    info: {
      title: 'Message Info',
      icon: 'InfoIcon',
      condition: isOwn,
      onPress: () =>
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.MESSAGE_INFO,
            msgEnvolope: envelope,
          })
        ),
    },
    delete: {
      title: 'Delete',
      icon: 'Delete',
      condition:
        isOwn &&
        msgThreads.length === 0 &&
        !(
          [
            ChannelTypeEnum.CUSTOMERTHREAD,
            ChannelTypeEnum.PRINCIPAL,
          ] as string[]
        ).includes(channelType),
      onPress: () =>
        dispatch(updateSelectedMessage({ action: 'delete', envelope })),
    },
  };

  return { msgActions, actionsLoading: fileParseLoading, messageTag };
};
