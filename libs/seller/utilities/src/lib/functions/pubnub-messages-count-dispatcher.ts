import {
  dispatch,
  getLastMessageTimeToken,
  store,
  updateLastMessageTimeToken,
} from '@zonofi/seller-rtk-store';
import Pubnub from 'pubnub';
import * as channelsOperations from '@zonofi/seller-rtk-store';

export const updateHistoryUnreadMessageCounts = async (
  pubNub: Pubnub,
  userId: string
) => {
  const localTimeStamp = await getUserLastMessageTimeToken(pubNub, userId);
  const channelsArray: any = [];
  const channelTimeTokensArray: any = [];
  let nextPageCode = '';
  let count = 1;
  let records: any = [];

  if (localTimeStamp) {
    do {
      count++;
      records = await getAllChannelMembershipsInfo(
        pubNub,
        userId,
        nextPageCode
      ).then((response) => {
        return response;
      });
      nextPageCode = records?.next;
      records &&
        records.data &&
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
    } while (count <= Math.ceil(records?.totalCount / 100));

    if (channelsArray && channelTimeTokensArray) {
      addCountsAndThreadMessage(pubNub, channelsArray, channelTimeTokensArray); //
    }
  }
};
const getUserLastMessageTimeToken = async (pubNub: Pubnub, userId: string) => {
  const timeToken = getLastMessageTimeToken(store?.getState());
  if (timeToken) return timeToken;
  else {
    return new Promise((resolve, reject) => {
      pubNub.objects.getMemberships(
        {
          uuid: userId,
          include: {
            channelFields: true,
            customFields: true,
            customChannelFields: true,
          },
        },
        (error, response) => {
          const defaultToken = new Date().getTime() - 3600 * 24 * 7 * 1000;
          if (response) {
            const { data, status } = response as any;
            if (status === 200) {
              console.log('channels in GMT 1', data);
              const lastMessageTimetoken =
                (data && data[0]?.custom?.lastMessageTimetoken) || defaultToken;
              resolve(lastMessageTimetoken);
              dispatch(updateLastMessageTimeToken(lastMessageTimetoken));
            } else {
              resolve(defaultToken);
            }
          }
        }
      );
    });
  }
};
const getAllChannelMembershipsInfo = async (
  pubNub: Pubnub,
  userId: string,
  page?: string
) => {
  try {
    if (page) {
      const result = await pubNub.objects.getMemberships({
        uuid: userId,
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
        uuid: userId,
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
  pubNub: Pubnub,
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
        await getAllChannelMembershipsInfoUnreadCountPubnub(pubNub, {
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
    await getAllChannelMembershipsInfoUnreadCountPubnub(pubNub, {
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
  pubNub: Pubnub,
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
    if ((value as number) > 0) {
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
