import { ReactNode, useCallback, useEffect, useState } from 'react';
import { usePubNub } from 'pubnub-react';
import { UserEntity, ProperFetchMessagesResponse } from '../types';
import { usePrevious, isFilePayload, setMessageDelivered } from '../helpers';
import { MessageType, ChannelTypeEnum } from '@zonofi/shared';
import {
  MessageEnvelope,
  MessagePayload,
  UserData,
  addUserMetaData,
  dispatch,
  getAllUsersMetaData,
  getCurrentChannel,
  getCurrentChannelMessages,
  getCurrentChannelPagination,
  getUserData,
  getZoeyChannel,
  updateChannelPagination,
  updateMessagesByChannelId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getPresignedUrl } from '@zonofi/comms-helpers';
import _ from 'lodash';

export interface MessageRendererProps {
  isOwn: boolean;
  message: MessageEnvelope;
  time: string;
  editedText: string;
  user?: UserEntity;
}

export interface CommonMessageListProps {
  children?: ReactNode;
  /** Set this option to a non-zero value to enable fetching messages from the History API. This feature uses the infinite scrolling pattern and takes a maximum value of 25. */
  fetchMessages?: number;
  /** Option to enable rendering reactions that were added to messages. Make sure to also set up reactionsPicker when this option is enabled. */
  enableReactions?: boolean;
  /** Option to provide custom welcome messages to replace the default ones. Set to "false" to disable it. */
  welcomeMessages?: false | MessageEnvelope | MessageEnvelope[];
  /** Option to provide an extra actions renderer to add custom action buttons to each message. */
  extraActionsRenderer?: (message: MessageEnvelope) => JSX.Element;
  /** Option to provide a custom message item renderer if themes and CSS variables aren't enough. */
  messageRenderer?: (props: MessageRendererProps) => JSX.Element;
  /** Option to provide a custom message bubble renderer if themes and CSS variables aren't enough. */
  bubbleRenderer?: (props: MessageRendererProps) => JSX.Element;
  /** Option to provide a custom file renderer to change how images and other files are shown. */
  /** This option only works when you use either `messageRenderer` or `bubbleRenderer`. It allows you to apply one of the custom renderers only to the messages selected by the filter. */
  filter?: (message: MessageEnvelope) => boolean;

  isZoey?: boolean;
}

/**
 * Fetches historical messages using the scrolling pagination pattern and subscribes to the current
 * channel to stay up to date with new messages.
 *
 * It also displays data in an interactive list, including
 * user names, avatars, the time when a message was sent, and attachments (links, images) and allows to react to
 * messages with emojis and to show those reactions immediately.
 */
export const useMessageListCore = ({ isZoey }: CommonMessageListProps) => {
  const pubnub = usePubNub();
  const userId = useAppSelector(getUserData)?.id;
  const zoeyChannel = useAppSelector(getZoeyChannel) || `${userId}_inbound_v1`;
  const currentChannel = useAppSelector(getCurrentChannel);
  const channel = isZoey ? zoeyChannel : currentChannel?.id;
  const prevChannel = usePrevious(channel);
  const users = useAppSelector(getAllUsersMetaData);
  const requestMissingUser = (user: UserData) => {
    dispatch(addUserMetaData(user));
  };

  const messages = useAppSelector(getCurrentChannelMessages(channel));
  const setMessages = useCallback(
    (messages: MessageEnvelope[]) => {
      dispatch(updateMessagesByChannelId({ channelId: channel, messages }));
    },
    [channel]
  );
  const prevMessages = usePrevious(messages);
  const paginationEnd = useAppSelector(getCurrentChannelPagination(channel));
  const setPaginationEnd = useCallback(
    (value: boolean) => {
      dispatch(
        updateChannelPagination({
          channelId: channel,
          pagination: value,
        })
      );
    },
    [channel]
  );

  const [scrolledBottom, setScrolledBottom] = useState(true);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [fetchingMessages, setFetchingMessages] = useState(false);
  const [reactingToMessage, setReactingToMessage] = useState(null);
  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const [initMessagesLoaded, setInitMessagesLoaded] = useState<
    Record<string, boolean>
  >({});

  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  /*
  /* Helper functions
  */

  const getTime = (timestamp: number) => {
    const ts = String(timestamp);
    const date = new Date(parseInt(ts) / 10000);
    return date.toISOString();
    /* toLocaleTimeString internally uses Intl API if available
     * Otherwise the options passed to it will be ignored (e.g. on Android devices) */
  };

  const getUser = (uuid: string) => {
    return users?.[uuid];
  };

  /*
  /* Commands
  */
  const fetchFileUrl = useCallback(
    async (envelope: MessageEnvelope) => {
      if (isFilePayload(envelope.message)) {
        const message = envelope?.message as unknown as MessagePayload;
        if (message?.media?.length) {
          const { media = [] } = message || {};
          try {
            const filePromises = media.map(async (file) => {
              const presignedUrl = await getPresignedUrl(
                message?._id,
                envelope?.channel,
                pubnub.getUUID(),
                file,
                'get'
              );
              return { ...file, cUrl: presignedUrl };
            });
            const allFiles = await Promise.all(filePromises);
            message.media = allFiles;
          } catch (error) {
            console.error(error);
            return envelope;
          }
        }
        envelope.message = message;
      }
      return envelope;
    },
    [pubnub]
  );

  const updateMessage = useCallback(
    async (m: MessageEnvelope): Promise<MessageEnvelope> => {
      if (m?.actions?.['deleted']) return m;
      const { message } = m;
      if (!_.isString(message.text)) message.text = '';
      if (!message.type) return m;
      message.type = _.camelCase(message.type) as MessageType;
      const { type } = message;
      if (type === MessageType.TEXT) return m;
      if (type === MessageType.MEDIA || (message.media || [])?.length > 0)
        return fetchFileUrl(m);
      if (type === MessageType.FORWARD)
        return {
          ...m,
          message: {
            ...message,
            data: await updateMessage(message.data as MessageEnvelope),
          },
        };
      return m;
    },
    [fetchFileUrl]
  );

  const fetchHistory = useCallback(async () => {
    if (paginationEnd) return;
    setFetchingMessages(true);
    try {
      const options = {
        channels: [channel],
        count: 25,
        start: (messages?.[0]?.timetoken as number) || undefined,
        includeMessageActions: true,
        // includeMeta: true,
      };
      const response = (await pubnub.fetchMessages(
        options
      )) as ProperFetchMessagesResponse;
      const newMessages = await Promise.all(
        (response?.channels[channel] || []).map((m) => {
          if (!users?.[m.uuid || ''] && m.message.user)
            requestMissingUser(m.message.user);
          if (
            _.isUndefined(
              m.actions?.['status']?.['delivered'].find(
                (x) => x.uuid === userId
              )
            )
          )
            setMessageDelivered(pubnub, m);
          return updateMessage(m);
        }) as unknown as MessageEnvelope[]
      );
      const allMessages = [
        ...messages,
        ...newMessages.filter((m) => (isZoey ? m.message?.isZoey : true)),
      ].sort((a, b) => (a.timetoken as number) - (b.timetoken as number));
      setMessages(allMessages);
      setPaginationEnd(
        !response.more && (!allMessages.length || newMessages.length !== 25)
      );
    } catch (e) {
      console.error(e);
    } finally {
      setFetchingMessages(false);
    }
  }, [
    channel,
    messages,
    paginationEnd,
    pubnub,
    setMessages,
    setPaginationEnd,
    updateMessage,
    users,
  ]);

  const addReaction = async (reaction: string, messageTimetoken: string) => {
    try {
      await pubnub.addMessageAction({
        channel,
        messageTimetoken: messageTimetoken,
        action: {
          type: 'reaction',
          value: reaction,
        },
      });
    } catch (e) {
      console.error(e);
    }
  };

  const removeReaction = async (
    reaction: string,
    messageTimetoken: string,
    actionTimetoken: string
  ) => {
    try {
      await pubnub.removeMessageAction({
        channel,
        messageTimetoken,
        actionTimetoken,
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (!pubnub || !channel) return;
    if (channel === prevChannel) return;
    if (!initMessagesLoaded[channel]) {
      fetchHistory().then(() => {
        setInitMessagesLoaded((curr) => ({ ...curr, [channel]: true }));
      });
    }
  }, [
    channel,
    fetchHistory,
    initMessagesLoaded,
    messages.length,
    prevChannel,
    pubnub,
  ]);

  useEffect(() => {
    if (!messages?.length || scrolledBottom) return;
    if (messages.length - (prevMessages || [])?.length !== 1) return;
    if (
      Number(messages.slice(-1)[0]?.timetoken) >
      Number(prevMessages?.slice(-1)[0]?.timetoken)
    )
      setUnreadMessages((unread) => unread + 1);
  }, [messages, prevMessages, scrolledBottom]);

  return {
    addReaction,
    channel,
    emojiPickerShown,
    fetchHistory,
    fetchingMessages,
    getTime,
    getUser,
    messages,
    paginationEnd,
    prevChannel,
    prevMessages,
    pubnub,
    reactingToMessage,
    removeReaction,
    scrolledBottom,
    setEmojiPickerShown,
    setReactingToMessage,
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    users,
    initMessagesLoaded,
    isThread: threadTypes.includes(currentChannel?.type),
  };
};
