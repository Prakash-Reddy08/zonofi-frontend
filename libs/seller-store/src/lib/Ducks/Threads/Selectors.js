import { threadsAdapter } from './ThreadsSlice';
import { store } from '../../../App';
import _orderBy from 'lodash/orderBy';
import { threadOperations } from '.';
import { dispatch } from '../../../App';
import { pubnubService } from '../../../Pubnub/PubnubService';
import moment from 'moment-timezone';
export const threadsSelectors = threadsAdapter.getSelectors(
  (state) => state.threads,
);

export const threadsNativeSelectors = threadsAdapter.getSelectors();

export const getAllThreads = (threads) => {
  if (!threads) {
    threads = store.getState().threadsData.threads;
  }
  console.log(threads, '2', threadsNativeSelectors.selectAll(threads));
  return threadsNativeSelectors.selectAll(threads);
};
export const getAllThreadsIds = (threads) => {
  if (!threads) {
    threads = store.getState().threadsData.threads;

    console.log(threads, '2 nil');
  }
  return threadsNativeSelectors.selectIds(threads);
};

export const getAllThreadsLastMessageTime = (channelsArray) => {
  pubnubService.getAllThreadLastMessage(channelsArray);
};
export const getThreadsById = (id, threads) => {
  if (!threads) {
    threads = store.getState().threadsData.threads;
  }
  return threadsNativeSelectors.selectById(threads, id);
};
export const getThreadsCount = (threads) => {
  if (!threads) {
    threads = store.getState().threadsData.threads;
  }
  return threadsNativeSelectors.selectTotal(threads);
};
export const getRecentlyViewedChannelInThreads = () =>
  store.getState().threadsData.threadsInfo.recentlyViewedThreadId;

export const getTotalRecordsThreads = () =>
  store.getState().threadsData.threadsInfo.totalRecord;

export const getTotalCountThreads = () =>
  store.getState().threadsData.threadsInfo.unreadCount;

export const getThreadSorted = () => {
  var data = store.getState().threadsData?.threads;
  var threads = threadsNativeSelectors.selectAll(data);

  let sortedThreads = _orderBy(
    threads,
    [
      (channel) => {
        return channel.latestMessageTime || '';
      },
      (channel) => {
        return channel.latestSentMessageTime || '';
      },
      (channel) => {
        return channel?.unreadMessageCount ? channel?.unreadMessageCount : '';
      },
      (channel) => {
        return channel?.updatedDate ? moment(channel.updatedDate) : '';
      },
    ],
    ['desc', 'desc', 'desc'],
  );

  dispatch(threadOperations.replaceThreads(sortedThreads));

  return sortedThreads;
};

export const unreadMessegeCountThread = () => {
  var result = Object.values(store.getState().threadsData?.threads.entities);
  var countState = 0;
  if (result) {
    result.map((el) => {
      if (el.unreadMessageCount > 0) {
        countState++;
      }
    });
    dispatch(threadOperations.updateTotalThreadUnreadCount(countState));
  }
};
