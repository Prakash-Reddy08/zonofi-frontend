import { Media } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import { PnGcmMessageType } from '@zonofi/simulator-common/schema/message/enum';
import { WidgetMessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';

import {
  AddInfoChannelInfo,
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getAllChannelsAndThreads,
  getCurrentChannelId,
  getUnreadMesssageCount,
  getUserChannelGroups,
  getSenderUserId,
  getWorkspaceId,
  removeChannel,
  store,
  updateUnreadMessageCount,
  upsertChannel,
  upsertMessage,
  useAppSelector,
  useGetLoggedInUserType,
  updateShowTypingIndicator,
  updateMessagesByChannelId,
  getAllMessages,
  getCustomerChannelId,
} from '@zonofi/simulator-store';
import { cloneDeep, isString, set as setDeep } from 'lodash';
import { BaseObjectsEvent, MessageActionEvent } from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useMemo } from 'react';
import {
  formatChannelMetaData,
  // getPresignedUrl,
  isOwnMessage,
} from '../functions';
// import { useSetMessageStatus } from './set-message-status';
import { ChannelMetaData } from '../types';

export const usePubnubListener = () => {
  const pubnub = usePubNub();
  const allChannels = getAllChannelsAndThreads(store.getState());
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const loggedInUserType = useGetLoggedInUserType();
  const currentChannel = useAppSelector(getCurrentChannelId);
  const userId = useAppSelector(getSenderUserId);
  const channelGroups = useAppSelector(getUserChannelGroups);
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerChannelId = useAppSelector(getCustomerChannelId);

  // const { setMessageDelivered } = useSetMessageStatus();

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
            // const presignedUrl = await getPresignedUrl(
            //   channelId,
            //   messageId,
            //   f,
            //   'get'
            // );
            return { ...file, cUrl: '' };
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
  const processMessage = useCallback((envelope: WidgetMessageEnvelope) => {
    try {
      dispatch(upsertMessage(envelope));
      // setMessageDelivered(envelope);
    } catch (error) {
      console.error('Error processing message batch:', error);
    }
  }, []);

  // Handle PubNub messages
  const handleMessage = useCallback(
    async (
      envelope: Required<
        Pick<
          WidgetMessageEnvelope,
          'channel' | 'message' | 'timetoken' | 'publisher'
        >
      >
    ) => {
      // console.log('pubnub-listener Debug: handleMessage function: ', envelope);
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

        // Process media if present
        if (media.length > 0) {
          // const channelId = [MessageType.FORWARD, MessageType.ISSUE].includes(
          //   type
          // )
          //   ? data?.channel
          //   : channel;
          // const messageId = [MessageType.FORWARD, MessageType.ISSUE].includes(
          //   type
          // )
          //   ? data?.messageId
          //   : msgId;

          message.media = await processMediaFiles(media, channel, msgId);
        }

        message.text = isString(message.text) ? message.text : '';
        envelope.message = message;

        processMessage(envelope as WidgetMessageEnvelope);
        console.log('pubnub-listener Debug: message: ', message);
        const isMyMessage = isOwnMessage(message?.sId);
        // Update unread count and channel details
        // if (channel !== currentChannel) {
        //   dispatch(
        //     updateUnreadMessageCount({
        //       [channel]: {
        //         count: (unReadMessagesCount[channel]?.count || 0) + 1,
        //       },
        //     })
        //   );
        // } else
        if (isMyMessage) {
          dispatch(updateShowTypingIndicator(false));
        }

        // const chnlDetails = allChannels?.[channel];
        // dispatch(
        //   upsertChannel({
        //     [channel]: {
        //       latestMessage: text || type,
        //       latestMessageTimeToken: timetoken as string,
        //       ...(chnlDetails?.type === ChannelTypeEnum.ISSUETHREAD
        //         ? {
        //             totalMessageCount:
        //               (chnlDetails?.totalMessageCount || 0) + 1,
        //           }
        //         : {}),
        //     },
        //   })
        // );
      } catch (error) {
        console.error('Error handling message:', error);
      }
    },
    [
      allChannels,
      currentChannel,
      getChannelType,
      processMediaFiles,
      processMessage,
      pubnub,
      unReadMessagesCount,
    ]
  );

  // Handle message actions
  const handleAction = useCallback(
    (action: MessageActionEvent) => {
      console.log('pubnub-listener Debug: handleAction function: ', action);
      try {
        const { channel, event, data } = action;
        const { type, value, actionTimetoken, messageTimetoken, uuid } = data;

        const channelMessages = getAllMessages(store.getState());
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

        dispatch(upsertMessage(message as WidgetMessageEnvelope));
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
      console.log(
        'pubnub-listener Debug: handleObjectsEvent function: ',
        event
      );
      try {
        const { channel, message } = event;
        const { data, type } = message;

        if (type === 'channel') {
          const channelMetadata = (data as any)?.['custom'] as ChannelMetaData;
          const channelObj: Partial<ChannelDetails> =
            formatChannelMetaData(channelMetadata);
          const { sellerWorkspaceId } = channelObj;

          if (sellerWorkspaceId !== workspaceId) return;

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
            WidgetMessageEnvelope,
            'channel' | 'message' | 'timetoken' | 'publisher'
          >
        >
      ) => handleMessage(m),
      messageAction: (m: MessageActionEvent) => handleAction(m),
      // objects: (e: BaseObjectsEvent) => handleObjectsEvent(e),
      // presence: (e: PresenceEvent) => handlePresenceEvent(e),
      // signal: (e: SignalEvent) => handleSignalEvent(e),
      // status: (e: StatusEvent) => handleStatusEvent(e),
    }),
    [handleMessage, handleAction, handleObjectsEvent]
  );

  // Setup and cleanup listeners
  useEffect(() => {
    if (!pubnub || !userId) return () => {};

    try {
      pubnub.setUUID(userId);
      pubnub.addListener(listener);

      // if (channelGroups.length > 0) {
      pubnub.subscribe({
        channels: customerChannelId ? [customerChannelId] : [],
        channelGroups: [],
      });
      // }

      // Optional: You can log status when successfully connected
      // Make sure your listener has a status handler
    } catch (e) {
      console.error('Error in PubNub setup:', e);
    }

    return () => {
      try {
        pubnub.removeListener(listener);
        pubnub.unsubscribeAll();
      } catch (cleanupError) {
        console.error('Error during PubNub cleanup:', cleanupError);
      }
    };
  }, [pubnub, userId, channelGroups, listener]);
};
