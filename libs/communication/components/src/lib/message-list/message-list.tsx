import { ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { usePubNub } from 'pubnub-react';
import {
  UserEntity,
  FileAttachment,
  ProperFetchMessagesResponse,
  UserData,
} from '../types';
import { usePrevious, isFilePayload, setMessageDelivered } from '../helpers';
import { MessageType } from '@zonofi/shared';
import {
  MessageEnvelope,
  MessagePayload,
  addUserMetaData,
  dispatch,
  getAllUsersMetaData,
  getCurrentChannelId,
  getCurrentChannelMessages,
  getCurrentChannelPagination,
  getCurrentThreadId,
  updateChannelPagination,
  updateMessagesByChannelId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getPresignedUrl } from '@zonofi/comms-helpers';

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
  fileRenderer?: (file: FileAttachment) => JSX.Element;
  /** This option only works when you use either `messageRenderer` or `bubbleRenderer`. It allows you to apply one of the custom renderers only to the messages selected by the filter. */
  filter?: (message: MessageEnvelope) => boolean;
  isThread?: boolean;
}

/**
 * Fetches historical messages using the scrolling pagination pattern and subscribes to the current
 * channel to stay up to date with new messages.
 *
 * It also displays data in an interactive list, including
 * user names, avatars, the time when a message was sent, and attachments (links, images) and allows to react to
 * messages with emojis and to show those reactions immediately.
 */
export const useMessageListCore = (props: CommonMessageListProps) => {
  const pubnub = usePubNub();
  const { isThread } = props;

  const channel = useAppSelector(getCurrentChannelId);
  const thread = useAppSelector(getCurrentThreadId);
  const currentChannel = useMemo(
    () => (isThread ? thread : channel),
    [channel, isThread, thread]
  );
  const prevChannel = usePrevious(currentChannel);
  const users = useAppSelector(getAllUsersMetaData);
  const requestMissingUser = (user: UserData) => {
    dispatch(addUserMetaData(user));
  };

  const messages = useAppSelector(getCurrentChannelMessages(currentChannel));
  const setMessages = useCallback(
    (messages: MessageEnvelope[]) => {
      dispatch(
        updateMessagesByChannelId({ channelId: currentChannel, messages })
      );
    },
    [currentChannel]
  );
  const prevMessages = usePrevious(messages);
  const paginationEnd = useAppSelector(
    getCurrentChannelPagination(currentChannel)
  );
  const setPaginationEnd = useCallback(
    (value: boolean) => {
      dispatch(
        updateChannelPagination({
          channelId: currentChannel,
          pagination: value,
        })
      );
    },
    [currentChannel]
  );

  const [scrolledBottom, setScrolledBottom] = useState(true);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [fetchingMessages, setFetchingMessages] = useState(false);
  const [reactingToMessage, setReactingToMessage] = useState(null);
  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const [initMessagesLoaded, setInitMessagesLoaded] = useState({});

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

  const isOwnMessage = (uuid: string) => {
    return pubnub.getUUID() === uuid;
  };

  /*
  /* Commands
  */
  const fetchFileUrl = useCallback(
    async (envelope: MessageEnvelope) => {
      if (isFilePayload(envelope.message)) {
        const message = envelope?.message as unknown as MessagePayload;
        if (message?.media?.length) {
          const { media } = message || {};
          try {
            const filePromises = media?.map(async (file) => {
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
            return null;
          }
        }
        envelope.message = message;
      }
      return envelope;
    },
    [pubnub]
  );

  const updateMessage = useCallback(
    async (m: MessageEnvelope) => {
      if (m?.actions?.['deleted']) return m;
      const { message } = m;
      if (!message.type) return m;
      const { type } = message;
      if (type === MessageType.TEXT) return m;
      if ([MessageType.IMAGE, MessageType.FILE].includes(type))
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
    if (!props.fetchMessages || paginationEnd) return;
    setFetchingMessages(true);
    try {
      const options = {
        channels: [currentChannel],
        count: props.fetchMessages,
        start: (messages?.[0]?.timetoken as number) || undefined,
        includeMessageActions: true,
        includeMeta: true,
      };
      const response = (await pubnub.fetchMessages(
        options
      )) as ProperFetchMessagesResponse;
      const newMessages = await Promise.all(
        (response?.channels[currentChannel] || []).map((m) => {
          if (!users?.[m.uuid] && m.message.user)
            requestMissingUser(m.message.user);
          // const reactions = m.actions?.['reaction'];
          // if (reactions) {
          //   Object.values(reactions)
          //     .flat()
          //     .forEach((r) => {
          //       if (!users?.[r.uuid])
          //         requestMissingUser(r.uuid);
          //     });
          // }
          setMessageDelivered(pubnub, m);
          return updateMessage(m);
        }) as MessageEnvelope[]
      );
      const allMessages = [...messages, ...newMessages].sort(
        (a, b) => (a.timetoken as number) - (b.timetoken as number)
      );
      setMessages(allMessages);
      setPaginationEnd(
        !response.more &&
          (!allMessages.length || newMessages.length !== props.fetchMessages)
      );
    } catch (e) {
      console.error(e);
    } finally {
      setFetchingMessages(false);
    }
  }, [
    currentChannel,
    messages,
    paginationEnd,
    props.fetchMessages,
    pubnub,
    setMessages,
    setPaginationEnd,
    updateMessage,
    users,
  ]);

  const addReaction = async (
    reaction: string,
    messageTimetoken: string | number
  ) => {
    try {
      await pubnub.addMessageAction({
        channel: currentChannel,
        messageTimetoken: String(messageTimetoken),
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
    messageTimetoken,
    actionTimetoken
  ) => {
    try {
      await pubnub.removeMessageAction({
        channel: currentChannel,
        messageTimetoken,
        actionTimetoken,
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (!pubnub || !currentChannel) return;
    if (currentChannel === prevChannel) return;
    if (!initMessagesLoaded[currentChannel]) {
      fetchHistory().then(() => {
        setInitMessagesLoaded((curr) => ({ ...curr, [currentChannel]: true }));
      });
    }
  }, [
    currentChannel,
    fetchHistory,
    initMessagesLoaded,
    messages.length,
    prevChannel,
    pubnub,
  ]);

  useEffect(() => {
    if (!messages?.length || scrolledBottom) return;
    if (messages.length - prevMessages.length !== 1) return;
    if (
      Number(messages.slice(-1)[0]?.timetoken) >
      Number(prevMessages.slice(-1)[0]?.timetoken)
    )
      setUnreadMessages((unread) => unread + 1);
  }, [messages, prevMessages, scrolledBottom]);

  return {
    addReaction,
    channel: currentChannel,
    emojiPickerShown,
    fetchHistory,
    fetchingMessages,
    getTime,
    getUser,
    isOwnMessage,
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
    isThread,
  };
};
