import { pubnubService } from '../../Pubnub/PubnubService';
import { getLastMessageTimetoken } from '../../Pubnub/Utils';
import { getPubnubData } from './Selectors';
import { pubnubOperations } from './index';
import { channelsOperations } from '../ChannelsNew';
import { threadOperations } from '../Threads';
import { dispatch } from '../../root/root';
import { getThreadSorted } from '../Threads/Selectors';

export const connectToPubnub = (payload) => async (dispatch) => {
  console.log('+++connectingToPubnub+++', new Date().getTime());
  //@ts-ignore
  dispatch(pubnubOperations.pubnubConnecting());
  const connected = await pubnubService.start(payload.userId);
  console.log('connected = ', connected);
  if (connected) {
    //@ts-ignore
    dispatch(pubnubOperations.pubnubConnected());
  } else {
    //@ts-ignore
    dispatch(pubnubOperations.pubnubDisconnected());
  }
};

export const disconnectPubnub = (payload) => async (dispatch) => {
  pubnubService.stop();
  //@ts-ignore
  dispatch(pubnubOperations.pubnubDisconnected());
};

export const addFCMChannel = (payload) => async (dispatch) => {
  console.log('addFCMChannel ', payload);
  const { fcmToken } = payload;
  if (fcmToken) {
    pubnubService.fcmRegister(fcmToken);
  }
};

export const addChannel = (payload) => async (dispatch) => {
  //  console.log('add channels', action);
  //@ts-ignore
  pubnubService.addChannel(payload.channelsList);
};

export const removeChannel = (payload) => async (dispatch) => {
  //  console.log('remove channel', action);
  //@ts-ignore
  pubnubService.removeChannel(payload.channelsList);
};

export const wakeupWatchOutBox = (payload) => async (dispatch) => {
  //  console.log('waking up watchoutBox SAGAS', action);
  pubnubService.wakeupWatchOutbox(payload.userId);
};

export const toggleConnection = (payload) => async (dispatch) => {
  console.log('pubnub toggle', 1);
  const status = getPubnubData();
  console.log('pubnub toggle', status);
  if (status.connected) {
    //@ts-ignore
    dispatch(pubnubOperations.disconnectPubnub());
  } else {
    dispatch(pubnubOperations.connectToPubnub(payload));
  }
};

export const updateHistoryUnreadCount = (payload) => async (dispatch) => {
  updateHistoryUnreadMessageCounts();
};

export const updateLastMessageTimetoken = (payload) => async (dispatch) => {
  console.log('in updating last message time token pubnub', payload);
  pubnubService.updateLastMessageTimetoken(payload);
};

export const updateLastUnreadMessegeTimetoken =
  (payload) => async (dispatch) => {
    pubnubService.updateLastUnreadMessegeTimetoken(payload);
  };

export const updateHistoryUnreadMessageCounts = async () => {
  const localTimeStamp = await getLastMessageTimetoken();

  if (localTimeStamp) {
    const records = await pubnubService.getAllChannelMembershipsInfo();

    const channelsArray = [];
    const channelTimetokensArray = [];
    const nextPageCode = records?.next;
    const totalCount = records?.totalCount;
    const callLimit = Math.ceil(totalCount / 100);
    let count = 1;

    records &&
      records.data &&
      records.data.length > 0 &&
      records.data.map((el) => {
        if (el.channel.id) {
          channelsArray.push(el.channel.id);
        }
        if (el.updated) {
          channelTimetokensArray.push(
            //@ts-ignore
            el.custom.lastReadTimetoken ??
              //@ts-ignore
              Number(el.custom.lastMessageTimetoken)
          );
        }
      });

    //// For calling getMembership till it reach end.
    do {
      count++;
      const recordsRecent = await pubnubService.getAllChannelMembershipsInfo({
        page: nextPageCodeRecent ? nextPageCodeRecent : nextPageCode,
      });
      var nextPageCodeRecent = recordsRecent?.next;

      recordsRecent &&
        recordsRecent.data &&
        recordsRecent.data.map((el) => {
          if (el.channel.id) {
            channelsArray.push(el.channel.id);
          }
          if (el.updated) {
            channelTimetokensArray.push(
              el.custom.lastReadTimetoken ??
                Number(el.custom.lastMessageTimetoken)
            );
          }
        });
    } while (count <= callLimit);

    //@ts-ignore
    if ((channelsArray, channelTimetokensArray)) {
      addCountsAndThreadMessage(channelsArray, channelTimetokensArray); //
    }
  }
};

async function addCountsAndThreadMessage(
  channelsArray,
  channelTimetokensArray
) {
  let channelsArrayLimit = [];
  let channelTimetokensArrayLimit = [];

  for (let i = 0; i <= channelsArray.length; i++) {
    if (channelsArrayLimit.length <= 100) {
      channelsArrayLimit.push(channelsArray[i]);
      channelTimetokensArrayLimit.push(channelTimetokensArray[i]);
    }
    if (channelsArrayLimit.length === 100) {
      // call for 100 channels
      const recordsPubnubCount =
        await pubnubService.getAllChannelMembershipsInfoUnreadCountPubnub({
          channelsArray: channelsArrayLimit,
          channelTimetokensArray: channelTimetokensArrayLimit,
        });
      console.log(channelsArrayLimit, channelTimetokensArrayLimit);

      recordsPubnubCount?.channels &&
        (await updatePubnubCountsInStore(recordsPubnubCount));

      threadOperations.getAllThreadsLastMessageTime(channelsArrayLimit);
      channelsArrayLimit = [];
      channelTimetokensArrayLimit = [];
    }
  }

  //// Remaining channels call
  console.log(channelsArrayLimit, channelTimetokensArrayLimit);

  const recordsPubnubCount =
    await pubnubService.getAllChannelMembershipsInfoUnreadCountPubnub({
      channelsArray: channelsArrayLimit,
      channelTimetokensArray: channelTimetokensArrayLimit,
    });

  recordsPubnubCount?.channels &&
    (await updatePubnubCountsInStore(recordsPubnubCount));

  threadOperations.getAllThreadsLastMessageTime(channelsArrayLimit);
  channelsArrayLimit = [];
  channelTimetokensArrayLimit = [];
}

async function updatePubnubCountsInStore(recordsPubnubCount) {
  Object.entries(recordsPubnubCount?.channels).forEach(([key, value]) => {
    if (value > 0) {
      const channelStore = channelsOperations.getChannelById(key);
      if (channelStore) {
        var keyId = key;
        const obj = {
          [keyId]: value,
        };
        dispatch(channelsOperations.updateUnreadMessageCounts(obj));
        if (channelStore.channelType === 'C') {
          dispatch(
            threadOperations.getThreadById({
              id: key,
              unreadMessageCount: value,
            })
          );
        }
      } else {
        //@ts-ignore
        const threadStore = threadOperations.getThreadsById(key);
        if (threadStore) {
          var keyId = key;
          const obj = {
            [keyId]: value,
          };
          dispatch(threadOperations.updateUnreadMessageCountsThreads(obj));
          getThreadSorted();
        } else {
          dispatch(
            threadOperations.getThreadById({
              id: key,
              unreadMessageCount: value,
            })
          );
        }
      }
    }
  });
}
