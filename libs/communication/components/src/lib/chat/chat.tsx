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
import _, { cloneDeep, set as setDeep } from 'lodash';
import { setMessageDelivered } from '../helpers';
import {
  dispatch,
  getAllMessages,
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
  upsertChannel,
  removeChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  AddInfoChannelInfo,
  updateChannelListForUnread,
  getIsUnreadSwitchEnabled,
} from '@zonofi/seller-rtk-store';
import { getPresignedUrl } from '@zonofi/comms-helpers';
import { ChannelTypeEnum, PnGcmMessageType } from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export interface ChatProps {
  children?: ReactNode;
  /** General theme to be used by the components.
   * Exact looks can be tweaked later on with the use of CSS variables. */
  theme?: Themes;
  /** Current channel to display the messages and members from. */
  currentChannel: string;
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
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId || '';
  const loggedInUserType = useGetLoggedInUserType();
  /**
   * Destructure props to easily pass them to dependency arrays
   */

  const { currentChannel, children } = props;
  const isUnreadSwitchEnabled = useAppSelector(getIsUnreadSwitchEnabled);

  /**
   * Event handlers
   */

  React.useEffect(() => {
    if (isUnreadSwitchEnabled) {
      dispatch(
        updateChannelListForUnread({
          unReadMessagesCount,
          switchValue: isUnreadSwitchEnabled,
        })
      );
    }
  }, [unReadMessagesCount]);

  const handleMessage = useCallback(
    async (
      message: Required<
        Pick<MessageEnvelope, 'channel' | 'message' | 'timetoken' | 'publisher'>
      >
    ) => {
      try {
        const msg = message?.message as MessagePayload;
        const { cId, sId, chnType } = msg;

        if (msg?.pn_gcm) {
          const pnData = msg?.pn_gcm?.data;
          const { messageType, addInfo } = pnData;
          const { channelName, emojiId } = addInfo as AddInfoChannelInfo;

          if (sId === sellerWorkspaceId) {
            if (messageType === PnGcmMessageType.CHANNEL_MEMBER_CREATED) {
              dispatch(
                upsertChannel({
                  [cId]: {
                    id: cId,
                    channelName,
                    emojiId,
                    channelType: chnType,
                    latestMessage: channelName,
                    latestMessageTimeToken: Date.now() + '0000',
                    type:
                      chnType === 'C'
                        ? ChannelTypeEnum.CUSTOMERTHREAD
                        : chnType !== 'TH'
                        ? loggedInUserType === 'distributor'
                          ? ChannelTypeEnum.PRINCIPAL
                          : ChannelTypeEnum.CUSTOMER
                        : ChannelTypeEnum.ISSUETHREAD,
                  },
                })
              );
            } else if (
              messageType === PnGcmMessageType.CHANNEL_MEMBER_REMOVED
            ) {
              dispatch(removeChannel(cId));
            }
          }
        } else {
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

          if (!_.isString(msg.text)) msg.text = '';

          message.message = msg;

          if (!usersMeta?.[message.publisher] && message.message.user)
            requestMissingUser(message.message.user);

          setMessages(message);

          if (message.channel !== currentChannel) {
            dispatch(
              updateUnreadMessageCount({
                [message.channel]: {
                  count: (unReadMessagesCount[message.channel]?.count || 0) + 1,
                },
              })
            );
          }

          dispatch(
            upsertChannel({
              [message.channel]: {
                latestMessage: message.message.text || message.message.type,
                latestMessageTimeToken: message.timetoken as string,
              },
            })
          );

          setMessageDelivered(pubnub, message);
        }
      } catch (e) {
        console.error(e);
      }
    },
    [currentChannel, pubnub, sellerWorkspaceId, unReadMessagesCount, usersMeta]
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
      } catch (e) {
        console.error(e);
      }
    },
    [setTypingIndicator, typingIndicators, usersMeta]
  );

  const handlePresenceEvent = useCallback((event: PresenceEvent) => {
    try {
      console.log(event);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleObjectsEvent = useCallback((event: BaseObjectsEvent) => {
    try {
      if (event.message.type === 'membership') console.log(event);
      if (event.message.type === 'channel') console.log(event);
      if (event.message.type === 'uuid') console.log(event);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleAction = useCallback(
    (action: MessageActionEvent) => {
      try {
        const { channel, event } = action;
        const { type, value, actionTimetoken, messageTimetoken, uuid } =
          action.data;
        const messagesClone = cloneDeep(messages);
        const message = messagesClone[channel]?.find(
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
        if (type === 'deleted' && unReadMessagesCount[channel]?.count !== 0) {
          dispatch(
            updateUnreadMessageCount({
              [channel]: {
                count: unReadMessagesCount[channel].count - 1,
              },
            })
          );
        }
        setMessages(message);
      } catch (e) {
        console.error(e);
      }
    },
    [messages, unReadMessagesCount]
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
        // if (onFileProp) onFileProp(event);
      } catch (e) {
        console.error(e);
      }
    },
    [messages]
  );

  const handleStatusEvent = useCallback((event: StatusEvent) => {
    try {
      console.log(event);
    } catch (e) {
      console.error(e);
    }
  }, []);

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
      pubnub.addListener(listener);
    } catch (e) {
      console.error(e);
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
    userData.id,
  ]);

  /**
   * Lifecycle: add telemetry config to PubNub instance
   */

  // useEffect(() => {
  //   if (!pubnub) return;

  //   (pubnub as any)._config._addPnsdkSuffix(
  //     'chat-components',
  //     '__PLATFORM__/__VERSION__'
  //   );
  // }, [pubnub]);

  return (
    <div
      style={{
        flex: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {children}
    </div>
  );
};
