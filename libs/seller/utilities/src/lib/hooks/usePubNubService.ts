import {
  OldChannel,
  getUserData,
  addEvent,
  store,
  Event,
  updateLastMessageTimeToken,
  workspaceApi,
  updateMessagesWithoutChannelID,
  updateChannelsPropsById,
  dispatch,
  removeMessages,
  parseRemoveChannelMemberData,
  parseMakeMemberAsAdminData,
  getMessageById,
  getAllChannelIds,
  updateMediaItems,
  Message,
  PnGcm,
  MessageAdditionalInfo,
  PubNubMessage,
  WorkspaceMemberUpdateAdditionalInfo,
  customerChannelGroupsApi,
  getWorkspaceId,
  PubnubPayloadHistory,
  useLazyGetEventsQuery,
} from '@zonofi/seller-rtk-store';
import * as channelsOperations from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import {
  parseAndDispatchAddChannelMessages,
  parseAndDispatchDeleteChannelMessages,
  parsePubNubMessage,
  updateHistoryUnreadMessageCounts,
} from '../functions';
import {
  ChannelMessagesDeleteProps,
  ChannelMessagesUpdateOrAddProps,
} from '../types';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { MessageTypeEnum } from '@zonofi/shared';
import { useFCMService } from './useFCMService';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const channelGroup = `${user?.id}_CGD`;
  const inboundChannel = `${user?.id}_inbound_v1`;
  const { initializeAndDispatchFCMToken } = useFCMService();
  const [fetchEvents] = useLazyGetEventsQuery();

  const listener = {
    message: async (response: any) => {
      console.log(response, 'PUBNUB_RESPONSE');
      await processRealTimeMessages(response?.message, response?.timeToken);
    },
  };
  const addListenersAndSubscribers = async () => {
    console.log('PUBNUB_RESPONSE 1');
    pubNub.addListener(listener);

    pubNub.subscribe({
      channels: [`${user?.id}_zonofi_alerts`, inboundChannel],
      channelGroups: [channelGroup],
      withPresence: true,
    });
  };

  const updateUnreadMessageCounts = async () => {
    if (user) await updateHistoryUnreadMessageCounts(pubNub, user?.id);
  };

  const removeListenersAndSubscribers = () => {
    pubNub.removeListener(listener);
    pubNub.unsubscribeAll();
  };
  const processRealTimeMessages = async (
    message: PubNubMessage,
    timeToken: number
  ) => {
    try {
      console.log(message?.pn_gcm?.data?.messageType, 'PUBNUB_RESPONSE 2');
      await dispatch(updateLastMessageTimeToken(timeToken));

      return realTimeMessagesStack[message?.pn_gcm?.data?.messageType](
        message,
        timeToken
      );
    } catch (ex) {
      console.log(`${message?.pn_gcm?.data?.messageType} not handled`);
    }
  };

  const fetchWorkspace = async () => {
    await dispatch(
      workspaceApi.endpoints.getWorkspace.initiate(undefined, {
        forceRefetch: true,
      })
    );
  };
  const fetchCustomerChannels = async () => {
    const workspaceId = getWorkspaceId(store.getState());
    await dispatch(
      customerChannelGroupsApi.endpoints.getCustomerGroupChannels.initiate(
        { workspaceId },
        {
          forceRefetch: true,
        }
      )
    );
  };

  const processChannelMemberRemoved = (
    message: PubNubMessage,
    timeToken: number
  ) => {
    processTextMessages(message, timeToken);
    if (message.entity && user) {
      const channelData = parseRemoveChannelMemberData(
        message.entity?.cId,
        user?.id
      );
      channelData && dispatch(channelsOperations.updateChannel(channelData));
    }
  };

  const processTextMessages = async (
    message: PubNubMessage,
    timeToken: number
  ) => {
    if (user && message.entity) {
      if (['DEL1', 'DEL2'].includes(message.entity.sSts ?? '')) {
        dispatch(
          removeMessages({
            channelID: message.entity?.cId,
            ids: [message.entity?._id],
          })
        );
      }
      const validateAndDispatch = async (
        messages: Message[],
        channelId: string
      ) => {
        if (!_.isEmpty(messages)) {
          const messagesMap: Message[] = [];
          messages?.map((mes) => {
            const message = getMessageById(mes._id);
            if (!message || (message && message.cId !== mes.cId)) {
              messagesMap.push({
                ...mes,
                status: 'RCVD',
              });
            }
          });
          if (!_.isEmpty(messagesMap)) {
            await addChannelMessages(
              {
                channelID: channelId,
                messages: messagesMap,
                updateCount: true,
                userId: user?.id,
              },
              false,
              true
            );
          }
        }
      };

      const { messages, channels } = parsePubNubMessage(
        [message.entity],
        timeToken,
        user?.id,
        message.pn_gcm.data.messageType
      );

      await validateAndDispatch(
        messages.messages,
        channels[0].channelID || channels[0]?._id
      );
    }
  };
  const processTimeLineMessages = (message: PubNubMessage) => {
    if (message?.pn_gcm?.data?.workspace?.id) {
      dispatch(
        fetchEvents({
          workspaceId: message.pn_gcm.data.workspace.id,
          params: {
            startDate: moment().format('MM-DD-YYYY'),
            pageNo: 1,
          },
        })
      );
    }
  };

  const processChannelMemberUpdated = (
    message: PubNubMessage,
    timeToken: number
  ) => {
    processTextMessages(message, timeToken);
    const addInfo = message.pn_gcm.data
      .addInfo as WorkspaceMemberUpdateAdditionalInfo;
    if (addInfo.isAdmin && user) {
      const channelData = parseMakeMemberAsAdminData(
        addInfo?.channelId,
        user?.id
      );
      channelData && dispatch(channelsOperations.updateChannel(channelData));
    }
  };

  const getHistoryMessages = async (
    channel: OldChannel,
    payload: PubnubPayloadHistory,
    updateHistoryStates: (response: any) => void
  ) => {
    if (user) {
      await pubNub.fetchMessages(payload, async (status, response) => {
        updateHistoryStates(response);
        if (response && !_.isEmpty(response.channels)) {
          const channelData = filterHistoryMessages(
            response?.channels[channel?.id]
          );
          const { channels, messages, mediaItems } = parsePubNubMessage(
            channelData,
            channelData[0]?.timetoken,
            user.id
          );
          console.log(messages, 'RESSS_PUB');
          dispatch(
            updateMessagesWithoutChannelID({
              messages: messages.messages,
            })
          );
          dispatch(updateChannelsPropsById(channels));
          dispatch(updateMediaItems(mediaItems));
        }
      });
    }
  };

  const filterHistoryMessages = (response: any) => {
    //TODO: Time being stuff
    const channelData = response
      ?.filter(
        (x: any) => x.message?.entity?.isChannel || x.message?.entity?._v === 2
      )
      ?.map((y: any) => y.message.entity);

    const delIds: string[] = _.uniq(
      channelData.map((x: any) => {
        if (['DEL1', 'DEL2'].includes(x.sSts || x.storageStatus)) {
          return x._id;
        }
      })
    );
    return channelData?.filter((x: any) => !delIds.includes(x._id));
  };

  const processWorkspaceInvite = () => {
    //TODO: InviteOperations
  };
  const processWorkspaceMemberRemoved = () => {
    fetchWorkspace();
    //TODO: InviteOperations
  };
  const processChannelMemberCreated = async (
    message: PubNubMessage,
    timeToken: number
  ) => {
    await processTextMessages(message, timeToken);
    //fetchCustomerChannels();
    //await fetchWorkspace();
  };

  const addChannelMessages = async (
    args: ChannelMessagesUpdateOrAddProps,
    publish = true,
    receiver = false
  ) => {
    const processedArgs = parseAndDispatchAddChannelMessages(args, receiver);
    if (publish) {
      processedArgs?.messagesObj?.forEach((msg) => {
        publishMessage(msg);
      });
    }
  };

  const deleteChannelMessages = async (
    payload: ChannelMessagesDeleteProps,
    receiver = false
  ) => {
    if (user?.id) {
      parseAndDispatchDeleteChannelMessages(payload, user?.id, receiver);
      const messages = Object.values(payload.messagesMap);
      messages?.forEach((msg) => {
        publishMessage(msg);
      });
    }
  };

  const publishMessage = (entity: Message) => {
    if (!(entity?.chnType === 'C' || entity?.chnType === 'P')) {
      const pnGcm: PnGcm = {
        data: {
          notification: {
            body: entity.text ?? '',
            title: entity.user?.fName ?? '',
          },
          eventDate: moment().toDate().toDateString(),
          eventId: uuidv4(),
          messageType: MessageTypeEnum.TEXT_MESSAGE,
          addInfo: {
            channelId: entity.cId,
            type: entity.type,
            text: entity.text,
            senderId: entity.sId,
          } as MessageAdditionalInfo,
        },
        android: {
          priority: 'high',
          importance: 'high',
        },
      };
      const entityUpdated = _.cloneDeep(entity);
      if (entityUpdated?.media && !_.isEmpty(entityUpdated?.media)) {
        entityUpdated.media.map((x) => {
          x.path = '';
          x.sSts = 'P';
        });
      }
      const message = {
        type: 'ChatMessage',
        entity: entityUpdated,
        pn_gcm: pnGcm,
      };
      pubNub.publish(
        {
          message,
          channel: entity.cId,
          sendByPost: false,
          storeInHistory: true,
        },
        (status, response) => {
          if (status.error) {
            // handle error
          }
        }
      );
    }
  };

  const connectPubNubToFCM = async () => {
    if (user) {
      const fcmToken = await initializeAndDispatchFCMToken(user?.id);
      const channels = getAllChannelIds().map((val) => val?.toString());
      pubNub.push.addChannels({
        channels: [inboundChannel, ...channels],
        device: fcmToken,
        pushGateway: 'gcm',
      });
    }
  };

  const realTimeMessagesStack: {
    [K: string]: (message: PubNubMessage, timeToken: number) => void;
  } = {
    [MessageTypeEnum.TEXT_MESSAGE]: processTextMessages,
    [MessageTypeEnum.TEXT]: processTextMessages,
    [MessageTypeEnum.TIMELINE]: processTimeLineMessages,
    [MessageTypeEnum.CHANNEL_MEMBER_CREATED]: processChannelMemberCreated,
    [MessageTypeEnum.CHANNEL_MEMBER_REMOVED]: processChannelMemberRemoved,
    [MessageTypeEnum.CHANNEL_MEMBER_UPDATED]: processChannelMemberUpdated,
    [MessageTypeEnum.WORK_SPACE_INVITE_SENT]: processWorkspaceInvite,
    [MessageTypeEnum.WORK_SPACE_MEMBER_REMOVED]: processWorkspaceMemberRemoved,
  };

  return {
    addListenersAndSubscribers,
    removeListenersAndSubscribers,
    getHistoryMessages,
    updateUnreadMessageCounts,
    addChannelMessages,
    deleteChannelMessages,
    connectPubNubToFCM,
  };
};
