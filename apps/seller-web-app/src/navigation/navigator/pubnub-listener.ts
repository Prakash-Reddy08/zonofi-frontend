import {
  AddInfoChannelInfo,
  ChannelDetails,
  MessageEnvelope,
  MessagePayload,
  UserData,
  addUserMetaData,
  dispatch,
  getAllMessages,
  getAllUsersMetaData,
  getCurrentChannelId,
  getSelectedPrincipalAccount,
  getTypingIndicators,
  getUnreadMesssageCount,
  getWorkspaceId,
  removeChannel,
  updateTypingIndicator,
  updateUnreadMessageCount,
  upsertChannel,
  upsertMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { ChannelTypeEnum, MessageType, PnGcmMessageType } from '@zonofi/shared';
import Pubnub, {
  BaseObjectsEvent,
  MessageActionEvent,
  PresenceEvent,
  SignalEvent,
  StatusEvent,
} from 'pubnub';
import { useCallback, useEffect, useMemo } from 'react';
import { getPresignedUrl } from '@zonofi/comms-helpers';
import _, { cloneDeep, set as setDeep } from 'lodash';
import { setMessageDelivered } from '@zonofi/communication-components';

export const usePubnubListener = (pubnub: Pubnub) => {
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId || '';
  const loggedInUserType = useGetLoggedInUserType();
  const usersMeta = useAppSelector(getAllUsersMetaData);
  const requestMissingUser = (user: UserData) => {
    dispatch(addUserMetaData(user));
  };
  const messages = useAppSelector(getAllMessages);
  const setMessages = (message: MessageEnvelope) => {
    dispatch(upsertMessage(message));
  };
  const channel = useAppSelector(getCurrentChannelId);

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
          msg.type = _.camelCase(msg.type) as MessageType;
          message.message = msg;

          if (!usersMeta?.[message.publisher] && message.message.user)
            requestMissingUser(message.message.user);

          setMessages(message as MessageEnvelope);

          if (message.channel !== channel) {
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

          setMessageDelivered(pubnub, message as MessageEnvelope);
        }
      } catch (e) {
        console.error(e);
      }
    },
    [channel, pubnub, sellerWorkspaceId, unReadMessagesCount, usersMeta]
  );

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

  const typingIndicators = useAppSelector(getTypingIndicators);
  const setTypingIndicator = useCallback(
    (indicators: { [chnlId: string]: { [userId: string]: string | null } }) => {
      dispatch(updateTypingIndicator(indicators));
    },
    []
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
      // console.log(event);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleObjectsEvent = useCallback((event: BaseObjectsEvent) => {
    try {
      const { channel, message } = event;
      const { data, type } = message;
      if (type === 'channel') {
        const { latestMessage, latestMessageTimeToken, isActive } =
          data?.['custom'] || {};
        const channelObj: Partial<ChannelDetails> = {
          id: channel,
          latestMessage,
          latestMessageTimeToken,
        };

        if (!_.isUndefined(isActive)) {
          channelObj.isActive = isActive;
        }

        dispatch(
          upsertChannel({
            [channel]: channelObj,
          })
        );
      }
      if (type === 'membership') console.log(event);
      if (type === 'uuid') console.log(event);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleStatusEvent = useCallback((event: StatusEvent) => {
    try {
      console.log(event);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const listener = useMemo(
    () => ({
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
      status: (e: StatusEvent) => handleStatusEvent(e),
    }),
    [
      handleAction,
      handleMessage,
      handleObjectsEvent,
      handlePresenceEvent,
      handleSignalEvent,
      handleStatusEvent,
    ]
  );

  useEffect(() => {
    if (pubnub)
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
  }, [pubnub, listener]);
};
