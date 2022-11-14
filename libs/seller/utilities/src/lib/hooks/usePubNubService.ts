import {
  Channel,
  getUserData,
  addEvent,
  store,
  Event,
} from '@zonofi/seller-rtk-store';
import { messagesOperations } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import { useDispatch } from 'react-redux';
import { processPubNubMessage } from '../functions';
import { Message, MessageType } from '../types';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const dispatch = useDispatch();

  const listener = {
    message: (message: any) => {
      processRealTimeMessages(message.message);
    },
  };
  const addListenersAndSubscribers = () => {
    pubNub.addListener(listener);

    const channelGroup = `${user?.id}_CGD`;
    const inboundChannel = `${user?.id}_inbound_v1`;
    pubNub.subscribe({
      channels: [`${user?.id}_zonofi_alerts`, inboundChannel],
      channelGroups: [channelGroup],
      withPresence: true,
    });
  };

  const removeListenersAndSubscribers = () => {
    pubNub.removeListener(listener);
    pubNub.unsubscribeAll();
  };

  const processRealTimeMessages = (message: Message) => {
    switch (message?.entity?.messageType) {
      case MessageType.TIMELINE:
        processTimeLineMessages(message?.entity?.data as Event);
        break;

      default:
        break;
    }
  };

  const processTimeLineMessages = (data: Event) => {
    dispatch(addEvent(data));
  };

  const getHistoryMessages = async (channel: Channel, payload: any) => {
    channel = {
      accessType: 'ALL',
      id: '614e802e-dedb-4db4-9450-366781db7b09',
      appChannelIds: null,
      channelName: 'General',
      createdDate: '2022-07-06T10:24:00.000Z',
      description: 'Communication',
      isDefault: true,
      latestMessageId: '',
      latestMessageTime: '',
      linkedWorkspaceId: '',
      membersCount: 0,
      ownerId: '',
      unreadMessageCount: 1,
      updatedBy: '2dbe4cf1-7bae-4814-b104-f71e327023c6',
      updatedDate: '2022-08-11T07:59:59.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      customerGroupId: '',
      parentChannelId: '',
      appId: '',
      channelType: 'T',
      members: [],
      latestSentMessageTime: 1668000528967,
    };
    if (user) {
      await pubNub.fetchMessages(
        {
          channels: ['614e802e-dedb-4db4-9450-366781db7b09'],
          // end: '15343325004275466',
          count: 100,
        },
        async (status, response) => {
          if (response && !_.isEmpty(response.channels)) {
            const filteredData = response?.channels[
              '614e802e-dedb-4db4-9450-366781db7b09'
            ].filter((x) => x.message?.entity.isChannel);
            const { channelsData, messagesData } = processPubNubMessage(
              filteredData,
              channel,
              user.id
            );
            const messages = Object.values(messagesData)?.map((x: any) => {
              return x.entity;
            });
            dispatch(
              messagesOperations.updateMessagesWithoutChannelID({
                messages: messages,
              })
            );
            console.log(messagesData, channelsData);
          }
        }
      );
    }
  };

  return {
    addListenersAndSubscribers,
    removeListenersAndSubscribers,
    getHistoryMessages,
  };
};
