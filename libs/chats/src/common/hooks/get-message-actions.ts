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
  getWorkspaceId,
  store,
  updateSelectedMessage,
  useGetLoggedInUserType,
  useParseFileMutation,
} from '@zonofi/seller-rtk-store';
import { isOwnMessage } from '../functions';
import { isUndefined } from 'lodash';
import { MessageActionsData } from '../components';
import Clipboard from '@react-native-clipboard/clipboard';
import axios from 'axios';
import { useEffect } from 'react';

const handleCopy = async (text: string) => {
  Clipboard.setString(text);
};

export const useGetMessageActionsMap = (envelope: MessageEnvelope) => {
  const [parseFile, parseResponse] = useParseFileMutation();
  const { message, actions, channel } = envelope || {};
  const {
    text,
    type,
    sType,
    sId,
    template,
    media = [],
    fileUrl,
  } = message || {};
  const messageType = type === MessageType.ISSUE ? sType || type : type;
  const currentChannel = getAllChannelsAndThreads(store.getState())?.[
    channel || ''
  ];
  const userData = getUserData(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const { inviteUserType = '' } = userData || {};
  const loggedInUser = useGetLoggedInUserType();

  const {
    type: channelType,
    status = false,
    sellerWorkspaceId,
  } = currentChannel || {};

  const isOwn = isOwnMessage(sId, currentChannel);

  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const msgThreads = Object.values(actions?.['thread'] || {});

  const ownThread =
    msgThreads.flatMap((x) => x).find((val) => isOwnMessage(val.uuid)) || false;

  const onParseFile = async () => {
    try {
      let data;
      if (media[0]?.path) {
        const checkText = 'base64,';
        const index = media[0]?.path.indexOf(checkText);
        const mediaData = media[0]?.path.slice(index + checkText.length);
        const byteCharacters = Buffer.from(mediaData, 'base64').toString(
          'binary'
        );
        const byteArrays = [];
        const sliceSize = 1024;
        for (
          let offset = 0;
          offset < byteCharacters.length;
          offset += sliceSize
        ) {
          const slice = byteCharacters.slice(offset, offset + sliceSize);
          const byteNumbers = new Array(slice.length);
          for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          byteArrays.push(byteArray);
        }
        data = new Blob(byteArrays, { type: media[0].cntType });
      } else {
        const fileSource = fileUrl || media[0]?.cUrl || '';
        const response = await axios.get(fileSource, {
          method: 'GET',
          responseType: 'blob',
        });
        data = response.data;
      }
      const formData = new FormData();
      formData.append('file', data);
      parseFile({
        sellerWorkspaceId: sellerWorkspaceId || workspaceId,
        body: formData,
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (parseResponse?.status && parseResponse.data) {
      handleCopy(parseResponse.data);
    }
  }, [parseResponse]);

  const msgActions: MessageActionsData = {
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
          : channelType !== ChannelTypeEnum.PRINCIPAL,
      onPress: () =>
        dispatch(updateSelectedMessage({ action: 'forward', envelope })),
    },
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
    parse: {
      title: 'Parse',
      icon: parseResponse.isLoading ? 'Spinner' : 'Copy',
      condition: media.some(
        (x) =>
          x.cntType.includes('image') ||
          x.cntType.includes('pdf') ||
          ImageFileExtentions.includes(x.cntType)
      ),
      onPress: onParseFile,
    },
  };

  return { msgActions, actionsLoading: parseResponse.isLoading };
};
