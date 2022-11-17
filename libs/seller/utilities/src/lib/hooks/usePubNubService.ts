import {
  Channel,
  getUserData,
  addEvent,
  store,
  Event,
  updateLastMessageTimeTime,
  workspaceApi,
  getLastMessageTimeToken,
} from '@zonofi/seller-rtk-store';
import { messagesOperations, Api, dispatch } from '@zonofi/seller-rtk-store';
import * as channelsOperations from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import { processPubNubMessage } from '../functions';
import { Entity, Message, MessageType } from '../types';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());

  const listener = {
    message: (message: any) => {
      processRealTimeMessages(message.message, message?.timeToken);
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
    updateHistoryUnreadMessageCounts();
  };

  const removeListenersAndSubscribers = () => {
    pubNub.removeListener(listener);
    pubNub.unsubscribeAll();
  };

  const processRealTimeMessages = (message: Message, timeToken: number) => {
    dispatch(updateLastMessageTimeTime(timeToken));

    switch (message?.entity?.messageType) {
      case MessageType.TIMELINE:
        processTimeLineMessages(message?.entity?.data as Event);
        break;
      case MessageType.TEXT_MESSAGE:
        processTextMessages(message?.entity, timeToken);
        break;
      case MessageType.CHANNEL_CREATED || MessageType.WORK_SPACE_MEMBER_UPDATED:
        processChannelCreated();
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

  const processChannelCreated = async () => {
    await fetchWorkspace();
  };
  const fetchWorkspace = async () => {
    await dispatch(
      workspaceApi.endpoints.getWorkspace.initiate(undefined, {
        forceRefetch: true,
      })
    );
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
      dispatch(
        channelsOperations.updateChannelsLatestSentMessageTime(channels)
      );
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
            dispatch(
              channelsOperations.updateChannelsLatestSentMessageTime(channels)
            );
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

  const updateHistoryUnreadMessageCounts = async () => {
    //const localTimeStamp = await getUserLastMessageTimeToken();
    const localTimeStamp = 1;

    if (localTimeStamp) {
      const records: any = getAllChannelMembershipsInfo();
      const channelsArray: any = [];
      const channelTimeTokensArray: any = [];
      let nextPageCode = records?.next;
      const totalCount = records?.totalCount;
      const callLimit = Math.ceil(totalCount / 100);
      let count = 1;

      records &&
        records.data &&
        records.data.length > 0 &&
        records.data.map((el: any) => {
          if (el.channel.id) {
            channelsArray.push(el.channel.id);
          }
          if (el.updated) {
            channelTimeTokensArray.push(
              el.custom.lastReadTimetoken ??
                Number(el.custom.lastMessageTimetoken)
            );
          }
        });
      do {
        count++;
        const recordsRecent = await getAllChannelMembershipsInfo(nextPageCode);
        nextPageCode = recordsRecent?.next;

        recordsRecent &&
          recordsRecent.data &&
          recordsRecent.data.map((el: any) => {
            if (el.channel.id) {
              channelsArray.push(el.channel.id);
            }
            if (el.updated) {
              channelTimeTokensArray.push(
                el.custom.lastReadTimetoken ??
                  Number(el.custom.lastMessageTimetoken)
              );
            }
          });
      } while (count <= callLimit);

      if (channelsArray && channelTimeTokensArray) {
        addCountsAndThreadMessage(channelsArray, channelTimeTokensArray); //
      }
    }
  };
  const getUserLastMessageTimeToken = () => {
    const timeToken = getLastMessageTimeToken(store?.getState());
    // TODO: call pubNub if there is no value
    return timeToken;
  };
  const getAllChannelMembershipsInfo = async (page?: string) => {
    try {
      if (page) {
        const result = await pubNub.objects.getMemberships({
          uuid: user?.id,
          limit: 100,
          include: {
            totalCount: true,
            channelFields: true,
            customFields: true,
            customChannelFields: true,
          },
          page: {
            next: page,
          },
        });
        console.log(result);
        return result;
      } else {
        const result = await pubNub.objects.getMemberships({
          uuid: user?.id,
          limit: 100,
          include: {
            totalCount: true,
            channelFields: true,
            customFields: true,
            customChannelFields: true,
          },
        });
        return result;
      }
    } catch (status) {
      console.log('operation failed w/ error:', status);
      return null;
    }
  };
  const addCountsAndThreadMessage = async (
    channelsArray: any,
    channelTimeTokensArray: any
  ) => {
    let channelsArrayLimit = [];
    let channelTimeTokensArrayLimit = [];

    for (let i = 0; i <= channelsArray.length; i++) {
      if (channelsArrayLimit.length <= 100) {
        channelsArrayLimit.push(channelsArray[i]);
        channelTimeTokensArrayLimit.push(channelTimeTokensArray[i]);
      }
      if (channelsArrayLimit.length === 100) {
        const recordsPubnubCount =
          await getAllChannelMembershipsInfoUnreadCountPubnub({
            channelsArray: channelsArrayLimit,
            channelTimetokensArray: channelTimeTokensArrayLimit,
          });
        console.log(channelsArrayLimit, channelTimeTokensArrayLimit);

        recordsPubnubCount?.channels &&
          (await updatePubnubCountsInStore(recordsPubnubCount));

        //threadOperations.getAllThreadsLastMessageTime(channelsArrayLimit);
        channelsArrayLimit = [];
        channelTimeTokensArrayLimit = [];
      }
    }

    //// Remaining channels call

    const recordsPubnubCount =
      await getAllChannelMembershipsInfoUnreadCountPubnub({
        channelsArray: channelsArrayLimit,
        channelTimetokensArray: channelTimeTokensArrayLimit,
      });

    recordsPubnubCount?.channels &&
      (await updatePubnubCountsInStore(recordsPubnubCount));

    //threadOperations.getAllThreadsLastMessageTime(channelsArrayLimit);
    channelsArrayLimit = [];
    channelTimeTokensArrayLimit = [];
  };
  const getAllChannelMembershipsInfoUnreadCountPubnub = async (
    payload: any
  ) => {
    const { channelsArray, channelTimetokensArray } = payload;
    try {
      const result = await pubNub.messageCounts({
        channels: channelsArray,
        channelTimetokens: channelTimetokensArray,
      });

      return result;
    } catch (status) {
      console.log(status);
      return null;
    }
  };
  const updatePubnubCountsInStore = async (recordsPubnubCount: any) => {
    Object.entries(recordsPubnubCount?.channels).forEach(([key, value]) => {
      if (value > 0) {
        const channelStore = channelsOperations.getChannelById(key);
        if (channelStore) {
          const keyId = key;
          const obj = {
            [keyId]: value,
          };
          dispatch(channelsOperations.updateUnreadMessageCounts(obj));
          if (channelStore.channelType === 'C') {
            // dispatch(
            //   threadOperations.getThreadById({
            //     id: key,
            //     unreadMessageCount: value,
            //   })
            // );
          }
        }
        // else {
        //   const threadStore = threadOperations.getThreadsById(key);
        //   if (threadStore) {
        //     const keyId = key;
        //     const obj = {
        //       [keyId]: value,
        //     };
        //     //dispatch(threadOperations.updateUnreadMessageCountsThreads(obj));
        //     //getThreadSorted();
        //   } else {
        //     dispatch(
        //       threadOperations.getThreadById({
        //         id: key,
        //         unreadMessageCount: value,
        //       })
        //     );
        //   }
        // }
      }
    });
  };

  return {
    addListenersAndSubscribers,
    removeListenersAndSubscribers,
    getHistoryMessages,
  };
};
