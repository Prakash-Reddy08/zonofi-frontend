import {
  ChatActionType,
  ImageFileExtentions,
  isWeb,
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
import { MessageTagKeyProps } from './get-message-data';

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

    let messageTag: MessageTagKeyProps | undefined;
  if (envelope?.actions?.tags) {
    // Get all tags with their timetokens
    const tagEntries = Object.entries(envelope.actions.tags).map(
      ([key, actions]) => ({
        key,
        timetoken: actions[0]?.actionTimetoken || 0,
      })
    );
    // Sort by timetoken in descending order and get the latest tag
    const latestTag = tagEntries.sort(
      (a, b) => Number(b.timetoken) - Number(a.timetoken)
    )[0];

    if (latestTag) {
      messageTag = JSON.parse(latestTag.key) as MessageTagKeyProps;
    }
  }



  const hasTags = (messageTag?.tag !== 'personal' ||
    messageTag?.sub_tag !== 'null') 

    console.log(hasTags, message?.text ,' ============> this is tag entries test');


  const msgActions: MessageActionsData = {
    copy: {
      title: 'Copy',
      icon: 'Copy',
      condition:
        [MessageType.TEXT, MessageType.MEDIA].includes(messageType) &&
        (editedText || text)?.length !== 0,
      onPress: () =>
        handleCopy(editedText || text || '').then(() => {
          showToastMessage({
            title: 'Message copied',
            message: 'Message has been successfully copied to clipboard',
            status: 'success',
          });
        }),
    },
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
    parse: {
      title: 'Parse',
      icon: fileParseLoading ? 'Spinner' : 'Copy',
      condition: media.some(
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
    // updateTag: {
    //   title: 'Modify Tags',
    //   icon: 'Tag',
    //   condition: hasTags,
    //   onPress: () => {
    //      dispatch(
    //       updateChatActionDrawer({
    //         open: true,
    //         type: ChatActionType.TAG_MANAGEMENT,
    //         msgEnvolope: envelope,
    //       })
    //      )
    //   }
    // },
    // star: {
    //   title: '',
    //   icon: '',
    //   condition: false,
    // },
    // pin: {
    //   title: '',
    //   icon: '',
    //   condition: false,
    // },
  };

  return { msgActions, actionsLoading: fileParseLoading, messageTag };
};
