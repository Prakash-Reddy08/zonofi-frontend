import {
  Media,
  MessageEnvelope,
  MessageType,
  PnGcmMessageType,
} from '@zonofi/common';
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
import { BaseObjectsEvent, MessageActionEvent } from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useRef, useMemo } from 'react';
import {
  formatChannelMetaData,
  getPresignedUrl,
  updateLastVisitTimetoken,
} from '../functions';
import { useSetMessageStatus } from './set-message-status';
import { ChannelMetaData } from '../types';

const BATCH_SIZE = 5;
const DEBOUNCE_DELAY = 300;

export const usePubnubListener = () => {
  const pubnub = usePubNub();
  const allChannels = getAllChannelsAndThreads(store.getState());
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const loggedInUserType = useGetLoggedInUserType();
  const currentChannel = useAppSelector(getCurrentChannelId);
  const { setMessageDelivered } = useSetMessageStatus();

  const batchQueueRef = useRef<MessageEnvelope[]>([]);
  const debounceTimerRef = useRef<NodeJS.Timeout>();

  // Memoized channel type determination
  const getChannelType = useCallback(
    (chnType: string) => {
      if (chnType === 'C') return ChannelTypeEnum.CUSTOMERTHREAD;
      if (chnType !== 'TH') {
        return loggedInUserType === 'distributor'
          ? ChannelTypeEnum.PRINCIPAL
          : ChannelTypeEnum.CUSTOMER;
      }
      return ChannelTypeEnum.ISSUETHREAD;
    },
    [loggedInUserType]
  );

  // Process media files in parallel
  const processMediaFiles = useCallback(
    async (media: Media[], channelId: string, messageId: string) => {
      try {
        return await Promise.all(
          media.map(async (file) => {
            const f = { name: file.name, cntType: file.cntType };
            const presignedUrl = await getPresignedUrl(
              channelId,
              messageId,
              f,
              'get'
            );
            return { ...file, cUrl: presignedUrl };
          })
        );
      } catch (error) {
        console.error('Error processing media files:', error);
        return media;
      }
    },
    []
  );

  // Batch process messages
  const processBatchQueue = useCallback(async () => {
    if (batchQueueRef.current.length === 0) return;

    const messages = [...batchQueueRef.current];
    batchQueueRef.current = [];

    try {
      await Promise.all(
        messages.map(async (envelope) => {
          dispatch(upsertMessage(envelope));
          setMessageDelivered(envelope);
        })
      );
    } catch (error) {
      console.error('Error processing message batch:', error);
    }
  }, [setMessageDelivered]);

  // Handle PubNub messages
  const handleMessage = useCallback(
    async (
      envelope: Required<
        Pick<MessageEnvelope, 'channel' | 'message' | 'timetoken' | 'publisher'>
      >
    ) => {
      try {
        const { message, channel, timetoken } = envelope;
        const {
          chnType = '',
          pn_gcm,
          media = [],
          _id: msgId,
          text = '',
          type,
          cId = '',
          data,
        } = message || {};

        if (pn_gcm) {
          const { messageType, addInfo } = pn_gcm.data;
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
                  type: getChannelType(chnType),
                },
              })
            );
          } else if (messageType === PnGcmMessageType.CHANNEL_MEMBER_REMOVED) {
            dispatch(removeChannel(cId));
          }
          return;
        }

        // Process media if present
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

          message.media = await processMediaFiles(media, channelId, messageId);
        }

        message.text = isString(message.text) ? message.text : '';
        envelope.message = message;

        // Add to batch queue
        batchQueueRef.current.push(envelope as MessageEnvelope);

        if (batchQueueRef.current.length >= BATCH_SIZE) {
          await processBatchQueue();
        } else if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = setTimeout(
            processBatchQueue,
            DEBOUNCE_DELAY
          );
        }

        // Update unread count and channel details
        if (channel !== currentChannel) {
          dispatch(
            updateUnreadMessageCount({
              [channel]: {
                count: (unReadMessagesCount[channel]?.count || 0) + 1,
              },
            })
          );
        } else {
          updateLastVisitTimetoken(pubnub, currentChannel);
        }

        const chnlDetails = allChannels?.[channel];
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
      } catch (error) {
        console.error('Error handling message:', error);
      }
    },
    [
      allChannels,
      currentChannel,
      getChannelType,
      processBatchQueue,
      processMediaFiles,
      pubnub,
      unReadMessagesCount,
    ]
  );

  // Handle message actions
  const handleAction = useCallback(
    (action: MessageActionEvent) => {
      try {
        const { channel, event, data } = action;
        const { type, value, actionTimetoken, messageTimetoken, uuid } = data;

        const channelMessagesSelector = getChannelMessages(channel);
        const channelMessages = channelMessagesSelector(store.getState());
        const messagesClone = cloneDeep(channelMessages);
        const message = messagesClone?.find(
          (m) => m.timetoken === messageTimetoken
        );

        if (!message) return;

        const actions = message?.actions?.[type]?.[value] || [];

        if (event === 'added') {
          const newActions = [...actions, { uuid, actionTimetoken }];
          setDeep(message, ['actions', type, value], newActions);
        } else if (event === 'removed') {
          const newActions = actions.filter(
            (a) => a.actionTimetoken !== actionTimetoken
          );
          if (newActions.length) {
            setDeep(message, ['actions', type, value], newActions);
          } else {
            delete message.actions?.[type]?.[value];
          }
        }

        if (type === 'deleted' && unReadMessagesCount[channel]?.count) {
          dispatch(
            updateUnreadMessageCount({
              [channel]: {
                count: unReadMessagesCount[channel].count - 1,
              },
            })
          );
        }

        dispatch(upsertMessage(message as MessageEnvelope));
      } catch (error) {
        console.error('Error handling action:', error);
      }
    },
    [unReadMessagesCount]
  );

  // const handleSignalEvent = useCallback((signal: SignalEvent) => {}, []);

  // const handlePresenceEvent = useCallback((event: PresenceEvent) => {}, []);

  // Handle objects events
  const handleObjectsEvent = useCallback(
    (event: BaseObjectsEvent) => {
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
      } catch (error) {
        console.error('Error handling objects event:', error);
      }
    },
    [loggedInUserType]
  );

  // const handleStatusEvent = useCallback((event: StatusEvent) => {}, []);

  // Memoize listener object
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
      objects: (e: BaseObjectsEvent) => handleObjectsEvent(e),
      // presence: (e: PresenceEvent) => handlePresenceEvent(e),
      // signal: (e: SignalEvent) => handleSignalEvent(e),
      // status: (e: StatusEvent) => handleStatusEvent(e),
    }),
    [handleMessage, handleAction, handleObjectsEvent]
  );

  // Setup and cleanup listeners
  useEffect(() => {
    if (pubnub) {
      try {
        pubnub.addListener(listener);
      } catch (error) {
        console.error('Error adding PubNub listener:', error);
      }
    }
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      if (pubnub?.removeListener) {
        pubnub.removeListener(listener);
      }
    };
  }, [pubnub, listener]);
};
