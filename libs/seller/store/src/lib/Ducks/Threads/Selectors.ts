import { threadsAdapter } from './ThreadsSlice';
import { store, dispatch } from '../../root/root';
import _orderBy from 'lodash/orderBy';
import { threadOperations } from '.';
import { pubnubService } from '@zonofi/seller-helpers';
import moment from 'moment-timezone';

export const threadsSelectors = threadsAdapter.getSelectors(
  //@ts-ignore
  (state) => state.threads
);

export const threadsNativeSelectors = threadsAdapter.getSelectors();

export const getAllThreads = (threads) => {
  if (!threads) {
    threads = store.getState().threadsData.threads;
  }
  console.log(
    threads,
    '2',
    'threads-thh',
    threadsNativeSelectors.selectAll(threads)
  );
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
  const data = store.getState().threadsData?.threads;
  const threads = threadsNativeSelectors.selectAll(data);

  const sortedThreads = _orderBy(
    threads,
    [
      (channel) => {
        //@ts-ignore
        return channel.latestMessageTime || '';
      },
      (channel) => {
        //@ts-ignore
        return channel.latestSentMessageTime || '';
      },
      (channel) => {
        //@ts-ignore
        return channel?.unreadMessageCount ? channel?.unreadMessageCount : '';
      },
      (channel) => {
        return channel?.updatedDate ? moment(channel.updatedDate) : '';
      },
    ],
    ['desc', 'desc', 'desc']
  );

  dispatch(threadOperations.replaceThreads(sortedThreads));

  return sortedThreads;
};

export const unreadMessegeCountThread = () => {
  const result = Object.values(store.getState().threadsData?.threads.entities);
  let countState = 0;
  if (result) {
    result.map((el) => {
      //@ts-ignore
      if (el.unreadMessageCount > 0) {
        countState++;
      }
    });
    dispatch(threadOperations.updateTotalThreadUnreadCount(countState));
  }
};
