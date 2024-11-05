import { MessageEnvelope, MessageType, PnGcmMessageType } from '@zonofi/common';
import {
  AddInfoChannelInfo,
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getAllChannelsAndThreads,
  getChannelMessages,
  getCurrentChannelId,
  getUnreadMesssageCount,
  removeChannel,
  store,
  updateUnreadMessageCount,
  upsertChannel,
  upsertMessage,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { cloneDeep, isString, set as setDeep } from 'lodash';
import {
  BaseObjectsEvent,
  MessageActionEvent,
  PresenceEvent,
  SignalEvent,
  StatusEvent,
} from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useMemo } from 'react';
import {
  formatChannelMetaData,
  getPresignedUrl,
  updateLastVisitTimetoken,
} from '../functions';
import { useSetMessageStatus } from './set-message-status';
import { ChannelMetaData } from '../types';

export const usePubnubListener = () => {
  const pubnub = usePubNub();
  const allChannnels = getAllChannelsAndThreads(store.getState());
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const loggedInUserType = useGetLoggedInUserType();
  const currentChannel = useAppSelector(getCurrentChannelId);
  const { setMessageDelivered } = useSetMessageStatus();

  const handleMessage = useCallback(
    async (
      envelope: Required<
        Pick<MessageEnvelope, 'channel' | 'message' | 'timetoken' | 'publisher'>
      >
    ) => {
      try {
        const { message, channel, timetoken } = envelope;
        const {
          chnType,
          pn_gcm,
          media = [],
          _id: msgId,
          text = '',
          type,
          cId = '',
          data,
        } = message || {};

        if (pn_gcm) {
          const pnData = pn_gcm?.data;
          const { messageType, addInfo } = pnData;
          const { channelName, emojiId } = addInfo as AddInfoChannelInfo;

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
          } else if (messageType === PnGcmMessageType.CHANNEL_MEMBER_REMOVED) {
            dispatch(removeChannel(cId));
          }
        } else {
          if (media.length > 0) {
            const channelId = [MessageType.FORWARD, MessageType.ISSUE].includes(
              type
            )
              ? data?.channel
              : channel;
            const messageId = [MessageType.FORWARD, MessageType.ISSUE].includes(
              type
            )
              ? data?.messageId
              : msgId;

            const filePromises = media?.map(async (file) => {
              const f = { name: file.name, cntType: file.cntType };
              const presignedUrl = await getPresignedUrl(
                channelId,
                messageId,
                f,
                'get'
              );
              return { ...file, cUrl: presignedUrl };
            });
            const allFiles = await Promise.all(filePromises);
            message.media = allFiles;
          }

          if (!isString(message.text)) message.text = '';
          envelope.message = message;

          dispatch(upsertMessage(envelope as MessageEnvelope));

          if (channel !== currentChannel) {
            dispatch(
              updateUnreadMessageCount({
                [channel]: {
                  count: (unReadMessagesCount.get(channel)?.count ?? 0) - 1,
                },
              })
            );
          } else {
            updateLastVisitTimetoken(pubnub, currentChannel);
          }

          const chnlDetails = allChannnels?.[channel];

          dispatch(
            upsertChannel({
              [channel]: {
                latestMessage: text || type,
                latestMessageTimeToken: timetoken as string,
                ...(chnlDetails?.type === ChannelTypeEnum.ISSUETHREAD
                  ? {
                      totalMessageCount:
                        (chnlDetails?.totalMessageCount || 0) + 1,
                    }
                  : {}),
              },
            })
          );
          setMessageDelivered(envelope as MessageEnvelope);
        }
      } catch (e) {
        console.error(e);
      }
    },
    [currentChannel, loggedInUserType, unReadMessagesCount]
  );

  const handleAction = useCallback(
    (action: MessageActionEvent) => {
      try {
        const { channel, event } = action;
        const { type, value, actionTimetoken, messageTimetoken, uuid } =
          action.data;
        const channelMessagesSelector = getChannelMessages(channel);
        const channelMessages = channelMessagesSelector(store.getState());
        const messagesClone = cloneDeep(channelMessages);
        const message = messagesClone?.find(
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
        if (
          type === 'deleted' &&
          unReadMessagesCount.get(channel)?.count !== 0
        ) {
          dispatch(
            updateUnreadMessageCount({
              [channel]: {
                count: (unReadMessagesCount.get(channel)?.count ?? 0) - 1,
              },
            })
          );
        }
        dispatch(upsertMessage(message as MessageEnvelope));
      } catch (e) {
        console.error(e);
      }
    },
    [unReadMessagesCount]
  );

  const handleSignalEvent = useCallback((signal: SignalEvent) => {}, []);

  const handlePresenceEvent = useCallback((event: PresenceEvent) => {}, []);

  const handleObjectsEvent = useCallback((event: BaseObjectsEvent) => {
    try {
      const { channel, message } = event;
      const { data, type } = message;
      if (type === 'channel') {
        const channelMetadata = (data as any)?.['custom'] as ChannelMetaData;
        const channelObj: Partial<ChannelDetails> = formatChannelMetaData(
          channelMetadata,
          loggedInUserType === 'distributor'
        );

        dispatch(
          upsertChannel({
            [channel]: { ...channelObj, id: channel },
          })
        );
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleStatusEvent = useCallback((event: StatusEvent) => {}, []);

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
