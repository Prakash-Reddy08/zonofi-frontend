import React, { FC, Component, useEffect, useCallback, ReactNode } from 'react';
import {
  BaseObjectsEvent,
  FileEvent,
  MessageActionEvent,
  PresenceEvent,
  SignalEvent,
  StatusEvent,
} from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { RetryOptions, Themes, UserEntity } from '../types';
import { cloneDeep, set as setDeep } from 'lodash';
import { setMessageDelivered } from '../helpers';
import {
  dispatch,
  getAllMessages,
  getCurrentChannelId,
  getUserData,
  useAppSelector,
  MessageEnvelope,
  MessagePayload,
  updateTypingIndicator,
  getTypingIndicators,
  getAllUsersMetaData,
  UserData,
  addUserMetaData,
  upsertMessage,
  updateUnreadMessageCount,
  getUnreadMesssageCount,
  getCurrentThreadId,
  upsertThread,
} from '@zonofi/seller-rtk-store';
import { getPresignedUrl } from '@zonofi/comms-helpers';

export interface ChatProps {
  children?: ReactNode;
  /** General theme to be used by the components.
   * Exact looks can be tweaked later on with the use of CSS variables. */
  theme?: Themes;
  /** Current channel to display the messages and members from. */
  // currentChannel: string;
  /** Array of channels to subscribe to get events. Allows up to 50 channels. Setting this option will disable the auto subscription when switching the current channel. */
  channels?: string[];
  /** Array of channel groups to subscribe to get events. Allows up to 50 channel groups. Setting this option will disable the auto subscription when switching the current channel group. */
  channelGroups?: string[];
  /** Option to disable presence events when set to "false." OccupancyIndicator and MemberList components will only work with memberships in that case. */
  enablePresence?: boolean;
  /** Option to provide an external list of user metadata. It's used to display information about senders on MessageList and TypingIndicator. */
  users?: UserEntity[];
  /** Pass a callback function that will be called to get a User metadata in case it's not passed to the users option */
  getUser?: (userId: string) => UserEntity | Promise<UserEntity>;
  /** Option to define a timeout in seconds for typing indicators to hide after the last typed character. */
  typingIndicatorTimeout?: number;
  /** Options for automatic retries on errors. */
  retryOptions?: RetryOptions;
  /** Callback run on new messages. */
  onMessage?: (message: MessageEnvelope) => unknown;
  /** Callback run on signals. */
  onSignal?: (message: SignalEvent) => unknown;
  /** Callback run on message actions. */
  onMessageAction?: (event: MessageActionEvent) => unknown;
  /** Callback run on presence events. */
  onPresence?: (event: PresenceEvent) => unknown;
  /** Callback run on object events. */
  onUser?: (event: BaseObjectsEvent) => unknown;
  /** Callback run on object events. */
  onChannel?: (event: BaseObjectsEvent) => unknown;
  /** Callback run on object events. */
  onMembership?: (event: BaseObjectsEvent) => unknown;
  /** Callback run on file events. */
  onFile?: (event: FileEvent) => unknown;
  /** Callback run on status events. */
  onStatus?: (event: StatusEvent) => unknown;
  /** Callback run on any type of errors raised by the components. */
  onError?: (error: Error) => unknown;
  isThread?: boolean;
}

/**
 * Chat provider is used to configure various common options and feed the components with data.
 * It expects at least a "current" channel to display within components.
 *
 * Chat itself is supposed to be wrapped with a PubNubProvider component that is a part of the
 * PubNub React SDK. You should use it to pre-configure your PubNub instance. Please see Getting
 * Started page for details.
 */
export class Chat extends Component<ChatProps> {
  constructor(props: ChatProps) {
    super(props);
    this.state = { error: null };
  }

  static defaultProps = {
    channels: [],
    channelGroups: [],
    theme: 'light' as const,
    enablePresence: true,
    typingIndicatorTimeout: 10,
    users: [],
    retryOptions: {
      maxRetries: 1,
      timeout: 0,
      exponentialFactor: 1,
    },
    onError: (): void => void 0,
    isThread: false,
  };

  static getDerivedStateFromError(error: Error): { error: Error } {
    return { error };
  }

  override componentDidCatch(error: Error): void {
    if (this.props.onError) this.props.onError(error);
  }

  override render(): JSX.Element {
    return <ChatInternal {...this.props} />;
  }
}

/**
 *
 *  Internal Chat wrapper with all business logic
 *
 */
export const ChatInternal: FC<ChatProps> = (props: ChatProps) => {
  const pubnub = usePubNub();
  const userData = useAppSelector(getUserData);
  const messages = useAppSelector(getAllMessages);
  const setMessages = (message: MessageEnvelope) => {
    dispatch(upsertMessage(message));
  };
  const selectedChannelId = useAppSelector(getCurrentChannelId);
  const selectedThreadId = useAppSelector(getCurrentThreadId);
  const typingIndicators = useAppSelector(getTypingIndicators);
  const setTypingIndicator = useCallback(
    (indicators: { [chnlId: string]: { [userId: string]: string | null } }) => {
      dispatch(updateTypingIndicator(indicators));
    },
    []
  );
  const usersMeta = useAppSelector(getAllUsersMetaData);
  const requestMissingUser = (user: UserData) => {
    dispatch(addUserMetaData(user));
  };
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);

  /**
   * Destructure props to easily pass them to dependency arrays
   */

  const {
    isThread,
    children: childrenProp,
    // theme = 'light',
    // currentChannel: currentChannelProp,
    // channels: channelsProp = [],
    // channelGroups: channelGroupsProp = [],
    // users: usersProp = [],
    // getUser: getUserProp,
    // typingIndicatorTimeout = 10,
    retryOptions: retryOptionsProp,
    onMessage: onMessageProp,
    onSignal: onSignalProp,
    onMessageAction: onMessageActionProp,
    onPresence: onPresenceProp,
    onUser: onUserProp,
    onChannel: onChannelProp,
    onMembership: onMembershipProp,
    onFile: onFileProp,
    onStatus: onStatusProp,
    onError: onErrorProp = () => null,
  } = props;

  /**
   * Helpers
   */

  const retryOnError = useCallback(
    async <T,>(fn: () => Promise<T>): Promise<T | undefined> => {
      const { maxRetries, timeout, exponentialFactor } =
        retryOptionsProp as RetryOptions;
      for (let i = 0; i < maxRetries; i++) {
        try {
          return await fn();
        } catch (error) {
          if (maxRetries === i + 1) throw error;
          await new Promise((resolve) =>
            setTimeout(resolve, timeout * exponentialFactor ** i)
          );
        }
      }
    },
    [retryOptionsProp]
  );

  /**
   * Event handlers
   */

  const handleMessage = useCallback(
    async (
      message: Required<
        Pick<MessageEnvelope, 'channel' | 'message' | 'timetoken' | 'publisher'>
      >
    ) => {
      try {
        const msg = message?.message as MessagePayload;
        if (msg?.media?.length) {
          const { media } = msg || {};
          const filePromises = media?.map(async (file) => {
            const presignedUrl = await getPresignedUrl(
              msg?._id,
              message?.channel,
              pubnub.getUUID(),
              file,
              'get'
            );
            return { ...file, cUrl: presignedUrl };
          });
          const allFiles = await Promise.all(filePromises);
          msg.media = allFiles;
        }
        message.message = msg;
        if (!usersMeta?.[message.publisher] && message.message.user)
          requestMissingUser(message.message.user);
        setMessages(message);

        if (
          message.channel !== selectedChannelId &&
          message.channel !== selectedThreadId
        ) {
          dispatch(
            updateUnreadMessageCount({
              [message.channel]: {
                count: unReadMessagesCount[message.channel].count + 1,
                type: isThread ? 'TH' : '',
              },
            })
          );
          if (isThread) {
            dispatch(
              upsertThread({
                [message.channel]: {
                  latestMessage: message.message.text || message.message.type,
                  latestMessageTimeToken: message.timetoken as string,
                },
              })
            );
          }
        }
        await setMessageDelivered(pubnub, message);

        if (onMessageProp) onMessageProp(message);
      } catch (e) {
        onErrorProp(e as Error);
      }
    },
    [
      isThread,
      onErrorProp,
      onMessageProp,
      pubnub,
      selectedChannelId,
      selectedThreadId,
      unReadMessagesCount,
      usersMeta,
    ]
  );

  const handleSignalEvent = useCallback(
    (signal: SignalEvent) => {
      try {
        if (['typing_on', 'typing_off'].includes(signal.message.type)) {
          if (!usersMeta?.[signal.publisher] && signal.message.user)
            requestMissingUser(signal.message.user);
          const indicatorsClone = cloneDeep(typingIndicators);
          const value =
            signal.message.type === 'typing_on' ? signal.timetoken : null;
          setDeep(indicatorsClone, [signal.channel, signal.publisher], value);
          setTypingIndicator(indicatorsClone);
        }

        if (onSignalProp) onSignalProp(signal);
      } catch (e) {
        onErrorProp(e as Error);
      }
    },
    [onErrorProp, onSignalProp, setTypingIndicator, typingIndicators, usersMeta]
  );

  const handlePresenceEvent = useCallback(
    (event: PresenceEvent) => {
      try {
        if (onPresenceProp) onPresenceProp(event);
      } catch (e) {
        onErrorProp(e as Error);
      }
    },
    [onPresenceProp, onErrorProp]
  );

  const handleObjectsEvent = useCallback(
    (event: BaseObjectsEvent) => {
      try {
        if (event.message.type === 'membership' && onMembershipProp)
          onMembershipProp(event);
        if (event.message.type === 'channel' && onChannelProp)
          onChannelProp(event);
        if (event.message.type === 'uuid' && onUserProp) onUserProp(event);
      } catch (e) {
        onErrorProp(e as Error);
      }
    },
    [onMembershipProp, onChannelProp, onUserProp, onErrorProp]
  );

  const handleAction = useCallback(
    (action: MessageActionEvent) => {
      try {
        if (!messages || !messages[action.channel]) return messages;

        const { channel, event } = action;
        const { type, value, actionTimetoken, messageTimetoken, uuid } =
          action.data;
        const messagesClone = cloneDeep(messages);
        const message = messagesClone[channel].find(
          (m) => m.timetoken === messageTimetoken
        );
        const actions = message?.actions?.[type]?.[value] || [];

        if (message && event === 'added') {
          const newActions = [...actions, { uuid, actionTimetoken }];
          setDeep(message, ['actions', type, value], newActions);
        }

        if (message && event === 'removed') {
          const newActions = actions.filter(
            (a) => a.actionTimetoken !== actionTimetoken
          );
          newActions.length
            ? setDeep(message, ['actions', type, value], newActions)
            : delete message.actions?.[type]?.[value];
        }
        setMessages(message);

        if (onMessageActionProp) onMessageActionProp(action);
      } catch (e) {
        onErrorProp(e as Error);
      }
    },
    [messages, onErrorProp, onMessageActionProp]
  );

  const handleFileEvent = useCallback(
    (event: FileEvent) => {
      try {
        const { file, message, ...payload } = event;
        const newMessage = {
          ...payload,
          message: { file, message },
          messageType: 4,
        };
        const messagesClone = cloneDeep(messages) || {};
        messagesClone[newMessage.channel] =
          messagesClone[newMessage.channel] || [];
        // messagesClone[newMessage.channel].push(newMessage);
        // setMessages(messagesClone);
        if (onFileProp) onFileProp(event);
      } catch (e) {
        onErrorProp(e as Error);
      }
    },
    [messages, onErrorProp, onFileProp]
  );

  const handleStatusEvent = useCallback(
    (event: StatusEvent) => {
      try {
        if (onStatusProp) onStatusProp(event);
      } catch (e) {
        onErrorProp(e as Error);
      }
    },
    [onStatusProp, onErrorProp]
  );

  /**
   * Lifecycle: load updateable props
   */

  // useEffect(() => {
  //   setUsersMeta(usersProp);
  // }, [usersProp, setUsersMeta]);

  // useEffect(() => {
  //   setTheme(themeProp);
  // }, [themeProp, setTheme]);

  // useEffect(() => {
  //   dispatch(updateCurrentChannel(currentChannelProp));
  // }, [currentChannelProp]);

  // useEffect(() => {
  //   setChannels(channelsProp);
  // }, [channelsProp, setChannels]);

  // useEffect(() => {
  //   setChannelGroups(channelGroupsProp);
  // }, [channelGroupsProp, setChannelGroups]);

  // useEffect(() => {
  //   setTypingIndicatorTimeout(typingIndicatorTimeoutProp);
  // }, [typingIndicatorTimeoutProp, setTypingIndicatorTimeout]);

  // useEffect(() => {
  //   setErrorFunction({ function: (error) => onErrorProp(error) });
  // }, [onErrorProp, setErrorFunction]);

  // useEffect(() => {
  //   setRetryFunction({ function: (fn) => retryOnError(fn) });
  // }, [retryOnError, setRetryFunction]);

  // useEffect(() => {
  //   if (getUserProp)
  //     setMissingUserCallback({
  //       function: (userId: string) => getUserProp(userId),
  //     });
  // }, [getUserProp, setMissingUserCallback]);

  /**
   * Lifecycle: use currentChannel for subscriptions when neither channels nor channelGroups is passed
   */

  // useEffect(() => {
  //   if (!currentChannel) return;
  //   if (
  //     !channels.includes(currentChannel) &&
  //     !channelsProp.length &&
  //     !channelGroupsProp.length
  //   ) {
  //     setChannels([...channels, currentChannel]);
  //   }
  // }, [
  //   currentChannel,
  //   channels,
  //   channelsProp.length,
  //   channelGroupsProp.length,
  //   setChannels,
  // ]);

  /**
   * Lifecycle: setup correct subscriptions based on channels and channelGroups
   */

  // useEffect(() => {
  //   if (!channels.length && !channelGroups.length) return;

  //   const currentSubscriptions = pubnub.getSubscribedChannels();
  //   const currentGroups = pubnub.getSubscribedChannelGroups();

  //   try {
  //     const newChannels = channels.filter(
  //       (c) => !currentSubscriptions.includes(c)
  //     );
  //     const oldChannels = currentSubscriptions.filter(
  //       (c) => !channels.includes(c)
  //     );

  //     const newGroups = channelGroups.filter((c) => !currentGroups.includes(c));
  //     const oldGroups = currentGroups.filter((c) => !channelGroups.includes(c));

  //     if (newChannels.length || newGroups.length) {
  //       pubnub.subscribe({
  //         channels: newChannels,
  //         channelGroups: newGroups,
  //         withPresence: enablePresenceProp,
  //       });
  //     }

  //     if (oldChannels.length || oldGroups.length) {
  //       pubnub.unsubscribe({
  //         channels: oldChannels,
  //         channelGroups: oldGroups,
  //       });
  //     }
  //   } catch (e) {
  //     onErrorProp(e as Error);
  //   }
  // }, [channels, channelGroups, enablePresenceProp, onErrorProp, pubnub]);

  /**
   * Lifecycle: setup event listeners
   */

  useEffect(() => {
    if (!pubnub) return;

    const listener = {
      message: (
        m: Required<
          Pick<
            MessageEnvelope,
            'channel' | 'message' | 'timetoken' | 'publisher'
          >
        >
      ) => handleMessage(m),
      messageAction: (m: MessageActionEvent) => handleAction(m),
      presence: (e: PresenceEvent) => handlePresenceEvent(e),
      objects: (e: BaseObjectsEvent) => handleObjectsEvent(e),
      signal: (e: SignalEvent) => handleSignalEvent(e),
      file: (e: FileEvent) => handleFileEvent(e),
      status: (e: StatusEvent) => handleStatusEvent(e),
    };

    try {
      const channelGroup = `${userData?.id}_CGD`;
      const inboundChannel = `${userData?.id}_inbound_v1`;
      pubnub.subscribe({
        channels: [`${userData?.id}_zonofi_alerts`, inboundChannel],
        channelGroups: [channelGroup],
        withPresence: true,
      });
      pubnub.addListener(listener);
    } catch (e) {
      onErrorProp(e as Error);
    }

    return () => {
      if (pubnub && pubnub.removeListener) {
        pubnub.removeListener(listener);
      }
    };
  }, [
    pubnub,
    handleMessage,
    handleAction,
    handlePresenceEvent,
    handleObjectsEvent,
    handleSignalEvent,
    handleFileEvent,
    handleStatusEvent,
    onErrorProp,
    userData?.id,
  ]);

  /**
   * Lifecycle: add telemetry config to PubNub instance
   */

  useEffect(() => {
    if (!pubnub) return;
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    (pubnub as any)._config._addPnsdkSuffix(
      'chat-components',
      '__PLATFORM__/__VERSION__'
    );
  }, [pubnub]);

  return <>{childrenProp}</>;
};
