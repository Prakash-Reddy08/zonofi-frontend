import {
  Channel,
  getUserData,
  addEvent,
  store,
  Event,
  updateLastMessageTimeToken,
  workspaceApi,
  parseRemoveChannelMemberData,
  parseMakeMemberAsAdminData,
} from '@zonofi/seller-rtk-store';
import { messagesOperations, dispatch } from '@zonofi/seller-rtk-store';
import * as channelsOperations from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import {
  processPubNubMessage,
  updateHistoryUnreadMessageCounts,
} from '../functions';
import { Entity, Message, MessageType } from '../types';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const listener = {
    message: (message: any) => {
      processRealTimeMessages(message.message, message?.timeToken);
    },
  };
  const addListenersAndSubscribers = async () => {
    pubNub.addListener(listener);

    const channelGroup = `${user?.id}_CGD`;
    const inboundChannel = `${user?.id}_inbound_v1`;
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

  const processRealTimeMessages = (message: Message, timeToken: number) => {
    dispatch(updateLastMessageTimeToken(timeToken));
    switch (message?.entity?.messageType) {
      case MessageType.TIMELINE:
        processTimeLineMessages(message?.entity?.data as Event);
        break;
      case MessageType.TEXT_MESSAGE:
        processTextMessages(message?.entity, timeToken);
        break;
      case MessageType.CHANNEL_MEMBER_CREATED:
        processTextMessages(message?.entity, timeToken);
        fetchWorkspace();
        break;
      case MessageType.CHANNEL_MEMBER_REMOVED:
        processChannelMemberRemoved(message?.entity, timeToken);
        break;
      case MessageType.CHANNEL_MEMBER_UPDATED:
        processChannelMemberUpdated(message?.entity, timeToken);
        break;
      case MessageType.WORK_SPACE_MEMBER_UPDATED:
        processTextMessages(message?.entity, timeToken);
        fetchWorkspace();
        break;
      case MessageType.WORK_SPACE_INVITE_SENT:
        processWorkspaceInvite();
        break;
      case MessageType.WORK_SPACE_MEMBER_REMOVED:
        processWorkspaceMemberRemoved();
        break;
      default:
        break;
    }
  };

  const fetchWorkspace = async () => {
    await dispatch(
      workspaceApi.endpoints.getWorkspace.initiate(undefined, {
        forceRefetch: true,
      })
    );
  };

  const processChannelMemberUpdated = (entity: Entity, timeToken: number) => {
    processTextMessages(entity, timeToken);
    if (entity?.data?.role === 'admin') {
      const channelData = parseMakeMemberAsAdminData(
        entity.channelID,
        user?.id
      );
      dispatch(channelsOperations.updateChannel(channelData));
    }
  };

  const processChannelMemberRemoved = (entity: Entity, timeToken: number) => {
    processTextMessages(entity, timeToken);
    const channelData = parseRemoveChannelMemberData(
      entity?.channelID,
      user?.id
    );
    dispatch(channelsOperations.updateChannel(channelData));
  };

  const processTextMessages = (data: Entity, timeToken: number) => {
    if (user) {
      const { messages, channels } = processPubNubMessage(
        [data],
        timeToken,
        user?.id
      );
      dispatch(
        messagesOperations.updateMessagesWithoutChannelID({
          messages: messages,
        })
      );
      dispatch(channelsOperations.updateChannelsPropsById(channels));
    }
  };
  const processTimeLineMessages = (data: Event) => {
    dispatch(addEvent(data));
  };

  const getHistoryMessages = async (channel: Channel) => {
    if (user) {
      await pubNub.fetchMessages(
        {
          channels: [channel?.id],
          count: 20,
        },
        async (status, response) => {
          if (response && !_.isEmpty(response.channels)) {
            const channelData = response?.channels[channel?.id]
              ?.filter((x) => x.message?.entity.isChannel)
              ?.map((y) => y.message.entity);

            const { channels, messages } = processPubNubMessage(
              channelData,
              channelData[0].timetoken,
              user.id
            );
            dispatch(
              messagesOperations.updateMessagesWithoutChannelID({
                messages: messages,
              })
            );
            dispatch(channelsOperations.updateChannelsPropsById(channels));
          }
        }
      );
    }
  };

  const processWorkspaceInvite = () => {
    //TODO: InviteOperations
  };
  const processWorkspaceMemberRemoved = () => {
    fetchWorkspace();
    //TODO: InviteOperations
  };

  return {
    addListenersAndSubscribers,
    removeListenersAndSubscribers,
    getHistoryMessages,
    updateUnreadMessageCounts,
  };
};
