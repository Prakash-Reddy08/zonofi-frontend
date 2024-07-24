import {
  ImageFileExtentions,
  MessageEnvelope,
  MessageType,
} from '@zonofi/common';
import {
  ChannelTypeEnum,
  dispatch,
  getAllChannelsAndThreads,
  getUserData,
  store,
  updateSelectedMessage,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isOwnMessage } from '../functions';
import { isUndefined } from 'lodash';
import {
  MessageActionInterface,
  MessageActionKeys,
  MessageActionsData,
} from '../components';
import Clipboard from '@react-native-clipboard/clipboard';

const handleCopy = async (text: string) => {
  Clipboard.setString(text);
};

export const useGetMessageActionsMap = (
  envelope: MessageEnvelope
): MessageActionsData => {
  const { message, actions, channel } = envelope || {};
  const { text, type, sType, sId, template, media = [] } = message || {};
  const messageType = type === MessageType.ISSUE ? sType || type : type;
  const currentChannel = getAllChannelsAndThreads(store.getState())?.[
    channel || ''
  ];
  const userData = getUserData(store.getState());
  const { inviteUserType = '' } = userData || {};
  const loggedInUser = useGetLoggedInUserType();

  const { type: channelType, status = false } = currentChannel || {};

  const isOwn = isOwnMessage(sId, currentChannel);

  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const msgThreads = Object.values(actions?.['thread'] || {});

  const ownThread =
    msgThreads.flatMap((x) => x).find((val) => isOwnMessage(val.uuid)) || false;

  const msgActions: Record<MessageActionKeys, MessageActionInterface> = {
    copy: {
      title: 'Copy',
      icon: 'Copy',
      condition:
        [MessageType.TEXT, MessageType.MEDIA].includes(messageType) &&
        (editedText || text)?.length !== 0,
      onPress: () => handleCopy(editedText || text || ''),
    },
    // edit: {
    //   title: 'Edit',
    //   icon: 'Edit',
    //   condition: false,
    // },
    reply: {
      title: 'Reply',
      icon: 'Reply',
      condition: channelType !== ChannelTypeEnum.PRINCIPAL,
      onPress: () =>
        dispatch(updateSelectedMessage({ action: 'reply', envelope })),
    },
    // forward: {
    //   title: 'Forward',
    //   icon: 'Forward',
    //   condition:
    //     (!isIssue && channelType === ChannelTypeEnum.CUSTOMER) ||
    //     (channelType === ChannelTypeEnum.CUSTOMERTHREAD &&
    //       !isUndefined(template) &&
    //       loggedInUser !== 'distributor') ||
    //     (
    //       [ChannelTypeEnum.ISSUETHREAD, ChannelTypeEnum.GROUPTHREAD] as string[]
    //     ).includes(channelType),
    //   onPress: function (): void {
    //     throw new Error('Function not implemented.');
    //   },
    // },
    // thread: {
    //   title: '',
    //   icon: '',
    //   condition: false,
    // },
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
    // parse: {
    //   title: 'Parse',
    //   icon: 'Copy',
    //   condition: media.some(
    //     (x) =>
    //       x.cntType.includes('image') ||
    //       x.cntType.includes('pdf') ||
    //       ImageFileExtentions.includes(x.cntType)
    //   ),
    //   onPress: function (): void {
    //     throw new Error('Function not implemented.');
    //   },
    // },
  };

  return msgActions;
};
